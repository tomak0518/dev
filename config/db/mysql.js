const mysql = require("mysql2/promise");

const connectMySqlDB = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASS || "",
      database: process.env.DB_NAME || "testdb",
    });

    console.log("✅ MySQL connected successfully");
    return connection;
  } catch (error) {
    console.error("❌ MySQL connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectMySqlDB;