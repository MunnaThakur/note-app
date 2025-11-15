const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.middleware = async (req,res,next)=>{
  try {
    const token = req.headers.authorization.split(' ')[1]
    if(!token){
      return res.status(401).json({success: false, message: "Unauthorized"})
    }
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    if(!decoded){
      return res.status(401).json({success: false, message: "Invalid token!"});
    }
    const user = await User.findById(decoded.id);
    if(!user){
      return res.status(401).json({success: false, message: "No user found!"})
    }
    const newUser = {name: user.name, id: user._id};
    req.user = newUser;
    next();
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({success: false, message: "Please login..."})
  }
}
