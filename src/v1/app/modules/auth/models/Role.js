import mongoose from "mongoose";

// Define the schema fields
const field = {
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    default: null
  },
  isAdminRole: {
    type: Boolean,
    default: false,
  },
  modules_permissions: {
    users: {
      type: Boolean,
      default: false,
    },
    roles: {
      type: Boolean,
      default: false,
    },
    contents: {
      type: Boolean,
      default: false,
    },
    posts: {
      type: Boolean,
      default: false,
    },

  },
  permissions: {
    update_user_permissions: {
      type: Boolean,
      default: false,
    },
    update_user: {
      type: Boolean,
      default: false,
    },

    update_role_permissions: {
      type: Boolean,
      default: false,
    },
    create_role: {
      type: Boolean,
      default: false,
    },
    update_role: {
      type: Boolean,
      default: false,
    },
    read_role: {
      type: Boolean,
      default: false,
    },
    delete_role: {
      type: Boolean,
      default: false,
    },
    update_own_role: {
      type: Boolean,
      default: false,
    },


    user_approval: {
      type: Boolean,
      default: false,
    },
    read_all_members: {
      type: Boolean,
      default: false,
    },

    create_event: {
      type: Boolean,
      default: false,
    },
    update_event: {
      type: Boolean,
      default: false,
    },
    delete_event: {
      type: Boolean,
      default: false,
    },
    read_event: {
      type: Boolean,
      default: false,
    },
    read_all_event: {
      type: Boolean,
      default: false,
    },

  },

  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  status: {
    type: Boolean,
    default: true, // Default value if not provided
  },
  existence: {
    type: Boolean,
    default: true, // Default value if not provided
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Reference to the User model
  },
};

// Create a new schema using the defined fields
const appRoleSchema = mongoose.Schema(field, { timestamps: true });

// Create a model using the schema
const Role = mongoose.model("Role", appRoleSchema);

// Export the model
export default Role;
