// const express = require('express');
// const router = express.Router();

// const { isUser } = require('../middlewares/auth');

// // User Dashboard
// router.get('/dashboard', isUser, (req, res) => {
//     res.send('Welcome to User Dashboard');
// });

// // User Logout Shortcut
// router.get('/logout', (req, res) => {
//     res.clearCookie('role');
//     res.send('User Logged Out');
// });

// module.exports = router;



const express = require('express');
const router = express.Router();

const { isUser } = require('../middlewares/auth');

// User Dashboard
router.get('/dashboard', isUser, (req, res) => {
    res.send('Welcome to User Dashboard');
});

// User Logout
router.get('/logout', (req, res) => {
    res.clearCookie('role');
    res.send('User Logged Out');
});

module.exports = router;
