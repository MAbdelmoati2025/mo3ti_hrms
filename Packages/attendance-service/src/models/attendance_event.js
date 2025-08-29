// models/attendance_event.js
module.exports = (sequelize, DataTypes) => {
  const AttendanceEvent = sequelize.define("AttendanceEvent", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    date: {
      type: DataTypes.DATEONLY, // just the date
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING, // e.g., 'present', 'absent'
      allowNull: false,
    },
  }, {
    tableName: "attendance_events",
    timestamps: true,
  });

  AttendanceEvent.associate = (models) => {
    AttendanceEvent.belongsTo(models.User, {
      foreignKey: "employeeId",
      as: "user",
    });
  };

  return AttendanceEvent;
};