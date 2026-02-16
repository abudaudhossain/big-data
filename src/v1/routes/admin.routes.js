import express from "express";
import welcomeControllers from "../app/controllers/welcomeControllers.js";

const adminRouter = express.Router();

adminRouter.get("/", welcomeControllers.welcomeHandler);

export default adminRouter;
