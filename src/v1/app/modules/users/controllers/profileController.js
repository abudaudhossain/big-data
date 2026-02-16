import handlers from "../../../exceptions/handlers.js";
import NotFoundError from "../../../exceptions/NotFoundError.js";
import ValidationError from "../../../exceptions/ValidationError.js";
import { eventFormatter } from "../../../utils/data/formate/event.js";
import { meetupsFormatter } from "../../../utils/data/formate/meetups.js";
import { newsFormatter } from "../../../utils/data/formate/news.js";
import response from "../../../utils/native.js";
import { getFileUrl } from "../helpers/utility.js";
import { eventDB } from "../services/db/eventDB.js";
import { getPointDB } from "../../modules/point/services/db/getPointDB.js";
import { meetupDB } from "../services/db/meetupDB.js";
import { newsDB } from "../services/db/newsDB.js";
import { pointDB } from "../../modules/point/services/db/pointDB.js";
import { profileDB } from "../services/db/profileDB.js";
import { userDB } from "../services/db/userDB.js";
import notification from "../services/notification.js";
import validationHelper from "../validation/validationHelper.js";
import fs from "fs";
import { badgeDB } from "../../modules/point/services/db/badgeDB.js";
import { setBadge } from "../services/user.services.js";
import { profileLogDB } from "../services/db/profileLogDB.js";

