import ValidationError from "../../../../../exceptions/ValidationError.js";
import Model from "../models/Role.js";

export const roleDB = {
  // Create a new document
  create: async (data) => {
    try {
      const result = await Model.create(data);
      return result;
    } catch (error) {
      if (error.code === 11000 && error.keyPattern && error.keyPattern.name) {
        const role = await Model.findOne({ name: data.name, existence: true });

        if (!role) {
          console.log(data);
          let result = await Model.findOneAndUpdate(
            {
              name: data.name,
            },
            { ...data, existence: true, createdAt: new Date() },
            {
              new: true,
            }
          );

          return result;
        }
        // Custom error message for duplicate role name
        throw new ValidationError(
          `Role with the name '${error.keyValue.name}' already exists. Please use a different name.`
        );
      } else {
        throw new ValidationError(error.message);
      }
    }
  },
  // Find a single document by query
  find: async (query, filter = {}) => {
    const result = await Model.findOne(query, filter);
    return result;
  },
  // Find multiple documents by query
  finds: async (
    query,
    filter = {},
    startIndex = null,
    limit = null,
    sort = {}
  ) => {
    const result = await Model.find(query, filter)
      .skip(startIndex)
      .limit(limit)
      .sort(sort);
    return result;
  },
  // Count the total number of documents matching the query
  totalCount: async (query) => {
    const result = await Model.countDocuments(query);
    return result;
  },
  // Update a single document by query
  update: async (query, updateData) => {
    try {
      console.log("query: ", query, updateData);
      const result = await Model.findOneAndUpdate(query, updateData, {
        new: true,
      });
      return result;
    } catch (error) {
      if (error.code === 11000 && error.keyPattern && error.keyPattern.name) {
        // Custom error message for duplicate role name
        throw new ValidationError(
          `Role with the name '${error.keyValue.name}' already exists. Please use a different name.`
        );
      } else {
        throw new ValidationError(error.message);
      }
    }
  },
  // Get detailed information of a single document
  details: async (query) => {
    const result = await Model.findOne(query);
    return result;
  },
  // Delete a single document by query
  deleteOne: async (query) => {
    const result = await Model.deleteOne(query);
    return result;
  },
  // Delete multiple documents by query
  deleteMany: async (query) => {
    const result = await Model.deleteMany(query);
    console.log("Deleted items:", result);
    return result;
  },
};
