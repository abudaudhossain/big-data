import express from "express";
import BigdataControllers from "../app/controllers/bigdata.controller.js";

const bigdataRouter = express.Router();

bigdataRouter.get("/", BigdataControllers.welcomeHandler);
bigdataRouter.post("/insert", BigdataControllers.insertDataHandler);

export default bigdataRouter;