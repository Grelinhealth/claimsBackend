const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const claimsController = require("../../controllers/claimsController");


router.post(
  "/upload",
  claimsController.upload.single("file"),
  claimsController.uploadFile
);
router.get("/getAllClaims", claimsController.getAllClaims);
router.get("/getClaimById/:id", claimsController.getClaimById);
router.get("/dashboardCount", claimsController.getDashboardCount);


module.exports = router;
