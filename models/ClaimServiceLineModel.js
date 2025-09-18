// models/claim_service_lines.js
module.exports = (sequelize, DataTypes) => {
  const ClaimServiceLine = sequelize.define(
    "claim_service_lines",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      claim_id: { type: DataTypes.INTEGER, allowNull: false },              // FK -> claims_details.id
      raw_json: { type: DataTypes.JSON, allowNull: true, defaultValue: null },
    },
    {
      tableName: "claim_service_lines",
      timestamps: false,
      indexes: [{ fields: ["claim_id"] }],
    }
  );

  return ClaimServiceLine;
};
