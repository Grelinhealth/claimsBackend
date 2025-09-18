/**
 * Establishes the connection between our mysql database and sequelize.
 * Synchronises the database with our model by invoking the necessary model.
 * Establishes the Associations among tables.
 */

const dbConfig = require("../config/config.js");
const logger = require("../config/loggerApi.js");

const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: 0,
  logging: process.env.NODE_ENV === "production" ? false : console.log,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Set to true in production with proper CA
    },
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  },
});

sequelize
  .authenticate()
  .then(() => {
    // console.log("connected to database..");
    logger.info("Data base connection sucessfull");
  })
  .catch((err) => {
    // console.log("Error" + err);
    logger.error("Data base connection error:", err);
  });

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.ClaimsDetails = require("./ClaimsDetailsModel")(sequelize, DataTypes);
db.ClaimStatusEntries = require("./ClaimStatusEntriesModel")(
  sequelize,
  DataTypes
);
db.ClaimStatusCodes = require("./ClaimStatusCodeModel")(sequelize, DataTypes);
db.ClaimDates = require("./ClaimDateModel.js")(sequelize, DataTypes);
db.ClaimOtherIds = require("./ClaimOtherIdModel.js")(sequelize, DataTypes);
db.ClaimServiceLines = require("./ClaimServiceLineModel.js")(
  sequelize,
  DataTypes
);

db.sequelize
  .sync()
  // .sync({ force: true })
  // .sync({ alter: true })
  .then(() => {
    // console.log("yes re-sync done!");
    logger.info("re-sync done Sucessfully.");
  })
  .catch((err) => {
    logger.error("re-sync:", err);
  });

// claims_details 1 : M claim_status_codes
db.ClaimsDetails.hasMany(db.ClaimStatusCodes, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});
db.ClaimStatusCodes.belongsTo(db.ClaimsDetails, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});


// claims_details 1 : M claim_other_ids
db.ClaimsDetails.hasMany(db.ClaimOtherIds, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});
db.ClaimOtherIds.belongsTo(db.ClaimsDetails, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});



// claims_details 1 : M claim_dates
db.ClaimsDetails.hasMany(db.ClaimDates, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});
db.ClaimDates.belongsTo(db.ClaimsDetails, {
  foreignKey: "claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});



// claims_details 1 : M claim_service_lines
db.ClaimsDetails.hasMany(db.ClaimServiceLines, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});
db.ClaimServiceLines.belongsTo(db.ClaimsDetails, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});

db.ClaimsDetails.hasMany(db.ClaimStatusEntries, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});

db.ClaimStatusEntries.belongsTo(db.ClaimsDetails, {
  foreignKey:"claim_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
  constraints: true,
});



module.exports = { db, sequelize };
