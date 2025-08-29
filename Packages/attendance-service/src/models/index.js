// src/models/index.js
const { Sequelize, DataTypes } = require("sequelize");
const path = require("path");
const fs = require("fs");

const sequelize = new Sequelize(
  process.env.DB_NAME || "hrms",
  process.env.DB_USER || "hrms",
  process.env.DB_PASS || "hrms9999",
  {
    host: process.env.DB_HOST || "20.0.0.16",
    port: Number(process.env.DB_PORT) || 5433,
    dialect: "postgres",
    logging: false,
  }
);

const db = {};
const basename = path.basename(__filename);

// Auto-load all model files in this folder (except index.js)
fs.readdirSync(__dirname)
  .filter((file) => file !== basename && file.endsWith(".js"))
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(sequelize, DataTypes);
    db[model.name] = model;
  });

// Associations (only if both models exist)
if (db.User && db.AttendanceEvent) {
  db.User.hasMany(db.AttendanceEvent, { foreignKey: "employeeId", as: "attendanceEvents" });
  db.AttendanceEvent.belongsTo(db.User, { foreignKey: "employeeId", as: "user" });
}

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
