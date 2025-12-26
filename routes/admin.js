// const express = require('express');
// const router = express.Router();

// const { isAdmin } = require('../middlewares/auth');

// // Admin Dashboard
// router.get('/dashboard', isAdmin, (req, res) => {
//     res.send('Welcome to Admin Dashboard');
// });

// // Admin Logout Shortcut
// router.get('/logout', (req, res) => {
//     res.clearCookie('role');
//     res.send('Admin Logged Out');
// });

// module.exports = router;



const express = require('express');
const router = express.Router();

const { isAdmin } = require('../middlewares/auth');

// Admin Dashboard
router.get('/dashboard', isAdmin, (req, res) => {
    res.send('Welcome to Admin Dashboard');
});





// Admin Logout
router.get('/logout', (req, res) => {
    res.clearCookie('role');
    res.send('Admin Logged Out');
});

module.exports = router;
