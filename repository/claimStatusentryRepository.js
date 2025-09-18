const logger = require("../config/loggerApi.js");
const { db,sequelize } = require("../models");

const claimsModel = db.ClaimStatusEntries;

const createClaimsStatusEntries = async (claimsStatusEntries) => {
  try {
    const claimsDetails = await claimsModel.bulkCreate(claimsStatusEntries);
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - createClaimsStatusEntries",
      error
    );
  }
};

module.exports = {
  createClaimsStatusEntries,
};