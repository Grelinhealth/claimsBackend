const logger = require("./config/loggerApi.js");
const { db } = require("./models");
const moment = require("moment");

const mapClaimDetails = async (claimDetails, decoded) => {
  try {
    const Records = await Promise.all(
      claimDetails.map(async (details) => {
        const claimsArray = {
          file_id: details.file_id,
          user_login_id: decoded?.userId || 1,
          payer_name: details["Payer Name"],
          payer_code: details["Payer Code"],
          provider_first_name: details["Provider First Name"],
          provider_last_name: details["Provider Last Name"],
          provider_npi: details["Provider NPI"],
          provider_tax_id: details["Provider Tax Id"],
          subscriber_id: details["Subscriber ID"],
          subscriber_first_name: details["Subscriber First Name"],
          subscriber_last_name: details["Subscriber Last Name"],
          subscriber_dob: details["Subscriber DOB"],
          subscriber_gender: details["Subscriber Gender"],
          relationship: details["Relationship"],
          dependent_first_name: details["Dependent First Name"],
          dependent_last_name: details["Dependent Last Name"],
          dependent_dob: details["Dependent DOB"]
            ? moment(details["Dependent DOB"]).format("YYYY-MM-DD")
            : null,
          dependent_gender: details["Dependent Gender"],
          service_start_date: moment(details["Service Start Date"]).format(
            "YYYY-MM-DD"
          ),
          service_end_date: moment(details["Service End Date"]).format(
            "YYYY-MM-DD"
          ),
          payer_claim_no: details["Payer Claim Number"],
          claim_charge_amount: details["Claim Charge Amount"],
          location: details["Location"],
          mrn: details["MRN"],
          notes: details["Notes"],
          internal_id: details["Internal Id"],
          customer_id: details["Customer Id"],
          claim_status: "Pending",
          created_by: decoded?.username || "admin",
          modified_by: decoded?.username || "admin",
        };
        // Optional: simulate async work
        await Promise.resolve(); // or call another async function here
        return claimsArray;
      })
    );
    return Records;
  } catch (error) {
    logger.error("Error occured in mappers - mapClaimDetails", error);
  }
};

const checkclaim = async (claims) => {
  try {
    return {
      PayerCode: claims.payer_code,
      ProviderFirstName: null, // No matching field in dataValues
      ProviderLastName: claims.provider_name,
      ProviderNPI: claims.provider_npi,
      ProviderFederalTaxId: claims.provider_tax_id,
      PayerClaimNumber: claims.payer_claim_no,
      ChargeAmount: parseFloat(claims.claim_charge_amount),
      ServiceStartDate: claims.service_start_date,
      ServiceEndDate: claims.service_end_date,
      Subscriber: {
        FirstName: claims.subscriber_first_name,
        MiddleName: null, // No matching field
        LastName: claims.subscriber_last_name,
        DOB: claims.subscriber_dob,
        Gender: claims.subscriber_gender,
        MemberID: claims.subscriber_id,
      },
      IsPatientDependent: claims.relationship === "true", // Convert string to boolean
      Dependent: {
        FirstName: claims.dependent_first_name || null,
        MiddleName: null, // No matching field
        LastName: claims.dependent_last_name || null,
        DOB: claims.dependent_dob || null,
        Gender: claims.dependent_gender || null,
        RelationWithSubscriber: claims.relationship,
        Address: null, // No matching field
      },
      Location: claims.location,
      Batch: "NA",
      RequestSource: "Premium",
      SearchCriteriaID: 8035,
      ReferenceID: null,
      ClientUserID: 0,
      ClientID: 0,
      Notes: claims.notes || null,
      InternalId: claims.internal_id || null,
      CustomerId: claims.customer_id || null,
    };
  } catch (error) {
    logger.error("Error occured in mappers - checkclaim", error);
  }
};

