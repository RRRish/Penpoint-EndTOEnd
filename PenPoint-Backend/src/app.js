import express from "express";
import authroutes from "./routes/authRoutes.js"
import pagesRoutes from "./routes/PagesRoutes.js"
import cookieParser from "cookie-parser";
import cors from "cors";
const app=express();
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({extended : true}));
const whitelist = ["http://localhost:5173", "http://localhost:3000"];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || whitelist.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use("/pen/authRoutes", authroutes);
app.use("/pen/pages",pagesRoutes);

export default app;