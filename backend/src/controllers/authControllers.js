import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .send({ success: false, message: "Required Data Not Found" });
  }

  // Checking if email is already registred
  const userData = await userModel.findOne({ email: email });
  if (userData) {
    return res
      .status(400)
      .send({ success: false, message: "User Already Exists" });
  }
  // Hashing user password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Add this new user to database
  const newUser = new userModel({
    name: name,
    email: email,
    password: hashedPassword,
    role: "client",
  });

  // Saving user to db
  const newUserData = await newUser.save();

  return res.send({
    success: true,
    message: "User Registered Successfully",
    data: newUserData,
  });
}

async function login(req, res) {
  const { email, password } = req.body;
  const userData = await userModel.findOne({ email: email });

  // Checking if there is some user with that email
  if (!userData) {
    return res
      .status(400)
      .send({ success: false, message: "Email Or Password is Invalid" });
  }

  const dbUserPassword = userData.password;
  const isPasswordMatch = await bcrypt.compare(password, dbUserPassword);

  // Checking if password is correct
  if (!isPasswordMatch) {
    return res
      .status(400)
      .send({ success: false, message: "Email Or Password is Invalid" });
  }

  // Generate token
  const jwtPayload = {
    name: userData.name,
    email: userData.email,
    userId: userData._id,
    role: userData.role,
  };
  const token = jwt.sign(jwtPayload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRY,
  });

  // Send token in cookies
  const isProduction = process.env.MODE == "production";
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });

  // Send the success respose
  return res.send({
    success: true,
    message: "Login Successfully",
    data: jwtPayload,
  });
}
async function logout(req, res) {
  const isProduction = process.env.MODE == "production";
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
  return res.send({ success: true, message: "Logout Successfully" });
}
async function getMe(req, res) {
  return res.send({ success: true, message: "Success", data: req.user });
}

export { register, login, logout, getMe };
