const express = require('express');
const {register, login, verifyUser} = require('../controller/authController');
const { middleware } = require('../middleware/middleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/verify', middleware, verifyUser)

// router.get('/verify', middleware, async(req,res)=>{
//   return res.status(200).json({success: true, user: req.user})
// })

module.exports = router;