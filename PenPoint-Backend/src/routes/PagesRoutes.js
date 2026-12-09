 import express from "express";
 import pageController from "../controller/pageController.js";
import multer from "multer";
 const Router=express.Router();

 const upload= multer({
    storage:multer.memoryStorage(),
 })
 Router.get("/all-pages", pageController.all_pages);
 Router.post("/create", upload.single("image"), pageController.create);
 Router.post("/update", pageController.update);
 Router.post("/deletePage", pageController.deletePage);
 Router.get("/getPage/:id", pageController.getPageDetails);

 export default Router;