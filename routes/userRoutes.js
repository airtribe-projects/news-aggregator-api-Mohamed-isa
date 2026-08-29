const express = require('express');

const {
    registerUser,
    loginUser,
    getPreferences,
    updatePreferences
} = require('../controllers/userController');

const authenticateToken = require(
    '../middleware/authMiddleware'
);

const router = express.Router();


router.post('/signup', registerUser);

router.post('/login', loginUser);

router.get(
    '/preferences',
    authenticateToken,
    getPreferences
);

router.put(
    '/preferences',
    authenticateToken,
    updatePreferences
);


module.exports = router;