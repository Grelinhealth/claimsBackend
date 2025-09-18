const logger = require("../config/loggerApi.js");
const multer = require("multer");
const path = require("path");
const readXlsxFile = require("read-excel-file/node");
const jwtDecodeService = require("../services/jwtDecodeService");
const claimsService = require("../services/claimsService");
const { generateUniqueFilename } = require("../constant.js");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: "10000000" },
  fileFilter: (req, file, cb) => {
    const fileTypes = /pdf|PDF|text|docx|DOCX\/plain/;
    const mimType = fileTypes.test(file.mimetype);
    const extname = fileTypes.test(path.extname(file.originalname));
    // if (mimType && extname) {
      return cb(null, true);
    // // }
    // cb("give proper files format to upload");
    // logger.error(
    //   "Error -caseDocumentcontroller - upload:",
    //   "give proper files format to upload"
    // );
  },
});

const extractData = async (req, res) => {
  try {
    const reqId = generateUniqueFilename();

    const parseXlsxFile = async (buffer) => {
      const rows = await readXlsxFile(buffer);
      const headers = rows[0];
      rows.shift();

      return rows.map((row) => {
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = row[index];
        });
        obj.file_name = req.file.originalname;
        obj.file_id = reqId;
        return obj;
      });
    };

    const parseCsvFile = async (buffer) => {
      const csv = buffer.toString('utf-8');
      const [headerLine, ...lines] = csv.split('\n').map(line => line.trim()).filter(Boolean);
      const headers = headerLine.split(',');

      return lines.map(line => {
        const values = line.split(',');
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = values[index];
        });
        obj.file_name = req.file.originalname;
        obj.file_id = reqId;
        return obj;
      });
    };

    let payrollDetailsArr = [];
    const { mimetype, buffer } = req.file;

    if (mimetype === 'text/csv') {
      payrollDetailsArr = await parseCsvFile(buffer);
    } else {
      payrollDetailsArr = await parseXlsxFile(buffer);
    }

    console.log(payrollDetailsArr);
    return payrollDetailsArr;
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Could not upload the file: " + req.file.originalname,
    });
  }
};
;

const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - uploadFile");
    // let token = req.headers["authorization"];
    // if (token && token.startsWith("Bearer ")) {
    //   token = token.slice(7); // removes "Bearer " (including the space)
    // }
    // let decodeValue = await jwtDecodeService.deocdeJwtToken(token);
    let decodeValue = {
      userId: 1,
      username: "admin",
    }
    const file = req.file;
    if (!file) return res.status(400).json({ message: "No file uploaded" });
    const extract = await extractData(req, res);
    const result = await claimsService.uploadFile(extract, decodeValue, res);
    if (result) {
      return res.status(200).json({
        message: "File processed successfully",
        extractedText: result,
      });
    } else {
      return res.status(400).json({
        message: "File not processed successfully",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllClaims = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - getAllClaims");
    const claimsList = await claimsService.getAllClaims();
    if (claimsList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        claimsList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getClaimById = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - getClaimById");
    const claimsList = await claimsService.getClaimById(req.params.id);
    if (claimsList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        claimsList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getDashboardCount = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - getDashboardCount");
    const claimsList = await claimsService.getDashboardCount();
    if (claimsList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        claimsList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};


module.exports = {
  upload,
  uploadFile,
  getAllClaims,
  getClaimById,
  getDashboardCount
};
