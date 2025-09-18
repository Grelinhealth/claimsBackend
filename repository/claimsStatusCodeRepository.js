const logger = require("../config/loggerApi.js");
const { db,sequelize } = require("../models");

const claimsModel = db.ClaimStatusCodes;

const createClaimsStatusCodes = async (claimsStatusCodes) => {
  try {
    const claimsDetails = await claimsModel.bulkCreate(claimsStatusCodes);
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - createClaimsStatusCodes",
      error
    );
  }
};

module.exports = {
  createClaimsStatusCodes,
};