const { default: map } = require("read-excel-file/map");
const axios = require("axios");
const logger = require("../config/loggerApi.js");
const mappers = require("../mappers.js");
const claimsRepository = require("../repository/claimsRepository.js");
const claimsStatusEntriesRepository = require("../repository/claimStatusentryRepository.js");
const claimsStatusCodesRepository = require("../repository/claimsStatusCodeRepository.js");
const claimsOtherIdsRepository = require("../repository/claimsOtheridRepository.js");
const claimsDatesRepository = require("../repository/claimsDateRepository.js");
const claimsServiceLinesRepository = require("../repository/claimsServiceLineRepository.js");

const uploadFile = async (arr, decoded, res) => {
  try {
    logger.info("Enter into claimsService - uploadFile");
    let claimsRecords = await mappers.mapClaimDetails(arr, decoded);
    let claimsResult = await claimsRepository.bulkCreateClaimsDetails(
      claimsRecords
    );
    if (claimsResult) {
      checkClaims(claimsRecords[0].file_id);
      return "";
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const checkClaims = async (fileId) => {
  try {
    logger.info("Enter in claimsService - checkClaims");
    const claimsList = await claimsRepository.getAllClaimsByFileId(fileId);
    const token = await pverifyToken();
    if (claimsList.length > 0) {
      await Promise.all(
        claimsList.map(async (item) => {
          try {
            const checkclaimInfo = await mappers.checkclaim(item);
            let info = JSON.stringify(checkclaimInfo);
            const response = await axios.post(
              "https://api.pverify.com/api/ClaimStatusInquiry",
              info,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  "Client-API-Id": "d052e7b8-036c-4953-9a3f-ae31df93799c",
                  "Content-Type": "application/json",
                },
              }
            );
            console.log(response.data);
            const result = await mappers.mapUpdateClaim(response.data);
            const mapStatusEntries = await mappers.mapStatusEntries(
              response.data,
              item.id
            );
            const mapStatusCodes = await mappers.mapStatusCodes(
              response.data,
              item.id
            );
            const mapOtherIds = await mappers.mapOtherIds(
              response.data,
              item.id
            );
            const mapDates = await mappers.mapDates(response.data, item.id);
            const mapServiceLines = await mappers.mapServiceLines(
              response.data,
              item.id
            );
            console.log(result);
            console.log(mapStatusEntries);
            console.log(mapStatusCodes);
            console.log(mapOtherIds);
            console.log(mapDates);
            console.log(mapServiceLines);
            if (result) {
              await claimsRepository.updateClaimsDetails(result,item.id);
            }
            if (mapStatusEntries) {
              await claimsStatusEntriesRepository.createClaimsStatusEntries(
                mapStatusEntries
              );
            }
            if (mapStatusCodes) {
              await claimsStatusCodesRepository.createClaimsStatusCodes(
                mapStatusCodes
              );
            }
            if (mapOtherIds) {
              await claimsOtherIdsRepository.createClaimsOtherIds(mapOtherIds);
            }
            if (mapDates) {
              await claimsDatesRepository.createClaimsDates(mapDates);
            }
            if (mapServiceLines) {
              await claimsServiceLinesRepository.createClaimsServiceLines(
                mapServiceLines
              );
            }
          } catch (err) {
            console.error("Error processing item:", item, err.message);
          }
        })
      );
    }
  } catch (error) {
    console.error(
      "Error in eligibilityService - checkEligibility:",
      error.message
    );
  }
};

const pverifyToken = async () => {
  try {
    logger.info("Enter in eligibilityService - pverifyToken");
    const params = new URLSearchParams();
    params.append("grant_type", "client_credentials");
    params.append("client_id", "d052e7b8-036c-4953-9a3f-ae31df93799c");
    params.append("client_secret", "FV4aw5RSnOgr2em2av61vELnC84Tw");

    const response = await fetch(`https://api.pverify.com/Token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Failed to get token: ${response.status} ${response.statusText} - ${errorText}`
      );
    }
    const data = await response.json();
    return data.access_token;
  } catch (error) {
    logger.error("Error in eligibilityService - pverifyToken:", error);
  }
};

const getAllClaims = async () => {
  try {
    logger.info("Enter in claimsService - getAllClaims");
    const claimsList = await claimsRepository.getAllClaims();
    return claimsList;
  } catch (error) {
    console.error("Error in claimsService - getAllClaims:", error.message);
  }
};

const getClaimById = async (id) => {
  try {
    logger.info("Enter in claimsService - getClaimById");
    const claimsList = await claimsRepository.getClaimById(id);
    return claimsList;
  } catch (error) {
    console.error("Error in claimsService - getClaimById:", error.message);
  }
};

const getDashboardCount = async () => {
  try {
    logger.info("Enter in claimsService - getDashboardCount");
    const claimsList = await claimsRepository.getDashboardCount();
    return claimsList;
  } catch (error) {
    console.error("Error in claimsService - getDashboardCount:", error.message);
  }
};

module.exports = {
  uploadFile,
  getAllClaims,
  getClaimById,
  getDashboardCount
};
