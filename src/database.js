const { Pool } = require("pg");
require("dotenv").config();

const db = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

//menguji koneksi database
db.connect()
  .then((client) => {
    console.log("berhasil terhubung ke database");
    client.release();
  })

  .catch((error) => {
    console.error("gagal terhubung ke database", error.message);
  });

module.exports = db;
