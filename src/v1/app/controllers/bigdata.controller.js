import { generate } from "../../../../make_user.js";
import response from "../../../utils/native.js";
import readJSON, { readJSONStream } from "../../../utils/readJSON.js";
import { userDB } from "../modules/users/services/userDB.js";

const BigdataControllers = {
  welcomeHandler: async (req, res, next) => {
    try {
      console.log("req", req.nativeRequest);
      const { page, limit, age } = req.query;
      const query = {  
        status: true,
        existence: true
      };
      if (age) query.age = age;
      const startIndex = (page - 1) * limit;
      
      const [users, total] = await Promise.all([
        userDB.finds(query, {}, startIndex || 0, limit || 10, { name: 1 }),
        userDB.totalCount(query)
      ]); 

      response(
        {
          success: true,
          message: "Data loaded Successful",

          data: {
            total,
            count: users.length,
            users
          },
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
      const totalUsers = await userDB.totalCount({});
      // const result = await generate(totalUsers);
      // const count = await userDB.totalCount({});
      response(
        {
          success: true,
          message: "Data inserted Successful",
          data: { count: totalUsers },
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
