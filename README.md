# Aplikasi CRUD Mahasiswa dengan Stream XOR Cipher

Aplikasi berbasis Command Line Interface (CLI) untuk mengelola data mahasiswa menggunakan operasi CRUD (Create, Read, Update, Delete). Aplikasi ini dikembangkan menggunakan JavaScript (Node.js), PostgreSQL sebagai database, dan algoritma Stream XOR untuk melakukan proses enkripsi dan dekripsi data.

## Fitur

1. Create : Menambahkan data mahasiswa baru
2. Read : Menampilkan seluruh data mahasiswa
3. Update : Memperbarui data mahasiswa berdasarkan ID
4. Delete : Menghapus data mahasiswa berdasarkan ID
5. Enkripsi : Mengenkripsi NIM, nama, dan jurusan sebelum disimpan ke database
6. Dekripsi : Mengembalikan data terenkripsi ke bentuk aslinya ketika ditampilkan

## System Requirements

1. Node.js dan NPM
2. PostgreSQL
3. Visual Studio Code
4. Git

## Instalasi dan konfigurasi

## Instalasi dan konfigurasi

1. **Clone Repository**
   Download project dari GitHub:

   ```bash
   git clone https://github.com/shinchan443/crud_xor.git
   ```

   Masuk ke direktori project:

   ```bash
   cd crud_xor
   ```

2. **Instal dependency**

   ```bash
   npm install
   ```

3. **Membuat database**
   Buat database PostgreSQL:

   ```sql
   CREATE DATABASE db_crud_xor;
   ```

4. **Restore database**
   Import database dump yang tersedia di direktori `database/`:

   ```bash
   psql -U postgres -d db_crud_xor -f database/db_crud_xor.sql
   ```

5. **Jalankan Aplikasi**
   ```bash
   npm start
   ```

## Alur enkripsi

1. Data mahasiswa diterima dari input pengguna.
2. Data dikonversi menjadi byte menggunakan UTF-8.
3. Setiap byte diproses menggunakan operasi XOR dengan byte kunci.
4. Hasil enkripsi dikonversi menjadi format hexadecimal.
5. Ciphertext disimpan ke dalam PostgreSQL.

## Alur dekripsi

1. Aplikasi mengambil ciphertext dari PostgreSQL.
2. Data hexadecimal dikonversi kembali menjadi byte.
3. Setiap byte diproses menggunakan operasi XOR dengan kunci yang sama.
4. Hasilnya dikonversi kembali menjadi teks UTF-8.
5. Data asli ditampilkan di terminal.
