const express = require("express");
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      return res
        .status(401)
        .json({ success: false, message: "User already exist" });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    return res.status(201).json({ message: "User register successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Something went wrong!" });
  }
};
// End register
exports.login = async(req,res) =>{
  try {
    const{email, password} = req.body;
    if(!email, !password){
      res.status(400).json({message: "Email and password are required"})
    }
    const user = await User.findOne({email});
    if(!user){
      return res.status(404).json({message: "User not found!"})
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
      return res.status(401).json({message: "Invalid password"})
    }
    const token = jwt.sign({id: user._id}, process.env.SECRET_KEY, {expiresIn: "5hr"})

    res.status(200).json({success: true, message: "Login successful", User: user.name, token,});

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Something went wrong!"})
  }
}
// End login

exports.verifyUser = async(req,res)=>{
  return res.status(200).json({success: true, user: req.user})
}