const profileController = {
  getProfileHandler: async (req, res) => {
    try {
      const user = req.nativeRequest.setUser;
      const profile = await profileDB.find({ _id: user._id });
      let {
        referenceName,
        reference,
        referenceContactNumber,
        phone,

        gender,
        dateOfBirth,
        bloodGroup,
        presentAddress,
        permanentAddress,
        maritalStatus,
        anniversaryDate,
        spouseName,

        occupation,
        companyName,
        designation,

        higherEducation,
        institutionName,
        yearOfGraduation,

        socialLinks,
        nidNumber,
        interestedArea,
        completionPercentage,
        totalPoint,
      } = profile ? profile : {};
      console.log(reference);
      const points = await pointDB.find(
        {},
        {
          targetPoint: 1,
        }
      );

      const targetPoint = points ? points : null;
      let badge = await badgeDB.find(
        { _id: user.badge },
        {
          createdBy: 0,
          __v: 0,
          status: 0,
          existence: 0,
          createdAt: 0,
          updatedAt: 0,
        }
      );
      if (badge) {
        let id = await setBadge(user._id);
        badge = await badgeDB.find(
          { _id: id },
          {
            createdBy: 0,
            __v: 0,
            status: 0,
            existence: 0,
            createdAt: 0,
            updatedAt: 0,
          }
        );
      }
      let profileRes = {
        id: user._id,
        name: user?.name ? user.name : null,
        phone: phone,
        email: user?.email ? user.email : null,
        avatar: user?.avatar ? user.avatar : null,
        role: user?.role
          ? {
              id: user.role._id,
              name: user.role?.name ? user.role?.name : null,
              permissions: user.role.permissions,
            }
          : null,
        nationalRole: profile?.nationalRole
          ? {
              id: profile.nationalRole._id,
              name: profile.nationalRole?.name
                ? profile.nationalRole?.name
                : null,
            }
          : null,
        organization: user?.organization
          ? {
              id: user?.organization?._id,
              name: user?.organization?.name ? user.organization.name : null,
              logo: user?.organization?.logo ? user.organization.logo : null,
            }
          : null,
        isActivated: user?.isActivated,
        isApproved: user?.isApproved,

        referenceName,
        reference: reference
          ? {
              id: reference.id,
              name: reference.name,
              avatar: reference.avatar,
              role: reference.role
                ? {
                    id: reference.role._id,
                    name: reference.role.name,
                  }
                : null,
              nationalRole: reference.nationalRole
                ? {
                    id: reference.nationalRole._id,
                    name: reference.nationalRole.name,
                  }
                : null,
            }
          : null,
        referenceContactNumber,

        gender,
        dateOfBirth,
        bloodGroup,
        presentAddress,
        permanentAddress,
        maritalStatus,
        anniversaryDate,
        spouseName,

        occupation: occupation
          ? {
              id: occupation._id,
              name: occupation.name,
            }
          : null,
        companyName,
        designation,

        higherEducation,
        institutionName,
        yearOfGraduation,

        socialLinks,
        nidNumber,
        interestedArea: interestedArea
          ? interestedArea.map((item) => ({
              id: item._id,
              name: item.name,
            }))
          : null,

        totalPoint,
        completionPercentage,
        targetPoint,
        redeemedPoints: user.gotPoints,
        badge: badge || null,
      };

      response(
        {
          success: true,
          message: "Data loaded Successful",
          data: profileRes,
          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      console.log(error);
      handlers(
        {
          errorLog: {
            location: req.originalUrl.split("/").join("::"),
            details: `Error: ${error}`,
          },
          message: error.message,
          success: false,
          error,
        },
        req,
        res
      );
    }
  },
  updateProfileHandler: async (req, res) => {
    try {
      const { setUserId } = req.nativeRequest;
      req.body = { ...req.body };
      const {
        avatar,
        organization_id,
        name,
        referenceName,
        referenceContactNumber,
        gender,
        dateOfBirth,
        bloodGroup,
        presentAddress,
        permanentAddress,
        maritalStatus,
        anniversaryDate,
        spouseName,
        occupation,
        companyName,
        designation,
        socialLinks,
        higherEducation,
        institutionName,
        yearOfGraduation,
        nidNumber,
        interestedArea,
        phone,
        reference,
      } = req.body;
      let updateUser = {
        organization: organization_id ? organization_id : undefined,
        name,
        avatar,
        bloodGroup,
      };
      if (req.file) {
        updateUser.avatar = getFileUrl(req.file);
      }

      if (organization_id) {
        if (!validationHelper.isValidMongoDBObjectId(organization_id)) {
          throw new ValidationError("Invalid id");
        }
      }
      const user = await userDB.update({ _id: setUserId }, updateUser);

      let updateProfile = {
        organization: organization_id ? organization_id : undefined,
        role: user.role,
        name,
        avatar: user.avatar,
        email: user.email,
        phone: phone,

        referenceName,
        reference,
        referenceContactNumber,

        gender,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        bloodGroup,
        presentAddress,
        permanentAddress,
        maritalStatus,
        anniversaryDate: anniversaryDate ? new Date(anniversaryDate) : null,
        spouseName,

        occupation,
        companyName,
        designation,

        higherEducation,
        institutionName,
        yearOfGraduation,

        socialLinks,
        nidNumber,
        interestedArea,
      };

      const profile = await profileDB.update({ _id: setUserId }, updateProfile);

      const profileKeys = [
        "organization",
        "role",
        "name",
        "avatar",
        "email",
        "phone",
        "reference",
        "gender",
        "dateOfBirth",
        "bloodGroup",
        "presentAddress",

        "maritalStatus",

        "occupation",
        "companyName",
        "designation",
        "higherEducation",
        "institutionName",
        "yearOfGraduation",
        "socialLinks",
        
        "interestedArea",
      ];
      const totalProfileFieldsCount = profileKeys.length;
      let filledProfileFieldCount = 0;
      for (let key of profileKeys) {
        // console.log(key, " :", typeof profile[key]);
        // console.log(profile[key]);

        if (Array.isArray(profile[key])) {
          if (profile[key]?.length > 0) {
            filledProfileFieldCount++;
          } else {
            console.log(key);
          }
        } else if (profile[key]) {
          filledProfileFieldCount++;
        } else {
          console.log(key);
        }
      }
      let completionPercentage =
        (filledProfileFieldCount / totalProfileFieldsCount) * 100;

      const result = await profileDB.update(
        { _id: setUserId },
        {
          completionPercentage: completionPercentage,
        }
      );
      // console.log(totalProfileFieldsCount, filledProfileFieldCount);
      if (completionPercentage == 100 && !user.gotPoints.profileCompleted) {
        const pointDetails = await pointDB.find({});
        if (pointDetails) {
          const pointResult = await getPointDB.create({
            point: pointDetails?.profileCompleted
              ? pointDetails.profileCompleted
              : 0,
            type: "profileCompleted",
            description: `${user.name} has completed his profile and earned ${pointDetails?.profileCompleted} points!`,
            createdBy: setUserId,
          });
          console.log(pointResult);

          await userDB.update(
            { _id: setUserId },
            {
              "gotPoints.profileCompleted": true,
            }
          );

          await notification(
            {
              title: "Profile Completed!",
              body: `Congratulation! You've earned ${pointDetails?.profileCompleted} points for Completing your profile`,
              payload: {
                type: "pointEarned",
                data: {
                  id: result._id,
                  image: result.avatar,
                  title: user.name,
                  description: null,
                },
              },
              userId: setUserId,
            },
            {
              userId: setUserId,
              fcmTokens: user.fcmTokens,
            }
          );
        }
      }

    const log=  await profileLogDB.create({
        ...req.body,
        headers: {...req.headers,authorization:"****"},
        user: setUserId,
        createdBy: setUserId,
      });
     

      response(
        {
          success: true,
          message: "You have successfully updated your profile",
          data: result,
          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      console.log(error);
      try {
        if (req.file) {
          let fileUrl = req.file.path.split("\\").join("/");
          let imagePath = req.rootDir + "/" + fileUrl;
          console.log(imagePath);
          fs.unlinkSync(imagePath);
        }
      } catch (error) {
        console.log(error);
      } finally {
        handlers(
          {
            errorLog: {
              location: req.originalUrl.split("/").join("::"),
              details: `Error: ${error}`,
            },
            message: error.message,
            success: false,
            error,
          },
          req,
          res
        );
      }
    }
  },

  messageSendPointHandler: async (req, res) => {
    try {
      const { setUserId, setUser } = req.nativeRequest;
      const { gotPoints } = setUser;
      const pointDetails = await pointDB.find({});
      if (!pointDetails) {
        throw new ValidationError("Point not found");
      }
      let type = "sendFirstText";
      let point = pointDetails.sendFirstText;
      if (gotPoints.sendFirstText) {
        point = pointDetails.sendText;
        type = "sendText";
      }

      if (!point) {
        throw new ValidationError("Point not Found");
      }

      const pointResult = await getPointDB.create({
        point: point,
        type: type,
        description: `${setUser.name} has sent to the message and earned ${point} points!`,
        createdBy: setUserId,
      });

      if (!gotPoints.sendFirstText) {
        await userDB.update(
          { _id: setUserId },
          {
            "gotPoints.sendFirstText": true,
          }
        );
      }

      await notification(
        {
          title: `Earned ${point} points!`,
          body: `Congratulation! You"ve earned ${point} points for sending your first message`,
          payload: {
            type: "pointEarned",
            data: {
              id: setUser._id,
              image: setUser.avatar,
              title: setUser.name,
              description: null,
            },
          },
          userId: setUserId,
        },
        {
          userId: setUserId,
          fcmTokens: setUser.fcmTokens,
        },
        false
      );

      response(
        {
          success: true,
          message: "You have successfully updated your profile",
          data: "ok",
          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      console.log(error);

      handlers(
        {
          errorLog: {
            location: req.originalUrl.split("/").join("::"),
            details: `Error: ${error}`,
          },
          message: error.message,
          success: false,
          error,
        },
        req,
        res
      );
    }
  },
  getFavoritesHandler: async (req, res) => {
    let query = {
      status: true,
      existence: true,
    };
    // Initialize start index variable for pagination
    let startIndex = null;

    // Destructure the necessary fields from request query parameters
    let { status, page, limit, search, sort, organization } = req.query;
    const { setUser, permissions } = req.nativeRequest;
    try {
      const profile = await profileDB.find(
        { _id: setUser._id },
        {
          favoriteEvent: 1,
          favoriteMeetups: 1,
          favoriteNews: 1,
        }
      );
      query._id = profile.favoriteEvent;
      let meetupsQuery = {
        _id: profile.favoriteMeetups,
        status: true,
        existence: true,
      };
      let newsQuery = {
        _id: profile.favoriteNews,
        status: true,
        existence: true,
      };

      // if (permissions.read_all_event) {
      //   if (organization) {
      //     query.organization = organization;
      //   }
      // } else {
      //   if (!setUser.organization)
      //     throw new NotFoundError("organization not found");
      //   query.organization = setUser.organization._id;
      // }

      // If limit is provided , parse it to an integer; otherwise set to null
      if (limit) {
        limit = parseInt(limit);
      } else limit = null;

      // If page is provided, parse it to an integer, adjust for zero-based index and calculate the start index
      if (page) {
        page = parseInt(page);
        page = page - 1;
        startIndex = page * limit;
      }

      // If status is provided , add it to the query object
      if (status) {
        query.status = status;
        meetupsQuery.status = status;
        newsQuery.status = status;
      }

      // If search is provided, modify to include a search condition for name adn description fields
      if (search) {
        query = {
          ...query,
          $or: [
            { name: { $regex: search, $options: "i" } },
            { venue: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
          ],
        };
        meetupsQuery = {
          ...meetupsQuery,
          $or: [
            { name: { $regex: search, $options: "i" } },
            { venue: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
          ],
        };
        newsQuery = {
          ...newsQuery,
          $or: [
            { title: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
          ],
        };
      }

      const totalCount = await eventDB.totalCount(query);
      const result = await eventDB.finds(query, {}, startIndex, limit, {
        createdAt: -1,
      });
      const events = eventFormatter.list(result);

      const totalCountMeetups = await meetupDB.totalCount(meetupsQuery);
      const meetupsResult = await meetupDB.finds(
        meetupsQuery,
        {},
        startIndex,
        limit
      );
      const meetups = meetupsFormatter.list(meetupsResult);

      const newsResult = await newsDB.finds(newsQuery);
      const news = newsFormatter.list(newsResult);

      response(
        {
          success: true,
          message: "Data loaded successfully",
          data: { events, meetups, news },
          meta: {
            // count: result.length,
            // totalCount,
            // page: page + 1,
            // limit: limit,
          },
          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      console.log(error);
      handlers(
        {
          errorLog: {
            location: req.originalUrl.split("/").join("::"),
            details: `Error: ${error}`,
          },
          message: error.message,
          success: false,
          error,
        },
        req,
        res
      );
    }
  },
  updateLocationHandler: async (req, res) => {
    const { setUser, permissions } = req.nativeRequest;
    try {
      const { latitude, longitude } = req.body;
      if (!latitude || !longitude) {
        throw new NotFoundError("latitude and longitude are required");
      }

      let result = await userDB.update(
        { _id: setUser },
        {
          location: {
            type: "Point",
            coordinates: [longitude, latitude],
          },
        }
      );
      console.log(result.location);
      response(
        {
          success: true,
          message: "Data loaded successfully",
          data: {},
          meta: {
            // count: result.length,
            // totalCount,
            // page: page + 1,
            // limit: limit,
          },
          status: 200,
        },
        req,
        res
      );
    } catch (error) {
      console.log(error);
      handlers(
        {
          errorLog: {
            location: req.originalUrl.split("/").join("::"),
            details: `Error: ${error}`,
          },
          message: error.message,
          success: false,
          error,
        },
        req,
        res
      );
    }
  },
};

export default profileController;
