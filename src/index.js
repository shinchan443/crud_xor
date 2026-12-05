const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

const db = require("./database");
const { encrypt, decrypt } = require("./xor");

//membuat interface terminal
const r1 = readline.createInterface({
  input,
  output,
});

//fungsi untuk menerima input
async function ask(question) {
  return (await r1.question(question)).trim();
}

//menambahkan mahasiswa
async function createMahasiswa() {
  console.log("\n ===== TAMBAH MAHASISWA =====");

  const nim = await ask("Masukan Nim: ");
  const nama = await ask("Masukan Nama: ");
  const jurusan = await ask("Masukan jurusan: ");

  if (!nim || !nama || !jurusan) {
    console.log("\n semua data harus diisi!");
    return;
  }

  //enkripsi data sebelum disimpan
  const encryptedNim = encrypt(nim);
  const encryptedNama = encrypt(nama);
  const encryptedJurusan = encrypt(jurusan);

  try {
    const sql =
      "INSERT INTO mahasiswa (nim, nama, jurusan) VALUES ($1, $2, $3)";

    await db.query(sql, [encryptedNim, encryptedNama, encryptedJurusan]);

    console.log("\n data berhasil ditambahkan");
    console.log("\n data telah dienkripsi");
  } catch (error) {
    console.log("gagal menambahkan data : ", error.message);
  }
}

//menampilkan seluruh mahasiswa
async function readMahasiswa() {
  console.log("\n ===== DATA MAHASISWA =====");

  try {
    const result = await db.query("SELECT * FROM mahasiswa ORDER BY id");

    const rows = result.rows;

    if (rows.length === 0) {
      console.log("belum ada data mahasiswa");
      return;
    }

    //dekripsi sebelum ditampilkan
    console.table(
      rows.map((row) => ({
        ID: row.id,
        NIM: decrypt(row.nim),
        Nama: decrypt(row.nama),
        Jurusan: decrypt(row.jurusan),
      })),
    );
  } catch (error) {
    console.log("Gagal membaca data: ", error.message);
  }
}

//Update data mahasiswa

async function updateMahasiswa() {
  console.log("\n ===== UPDATE DATA MAHASISWA =====");
  const id = await ask("Masukan ID Mahasiswa: ");

  if (!/^\d+$/.test(id)) {
    console.log("ID harus berupa angka positif!");
    return;
  }

  try {
    //memeriksa ID mahasiswa
    const check = await db.query("SELECT id FROM mahasiswa WHERE id = $1", [
      id,
    ]);

    if (check.rows.length === 0) {
      console.log("data mahasiswa tidak ditemukan");
      return;
    }

    const nim = await ask("Masukan Nim baru : ");
    const nama = await ask("Masukan Nama baru: ");
    const jurusan = await ask("masukan juruan baru: ");

    if (!nim || !nama || !jurusan) {
      console.log("semua data harus diisi!");
      return;
    }

    //enkripsi data baru
    const encryptedNim = encrypt(nim);
    const encryptedNama = encrypt(nama);
    const encryptedJurusan = encrypt(jurusan);

    const sql = `UPDATE mahasiswa SET nim = $1, nama = $2, jurusan = $3 WHERE id = $4`;

    await db.query(sql, [encryptedNim, encryptedNama, encryptedJurusan, id]);

    console.log("\n data berhasil diupdate");
  } catch (error) {
    console.log("gagal memperbarui data: ", error.message);
  }
}

//menghapus mahasiswa
async function deleteMahasiswa() {
  console.log("\n ===== DELETE DATA MAHASISWA =====");
  const id = await ask("Masukan id Mahasiswa: ");

  if (!/^\d+$/.test(id)) {
    console.log("ID harus berupa angka positif");
    return;
  }

  try {
    //memeriksa apakah data ada
    const check = await db.query("SELECT id FROM mahasiswa WHERE id = $1", [
      id,
    ]);

    if (check.rows.length === 0) {
      console.log("Data mahasiswa tidak ditemukan!");
      return;
    }

    const confirm = await ask("Yakin ingin menghapus data? (y/n): ");

    if (confirm.toLowerCase() !== "y") {
      console.log("penghapusan dibatalkan!");
      return;
    }

    await db.query("DELETE FROM mahasiswa WHERE id = $1", [id]);

    console.log("data berhasil dihapus!");
  } catch (error) {
    console.log("gagal menghapus data: ", error.message);
  }
}

//Menu
async function main() {
  console.log("\n========================");
  console.log("   APLIKASI CRUD MAHASISWA");
  console.log("     ENKRIPSI STREAM XOR");
  console.log("==========================");

  let running = true;

  while (running) {
    console.log("\n ======== MENU UTAMA ========");
    console.log("1. Tambah data mahasiswa");
    console.log("2. Tampilkan data mahasiswa");
    console.log("3. Ubah data mahasiswa");
    console.log("4. Hapus data mahasiswa");
    console.log("5. Keluar");
    console.log("================================");

    const pilihan = await ask("pilih menu (1-5): ");

    switch (pilihan) {
      case "1":
        await createMahasiswa();
        break;

      case "2":
        await readMahasiswa();
        break;

      case "3":
        await updateMahasiswa();
        break;

      case "4":
        await deleteMahasiswa();
        break;

      case "5":
        console.log("Terima Kasih");

        running = false;
        break;

      default:
        console.log("Pilihan tidak valid");
    }
  }
  r1.close();
  await db.end();
}

//menjalankan aplikasi
main().catch(async (error) => {
  console.error("terjadi kesalah: ", error.message);

  r1.close();
  await db.end();

  process.exitCode = 1;
});
