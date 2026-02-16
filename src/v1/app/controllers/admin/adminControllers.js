import bcrypt from "bcrypt";

import ValidationError from "../../../../exceptions/ValidationError.js";

import response from "../../../../utils/native.js";
import { userDB } from "../../modules/users/services/userDB.js";
import userValidationHelper from "../../validation/userValidationHelper.js";
import validationHelper from "../../validation/validationHelper.js";

const saltRounds = 10;

const adminControllers = {
  insertAdminHandler: async (req, res, next) => {
    let query = {
      existence: { $ne: false },
      isActivated: true,
    };

    try {
      req.body = { ...req.body };
      const { name, email, phone, password } = req.body;

      //  @validation part
      validationHelper.ObjExists(["name", "password", "email"], req.body);
      if (!email && !phone) {
        throw new ValidationError("Email or Phone number are required");
      }
      validationHelper.isEmpty(req.body);

      // Exist user validation
      if (phone) {
        if (validationHelper.phoneValidation(phone))
          throw new ValidationError("Invalid phone number");
        query.phone = phone;
      }
      if (email) {
        if (validationHelper.validateEmail(email))
          throw new ValidationError("Invalid email");
        query.email = email;
      }
      if (email && phone) {
        query = {
          existence: true,
          isActivated: true,
          $or: [{ phone: phone }, { email: email }],
        };
      }
      // console.log("query: ", query)

      const users = await userDB.finds(query);
      // console.log("users: ", users)
      let validationResult = userValidationHelper.duplicateUserValidation(
        users,
        null,
        phone,
        email
      );
      if (validationResult.isInvalid) {
        throw new ValidationError(validationResult.message);
      }

      // create user
      const saveUser = {
        name,
        email,
        phone,
        role: "admin",
        isActivated: true,
        isApproved: true,
      };
      const salt = bcrypt.genSaltSync(saltRounds);
      const hash = bcrypt.hashSync(password, salt);
      saveUser.password = hash;

      const result = await userDB.create(saveUser);
      if (!result) {
        throw new ValidationError("Admin create failed");
      }

      response(
        {
          success: true,
          message: "Admin signup completed successfully",
          data: {
            name,
            email,
            role: result.role,
          },

          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      console.log(error);
      next(error);
    }
  },
};

export default adminControllers;
