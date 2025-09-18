const { model } = require("mongoose");
const logger = require("../config/loggerApi.js");
const { db, sequelize } = require("../models");

const claimsModel = db.ClaimsDetails;
const claimDateModel = db.ClaimDates;
const claimOtherIdModel = db.ClaimOtherIds;
const claimStatusCodeModel = db.ClaimStatusCodes;
const claimStatusEntryModel = db.ClaimStatusEntries;
const claimServiceLineModel = db.ClaimServiceLines;

const createClaimsDetails = async (elligibilityDetails) => {
  try {
    const claimsDetails = await claimsModel.create(elligibilityDetails);
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - createClaimsDetails",
      error
    );
  }
};

const bulkCreateClaimsDetails = async (claimsInfo) => {
  try {
    const claimsDetails = await claimsModel.bulkCreate(claimsInfo);
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - bulkCreateClaimsDetails",
      error
    );
  }
};

const getAllClaimsByFileId = async (fileId) => {
  try {
    logger.info("Enter in claimsRepository - getAllClaimsByFileId");
    const claimsDetails = await claimsModel.findAll({
      where: {
        file_id: fileId,
      },
    });
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - getAllClaimsByFileId",
      error
    );
  }
};

const updateClaimsDetails = async (claimsInfo, claimsId) => {
  try {
    const claimsDetails = await claimsModel.update(claimsInfo, {
      where: {
        id: claimsId,
      },
    });
    return claimsDetails;
  } catch (error) {
    logger.error(
      "Error occured in claimsRepository - updateClaimsDetails",
      error
    );
  }
};

const getAllClaims = async () => {
  try {
    const claimsDetails = await claimsModel.findAll({
      includes: [
        { model: claimDateModel },
        { model: claimOtherIdModel },
        { model: claimStatusCodeModel },
        { model: claimStatusEntryModel },
        { model: claimServiceLineModel },
      ],
    });
    return claimsDetails;
  } catch (error) {
    logger.error("Error occured in claimsRepository - getAllClaims", error);
  }
};

const getClaimById = async (claimsId) => {
  try {
    const claimsDetails = await claimsModel.findByPk(claimsId,{
      include: [
        { model: claimDateModel },
        { model: claimOtherIdModel },
        { model: claimStatusCodeModel },
        { model: claimStatusEntryModel },
        { model: claimServiceLineModel },
      ],
    });
    return claimsDetails;
  } catch (error) {
    logger.error("Error occured in claimsRepository - getClaimById", error);
  }
};

const getDashboardCount = async () => {
  try {
    const results = await sequelize.query(
      `
  SELECT 
    COUNT(*) AS totalclaims,
    SUM(CASE 
        WHEN claim_status_reason_code IN (20,54,78,101,102,104,107,112,113,114,115,122,152,506,685,690,691,717) THEN 1 
        ELSE 0 
    END) AS proccessedClaims,
    SUM(CASE 
        WHEN claim_status_reason_code IN (65,182,183,355,383,497,554,591,592,606,607,608,643,655) THEN 1 
        ELSE 0 
    END) AS paidClaims,
        SUM(CASE 
        WHEN claim_status_reason_code IN (53,402,482,510,511,512,684,693,694,697,710,744,745) THEN 1 
        ELSE 0 
    END) AS errorClaims,
    SUM(CASE 
        WHEN claim_status = 'Pending' THEN 1 
        ELSE 0 
    END) AS pending
  FROM claims_details;
`,
      {
        type: sequelize.QueryTypes.SELECT,
      }
    );
    return results;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - getDashboardCount",
      error
    );
  }
};

module.exports = {
  createClaimsDetails,
  bulkCreateClaimsDetails,
  getAllClaimsByFileId,
  updateClaimsDetails,
  getAllClaims,
  getClaimById,
  getDashboardCount
};
  