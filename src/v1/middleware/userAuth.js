// Importing all necessary packages
import JWT from "jsonwebtoken";

import UnauthorizedError from "../../exceptions/UnauthorizedError.js";
import AccessTokenError from "../../exceptions/AccessTokenError.js";

/**
 * Middleware to authenticate the user using JWT
 *
 * @param {Object} req - Express request object
 * @param {Object} req.cookies - Cookies attached to the request
 * @param {Object} req.headers - Headers attached to the request
 * @param {Object} req.nativeRequest - Custom object to attach user details and some important data
 * @param {Object} res = Express response object
 * @param {Function} next - Express next middleware function
 */

const userAuthMiddleware = async (req, res, next) => {
  let accessToken = null,
    refreshToken = null;
  try {
    accessToken = req.cookies.accessToken;
    refreshToken = req.cookies.refreshToken;

    if (!accessToken) {
      accessToken = req.headers?.authorization?.split(" ")[1];
    }

    if (!refreshToken) {
      refreshToken = req.headers?.refresh_token;
    }

    if (!accessToken) {
      if (!refreshToken) {
        throw new UnauthorizedError("Invalid User.");
      } else {
        throw new AccessTokenError("Invalid access token");
      }
    }

    let decoded = JWT.verify(
      accessToken,
      process.env.JWT_KEY,
      (err, decoded) => {
        if (err) {
          throw new AccessTokenError("Invalid JWT. Please log in again");
        }
        return decoded;
      }
    );

    req.nativeRequest.setUserId = session.user;
    req.nativeRequest.accessToken = accessToken;
    req.nativeRequest.refreshToken = refreshToken;
    req.nativeRequest.decoded = decoded;
    req.nativeRequest.session = session;

    // Pass control to the next middleware function or route handler
    next();
  } catch (error) {
    next(error);
  }
};

// Exporting the middleware
export default userAuthMiddleware;
