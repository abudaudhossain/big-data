import express from "express";
import welcomeControllers from "./app/controllers/welcomeControllers.js";
import adminRouter from "./routes/admin.routes.js";
import adminControllers from "./app/controllers/admin/adminControllers.js";
import adminCreatedAuthMiddleware from "./middleware/adminCreatedAuth.js";
import userAuthMiddleware from "./middleware/userAuth.js";
import adminAuthMiddleware from "./middleware/adminAuth.js";
import { multerMiddleware } from "../config/multer.js";
import authRouter from "./routes/auth.routes.js";
import bigdataRouter from "./routes/bigdata.routes.js";
const router = express.Router();

router.get("/", welcomeControllers.welcomeHandler);
router.post(
  "/admin",
  adminCreatedAuthMiddleware,
  multerMiddleware,
  adminControllers.insertAdminHandler
);
router.use("/admin", userAuthMiddleware, adminAuthMiddleware, adminRouter);
router.use("/auth", authRouter);
router.use("/bigdata",bigdataRouter);


export default router;
