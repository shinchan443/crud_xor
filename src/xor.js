require("dotenv").config();

const SECRET_KEY = process.env.XOR_SECRET;

if (!SECRET_KEY) {
  throw new Error("XOR_SECRET belum diatur");
}

const key = Buffer.from(SECRET_KEY, "utf-8");

if (key.length === 0) {
  throw new Error("Kunci XOR tidak boleh kosong");
}

// fungsi XOR
function xorProcess(input) {
  const output = Buffer.alloc(input.length);
  for (let i = 0; i < input.length; i++) {
    output[i] = input[i] ^ key[i % key.length];
  }
  return output;
}

//enkripsi
function encrypt(plaintext) {
  const input = Buffer.from(plaintext, "utf-8");
  const encrypted = xorProcess(input);
  return encrypted.toString("hex");
}

//dekripsi
function decrypt(chipertext) {
  const input = Buffer.from(chipertext, "hex");
  const decrypted = xorProcess(input);
  return decrypted.toString("utf-8");
}

module.exports = {
  encrypt,
  decrypt,
};
