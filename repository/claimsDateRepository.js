const logger = require("../config/loggerApi.js");
const { db,sequelize } = require("../models");

const claimsModel = db.ClaimDates;

const createClaimsDates = async (claimsDates) => {
  try {
    const claimsDetails = await claimsModel.bulkCreate(claimsDates);
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - createClaimsDates",
      error
    );
  }
};

module.exports = {
  createClaimsDates,
};
