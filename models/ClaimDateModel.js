// models/claim_dates.js
module.exports = (sequelize, DataTypes) => {
  const ClaimDate = sequelize.define(
    "claim_dates",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      claim_id: { type: DataTypes.INTEGER},              // FK -> claims_details.id
      qualifier: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
      value: { type: DataTypes.STRING, allowNull: true, defaultValue: null }, // e.g., "06/26/2025 - 06/26/2025"
    },
    {
      timestamps: false,
      indexes: [{ fields: ["claim_id"] }],
    }
  );

  return ClaimDate;
};
