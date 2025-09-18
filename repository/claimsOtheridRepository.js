const logger = require("../config/loggerApi.js");
const { db,sequelize } = require("../models");

const claimsModel = db.ClaimOtherIds;

const createClaimsOtherIds = async (claimsOtherIds) => {
  try {
    const claimsDetails = await claimsModel.bulkCreate(claimsOtherIds);
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - createClaimsOtherIds",
      error
    );
  }
};  

module.exports = {
  createClaimsOtherIds,
};
