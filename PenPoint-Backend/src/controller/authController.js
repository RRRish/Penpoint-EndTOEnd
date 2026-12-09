import authmodel from "../models/authModels.js";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import userModel from "../models/authModels.js";
import jwt from "jsonwebtoken";

async function register(req, res) {
  const { username, email, password } = req.body;

  const userExist = await authmodel.findOne({
    $or: [{ username }, { email }],
  });
  if (userExist) {
    return res.status(409).json({
      message: "User Already exist",
    });
  }

  const hashedPass = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hashedPass,
  });

  const token = jwt.sign(
    {
      // process of generatting token
      id: user._id,
    },
    process.env.secretKey,
  );

  res.cookie("jwt_token", token); // token stored in local storage of browser

  res.status(200).json({
    message: "User registered",
  });
}

async function login(req, res) {
  console.log("BODY:", req.body);
  const { username, email, password } = req.body;
  console.log(req.body);

  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (user === null) {
    res.status(401).json({
      message: "User did not exist",
    });
  }
  const Check = await bcrypt.compare(password, user.password);

  if (!Check) {
    res.status(401).json({
      message: " Wrong Password",
    });
  }

  const token = await jwt.sign(
    {
      id: user._id,
    },
    process.env.secretKey,
  );

  res.cookie("jwt_token", token);

  res.status(200).json({
    message: "Login sucessfully",
    user: user,
  });
}
async function logout(req, res) {
  res.clearCookie("jwt_token");
  res.status(200).json({
    message: "Logout sucessfully",
  });
}
async function getUser(req, res) {
  const token = req.cookies.jwt_token;
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.secretKey);
    const user = await userModel.findById(decoded.id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    } else {
      res.status(200).json({
        message: "User found",
        user: user,
      });
    }
  } catch (err) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
}

export default { register, login, logout, getUser };