function mapUpdateClaim(res) {
  try {
    return {
      payer_name: res?.payer?.info?.name || null,
      payer_type: res?.payer?.info?.type || null,
      payer_qualifier: res?.payer?.info?.qualifier || null,
      payer_id: res?.payer?.info?.id || null,
      provider_name: res?.providerInfo?.name || null,
      provider_type: res?.providerInfo?.type || null,
      provider_qualifier: res?.providerInfo?.qualifier || null,
      provider_id: res?.providerInfo?.id || null,
      subscriber_id: res?.subscriber?.id|| null,
      subscriber_name: res?.subscriber?.name || null,
      subscriber_qualifier: res?.subscriber?.qualifier || null,
      subscriber_first_name: res?.subscriber?.firstName || null,
      subscriber_last_name: res?.subscriber?.lastName || null,
      subscriber_dob: res?.subscriber?.dob || null,
      subscriber_type: res?.subscriber?.type || null,
      dependent_first_name: res?.dependent ? res?.dependent?.firstName : null,
      dependent_last_name: res?.dependent ? res?.dependent?.lastName : null,
      dependent_dob: res?.dependent ? res?.dependent?.dob : null,
      dependent_gender: res?.dependent ? res?.dependent?.gender : null,
      service_date_range_raw: res?.claimStatuses[0]?.dates[0]?.Value,
      payer_claim: null,
      payer_claim_no: res?.payerClaimNo,
      category_code: res?.categoryCode,
      category: res?.category,
      claim_status_reason_code: res?.claimStatusReasonCode,
      claim_status: res?.claimStatus,
      processed_with_error: res?.processedWithError,
      api_response_code: res?.apiResponseCode,
      api_response_message: res?.apiResponseMessage,
      raw_json: res
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapUpdateClaim", error);
  }
}

/** claim_status_entries (1:M per claim) */
function mapStatusEntries(res, claim_id) {
  try {
    const entries = res.claimStatuses || [];
    return entries.map((e) => {
      const si = e.statusInfo || {};
      return {
        claim_id,
        effective_date: moment(si.effectiveDate).format("YYYY-MM-DD") || null,
        charge_amount: si.chrageAmount ?? null, // API typo respected
        payment_amount: si.paymentAmount ?? null,
        adjudication_finalized_date: moment(si.adjudicationFinalizedDate).format("YYYY-MM-DD") ||null,
        remittance_date: moment(si.remittanceDate).format("YYYY-MM-DD") ||null,
        check_number: si.checkNumber ?? null,
        status_info_raw: si,
      };
    });
  } catch (error) {
    logger.error("Error in claimsMapper - mapClaimDetails:", error);
  }
}

/** claim_status_codes (1:M per status entry) -> StatusInfo.statuses[] */
function mapStatusCodes(res, claim_id) {
  try {
    const out = [];
    (res.claimStatuses || []).forEach((entry, idx) => {
      const si = entry.statusInfo || {};
      (si.statuses || []).forEach((s) => {
        out.push({
          claim_id,
          category_code: s.categoryCode ?? null,
          category: s.category ?? null,
          status_code: s.statusCode ?? null,
          claim_status_text: s.claimStatus ?? null,
          type: s.type ?? null,
        });
      });
    });
    return out;
  } catch (error) {
    logger.error("Error in claimsMapper - mapStatusCodes:", error);
  }
}

/** claim_other_ids (1:M per status entry) -> otherIndentificationInfo[] */
function mapOtherIds(res, claim_id) {
  try {
    const out = [];
    (res.claimStatuses || []).forEach((entry, idx) => {
      (entry.otherIndentificationInfo || []).forEach((oi) => {
        out.push({
          claim_id,
          qualifier: oi.qualifier ?? null,
          id_value: oi.id ?? null,
          description: oi.description ?? null,
        });
      });
    });
    return out;
  } catch (error) {
    logger.error("Error in claimsMapper - mapOtherIds:", error);
  }
}

/** claim_dates (1:M per status entry) -> dates[] */
function mapDates(res, claim_id) {
  try {
    const out = [];
    (res.claimStatuses || []).forEach((entry, idx) => {
      (entry.dates || []).forEach((d) => {
        out.push({
          claim_id,
          qualifier: d.qualifier ?? null,
          value: d.value ?? null,
        });
      });
    });
    return out;
  } catch (error) {
    console.error("Error in mapClaimDetails:", error.message);
    logger.error("Error in mapClaimDetails:", error.message);
  }
}

/** claim_service_lines (1:M per status entry) -> serviceLines[] */
function mapServiceLines(res, claim_id, statusEntryIds) {
  try {
    const out = [];

    if (res.claimStatuses.ServiceLines > 0) {
      (res.claimStatuses || []).forEach((entry, idx) => {
        (entry.serviceLines || []).forEach((sl) => {
          out.push({
            claim_id,
            claim_status_entry_id: statusEntryIds[idx],
            raw_json: sl || null,
          });
        });
      });
      return out;
    }
    return null;
  } catch (error) {
    logger.error("Error in mappers - mapStatusEntries:", error.message);
  }
}

module.exports = {
  mapClaimDetails,
  checkclaim,
  mapStatusEntries,
  mapStatusCodes,
  mapOtherIds,
  mapDates,
  mapServiceLines,
  mapUpdateClaim,
};
