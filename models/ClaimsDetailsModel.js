module.exports = (sequelize, DataTypes) => {
  const ClaimsDetails = sequelize.define(
    "claims_details",
    {
      file_id: { type: DataTypes.STRING, allowNull: false },
      user_login_id: { type: DataTypes.INTEGER, allowNull: false },
      // Payer
      payer_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      payer_type: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      payer_qualifier: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      payer_id: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
      payer_code: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // Provider
      provider_type: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      provider_first_name:{
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      provider_last_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      provider_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      provider_qualifier: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      provider_id: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      provider_npi: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      provider_tax_id: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // Subscriber
      subscriber_id: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      subscriber_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      subscriber_qualifier: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      subscriber_first_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      subscriber_last_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      subscriber_dob: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        defaultValue: null,
      },
      subscriber_type: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      subscriber_gender: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // Dependent (optional)
      relationship: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      dependent_first_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      dependent_last_name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      dependent_dob: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        defaultValue: null,
      },
      dependent_gender: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // Dates
      service_start_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        defaultValue: null,
      },
      service_end_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        defaultValue: null,
      },
      // If you can’t parse reliably, add:
      service_date_range_raw: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // Claim
      payer_claim: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      payer_claim_no: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      claim_charge_amount: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      category_code: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      category: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
      claim_status_reason_code: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      claim_status: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // API meta
      processed_with_error: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: null,
      },
      api_response_code: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: null,
      },
      api_response_message: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // Misc
      location: { type: DataTypes.JSON, allowNull: true, defaultValue: null },
      mrn: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
      notes: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
      internal_id: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      customer_id: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
      created_by: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      modified_by: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },

      // Optional but highly recommended: keep the original payload
      raw_json: { type: DataTypes.JSON, allowNull: true, defaultValue: null },
    },
    {
      tableName: "claims_details",
      timestamps: true,
      createdAt: "created_date",
      updatedAt: "modified_date",
      indexes: [
        { fields: ["payer_claim_no"] },
        { fields: ["subscriber_id"] },
        { fields: ["file_id"] },
      ],
    }
  );

  return ClaimsDetails;
};
