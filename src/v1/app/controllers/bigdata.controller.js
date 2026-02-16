import response from "../../../utils/native.js";
import { userDB } from "../modules/users/services/userDB.js";

const BigdataControllers = {
  welcomeHandler: async (req, res, next) => {
    try {
      console.log("req", req.nativeRequest);

      const users = await userDB.finds({ existence: true, isActivated: true });
  
      response(
        {
          success: true,
          message: "Data loaded Successful",
          data: users,
          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      next(error);
    }
  },
  insertDataHandler: async (req, res, next) => {
    try {
      
    } catch (error) {
      next(error);
    }
  }
};

export default BigdataControllers;
