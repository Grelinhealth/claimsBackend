module.exports = (sequelize, DataTypes) => {
  const ClaimStatusEntry = sequelize.define(
    "claim_status_entries",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      claim_id: { type: DataTypes.INTEGER, allowNull: false }, // FK -> claims_details.id

      // StatusInfo (keep strings for exact format)
      effective_date: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      charge_amount: {
        type: DataTypes.DECIMAL(14, 2),
        allowNull: true,
        defaultValue: null,
      }, // map from "ChrageAmount"
      payment_amount: {
        type: DataTypes.DECIMAL(14, 2),
        allowNull: true,
        defaultValue: null,
      },
      adjudication_finalized_date: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      remittance_date: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      check_number: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      status_info_raw: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      tableName: "claim_status_entries",
      timestamps: false,
      indexes: [{ fields: ["claim_id"] }],
    }
  );
  return ClaimStatusEntry;
};
