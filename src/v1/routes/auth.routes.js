import express from "express";
import welcomeControllers from "../app/controllers/welcomeControllers.js";
import authControllers from "../app/controllers/authController.js";
import { multerMiddleware } from "../../config/multer.js";

const authRouter = express.Router();

authRouter.get("/", (req, res) => res.send("Welcome auth routes"));
authRouter.post("/login",multerMiddleware, authControllers.loginHandler);

export default authRouter;
