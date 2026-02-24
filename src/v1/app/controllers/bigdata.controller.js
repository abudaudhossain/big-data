import { generate } from "../../../../make_user.js";
import response from "../../../utils/native.js";
import readJSON, { readJSONStream } from "../../../utils/readJSON.js";
import { userDB } from "../modules/users/services/userDB.js";

const BigdataControllers = {
  welcomeHandler: async (req, res, next) => {
    try {
      console.log("req", req.nativeRequest);

      const users = await userDB.finds({ existence: true, isActivated: true },{}, 0, 10, { name: 1 });
      // const users =await readJSONStream("./data/test.json");
      // const users =await readJSON("users_1.json");
  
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
        const result = await generate();
       response(
        {
          success: true,
          message: "Data inserted Successful",
          data: result,
          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      next(error);
    }
  }
};

export default BigdataControllers;
