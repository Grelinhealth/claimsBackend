module.exports = (sequelize, DataTypes) => {
  const ClaimStatusCode = sequelize.define(
    "claim_status_codes",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      claim_id: { type: DataTypes.INTEGER, allowNull: false }, // FK -> claims_details.id
      category_code: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      category: { type: DataTypes.TEXT, allowNull: true, defaultValue: null },
      status_code: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      claim_status_text: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      type: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
    },
    {
      tableName: "claim_status_codes",
      timestamps: false,
      indexes: [
        { fields: ["claim_id"] },,
      ],
    }
  );

  return ClaimStatusCode;
};
