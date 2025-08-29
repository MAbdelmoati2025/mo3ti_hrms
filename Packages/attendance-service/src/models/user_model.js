// models/user_model.js
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true, // optional if not available
    },
  }, {
    tableName: "users", // make sure it matches your DB table
    timestamps: true,   // uses createdAt and updatedAt
  });

  User.associate = (models) => {
    User.hasMany(models.AttendanceEvent, {
      foreignKey: "employeeId", // matches your attendance_events table
      as: "attendanceEvents",
      onDelete: "CASCADE",
    });
  };

  return User;
};
