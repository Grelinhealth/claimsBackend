// models/claim_other_ids.js
module.exports = (sequelize, DataTypes) => {
  const ClaimOtherId = sequelize.define(
    "claim_other_ids",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      claim_id: { type: DataTypes.INTEGER, allowNull: false },              // FK -> claims_details.id
      qualifier: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
      id_value: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
      description: { type: DataTypes.TEXT, allowNull: true, defaultValue: null },
    },
    {
      tableName: "claim_other_ids",
      timestamps: false,
      indexes: [{ fields: ["claim_id"] }],
    }
  );

  return ClaimOtherId;
};
