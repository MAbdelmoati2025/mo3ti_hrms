require("dotenv").config(); // Load environment variables

module.exports = {
  development: {
    username: process.env.DB_USER || "hrms",
    password: process.env.DB_PASS || "hrms9999",
    database: process.env.DB_NAME || "hrms9999",
    host: process.env.DB_HOST || "20.0.0.16",
    dialect: "postgres",
  },
  test: {
    username: process.env.DB_USER || "hrms",
    password: process.env.DB_PASS || "hrms9999",
    database: process.env.DB_NAME || "hrms9999",
    host: process.env.DB_HOST || "20.0.0.16",
    dialect: "postgres",
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    dialect: "postgres",
  },
};