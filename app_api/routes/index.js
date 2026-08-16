const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    console.log('Auth Header Required but NOT PRESENT!');
    return res.sendStatus(401);
  }

  const headers = authHeader.split(' ');

  if (headers.length < 2) {
    console.log('Not enough tokens in Auth Header');
    return res.sendStatus(401);
  }

  const token = headers[1];

  if (!token) {
    console.log('Null Bearer Token');
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
    if (err) {
      console.log('Token Validation Error!');
      return res.status(401).json({
        message: 'Token Validation Error!'
      });
    }

    req.auth = verified;
    next();
  });
}

// Get all trips - public
router.get(
  '/trips',
  tripsController.tripsList
);

// Get one trip - public
router.get(
  '/trips/:tripCode',
  tripsController.tripsFindByCode
);

// Add a trip - authentication required
router.post(
  '/trips',
  authenticateJWT,
  tripsController.tripsAddTrip
);

// Update a trip - authentication required
router.put(
  '/trips/:tripCode',
  authenticateJWT,
  tripsController.tripsUpdateTrip
);

// Register
router
  .route('/register')
  .post(authController.register);

// Login
router
  .route('/login')
  .post(authController.login);

module.exports = router;