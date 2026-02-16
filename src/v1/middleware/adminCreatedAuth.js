import UnauthorizedError from "../../exceptions/UnauthorizedError.js";
import { userDB } from "../app/modules/users/services/userDB.js";

const adminCreatedAuthMiddleware = async (req, res, next) => {
  try {
    const admin = await userDB.find({ existence: true, role: "admin" });
    if (admin) throw new UnauthorizedError("Admin already exist");

    next();
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export default adminCreatedAuthMiddleware;
