 import express from "express";
import authController from "../controller/authController.js"
 const Router=express.Router();

 Router.post("/register",authController.register);
 Router.post("/login",authController.login);
 Router.post("/logout",authController.logout);
 Router.get("/user",authController.getUser);

 export default Router;