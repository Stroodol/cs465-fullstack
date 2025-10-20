const express = require("express");
const router = express.Router();

//Import the controllers we will route
const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

router.route("/register").post(authController.register);
router.route("/login").post(authController.login);

//define route for our trips endpoint
router
    .route("/trips")
    .get(tripsController.tripsList) //GET Method routes tripList
    .post(authenticateJWT, tripsController.tripsAddTrip); //post method adds a trip

//Get Method routes tripsFindByCode - requires parameter
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip);
    
module.exports = router;