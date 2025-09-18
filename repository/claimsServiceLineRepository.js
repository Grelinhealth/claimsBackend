const logger = require("../config/loggerApi.js");
const { db,sequelize } = require("../models");

const claimsModel = db.ClaimServiceLines;

const createClaimsServiceLines = async (claimsServiceLines) => {
  try {
    const claimsDetails = await claimsModel.bulkCreate(claimsServiceLines);
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - createClaimsServiceLines",
      error
    );
  }
};

module.exports = {
  createClaimsServiceLines,
};
