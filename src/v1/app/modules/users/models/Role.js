import mongoose from "mongoose";

// Define the schema fields
const field = {
  name: {
    type: String,
    required: true,
    unique: true,
  },
  isAdminRole: {
    type: Boolean,
    default: false,
  },
  modules_permissions: {
    organizations: {
      type: Boolean,
      default: false,
    },
    users: {
      type: Boolean,
      default: false,
    },
    roles: {
      type: Boolean,
      default: false,
    },
    events: {
      type: Boolean,
      default: false,
    },
    meetups: {
      type: Boolean,
      default: false,
    },
    news: {
      type: Boolean,
      default: false,
    },
    benefits: {
      type: Boolean,
      default: false,
    },
    efficiency: {
      type: Boolean,
      default: false,
    },
    callToActions: {
      type: Boolean,
      default: false,
    },
    nationalBoards: {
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
    remove_member_from_organization: {
      type: Boolean,
      default: false,
    },
    update_role_permissions: {
      type: Boolean,
      default: false,
    },
    update_user_role: {
      type: Boolean,
      default: false,
    },
    update_own_national_role: {
      type: Boolean,
      default: false,
    },

    update_national_board: {
      type: Boolean,
      default: false,
    },

    organization_member_approval: {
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
    update_national_role: {
      type: Boolean,
      default: false,
    },

    create_organization: {
      type: Boolean,
      default: false,
    },
    update_organization: {
      type: Boolean,
      default: false,
    },
    delete_organization: {
      type: Boolean,
      default: false,
    },
    read_organization: {
      type: Boolean,
      default: false,
    },

    user_approval: {
      type: Boolean,
      default: false,
    },
    user_disapproved: {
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
    create_any_organization_event: {
      type: Boolean,
      default: false,
    },

    create_board: {
      type: Boolean,
      default: false,
    },
    update_board: {
      type: Boolean,
      default: false,
    },
    delete_board: {
      type: Boolean,
      default: false,
    },
    read_board: {
      type: Boolean,
      default: false,
    },
    read_all_board: {
      type: Boolean,
      default: false,
    },
    create_any_organization_board: {
      type: Boolean,
      default: false,
    },

    payment_configuration: {
      type: Boolean,
      default: false,
    },

    create_news: {
      type: Boolean,
      default: false,
    },
    create_any_organization_news: {
      type: Boolean,
      default: false,
    },
    update_news: {
      type: Boolean,
      default: false,
    },
    delete_news: {
      type: Boolean,
      default: false,
    },
    read_news: {
      type: Boolean,
      default: false,
    },
    delete_efficiency_request: {
      type: Boolean,
      default: false,
    },
    accept_efficiency_request: {
      type: Boolean,
      default: false,
    },
    approved_efficiency_request: {
      type: Boolean,
      default: false,
    },
    update_efficiency_request: {
      type: Boolean,
      default: false,
    },
    read_efficiency_request: {
      type: Boolean,
      default: false,
    },
    create_efficiency_request: {
      type: Boolean,
      default: false,
    },

    delete_efficiency_rule: {
      type: Boolean,
      default: false,
    },

    update_efficiency_rule: {
      type: Boolean,
      default: false,
    },
    read_efficiency_rule: {
      type: Boolean,
      default: false,
    },
    create_efficiency_rule: {
      type: Boolean,
      default: false,
    },

    create_any_organization_speaker: {
      type: Boolean,
      default: false,
    },
    create_speaker: {
      type: Boolean,
      default: false,
    },
    read_speaker: {
      type: Boolean,
      default: false,
    },
    read_all_speaker: {
      type: Boolean,
      default: false,
    },
    update_speaker: {
      type: Boolean,
      default: false,
    },
    delete_speaker: {
      type: Boolean,
      default: false,
    },

    create_type: {
      type: Boolean,
      default: false,
    },
    read_type: {
      type: Boolean,
      default: false,
    },
    update_type: {
      type: Boolean,
      default: false,
    },
    delete_type: {
      type: Boolean,
      default: false,
    },

    ticket_redeemed: {
      type: Boolean,
      default: false,
    },

    create_news_category: {
      type: Boolean,
      default: false,
    },
    read_news_category: {
      type: Boolean,
      default: false,
    },
    update_news_category: {
      type: Boolean,
      default: false,
    },
    delete_news_category: {
      type: Boolean,
      default: false,
    },

    create_meetups: {
      type: Boolean,
      default: false,
    },
    update_meetups: {
      type: Boolean,
      default: false,
    },
    delete_meetups: {
      type: Boolean,
      default: false,
    },
    read_meetups: {
      type: Boolean,
      default: false,
    },

    create_project: {
      type: Boolean,
      default: false,
    },
    update_project: {
      type: Boolean,
      default: false,
    },
    delete_project: {
      type: Boolean,
      default: false,
    },
    read_project: {
      type: Boolean,
      default: false,
    },
    read_all_project: {
      type: Boolean,
      default: false,
    },
    create_any_organization_project: {
      type: Boolean,
      default: false,
    },

    create_brand: {
      type: Boolean,
      default: false,
    },
    update_brand: {
      type: Boolean,
      default: false,
    },
    delete_brand: {
      type: Boolean,
      default: false,
    },
    read_brand: {
      type: Boolean,
      default: false,
    },

    create_partner: {
      type: Boolean,
      default: false,
    },
    update_partner: {
      type: Boolean,
      default: false,
    },
    delete_partner: {
      type: Boolean,
      default: false,
    },
    read_partner: {
      type: Boolean,
      default: false,
    },

    create_benefits_category: {
      type: Boolean,
      default: false,
    },
    update_benefits_category: {
      type: Boolean,
      default: false,
    },
    delete_benefits_category: {
      type: Boolean,
      default: false,
    },
    read_benefits_category: {
      type: Boolean,
      default: false,
    },

    create_offer: {
      type: Boolean,
      default: false,
    },
    update_offer: {
      type: Boolean,
      default: false,
    },
    delete_offer: {
      type: Boolean,
      default: false,
    },
    read_offer: {
      type: Boolean,
      default: false,
    },

    create_occupation: {
      type: Boolean,
      default: false,
    },
    update_occupation: {
      type: Boolean,
      default: false,
    },
    delete_occupation: {
      type: Boolean,
      default: false,
    },
    read_occupation: {
      type: Boolean,
      default: false,
    },

    create_point: {
      type: Boolean,
      default: false,
    },
    update_point: {
      type: Boolean,
      default: false,
    },
    delete_point: {
      type: Boolean,
      default: false,
    },
    read_point: {
      type: Boolean,
      default: true,
    },

    create_efficiency: {
      type: Boolean,
      default: false,
    },
    update_efficiency: {
      type: Boolean,
      default: false,
    },
    delete_efficiency: {
      type: Boolean,
      default: false,
    },
    read_efficiency: {
      type: Boolean,
      default: false,
    },

    create_badge: {
      type: Boolean,
      default: false,
    },
    update_badge: {
      type: Boolean,
      default: false,
    },
    delete_badge: {
      type: Boolean,
      default: false,
    },
    read_badge: {
      type: Boolean,
      default: false,
    },

    create_callToAction: {
      type: Boolean,
      default: false,
    },
    update_callToAction: {
      type: Boolean,
      default: false,
    },
    delete_callToAction: {
      type: Boolean,
      default: false,
    },
    read_callToAction: {
      type: Boolean,
      default: false,
    },
    create_interestedArea: {
      type: Boolean,
      default: false,
    },
    update_interestedArea: {
      type: Boolean,
      default: false,
    },
    delete_interestedArea: {
      type: Boolean,
      default: false,
    },
    read_interestedArea: {
      type: Boolean,
      default: false,
    },
    create_callToAction_category: {
      type: Boolean,
      default: false,
    },
    update_callToAction_category: {
      type: Boolean,
      default: false,
    },
    delete_callToAction_category: {
      type: Boolean,
      default: false,
    },
    read_callToAction_category: {
      type: Boolean,
      default: false,
    },

    read_all_contact_request: {
      type: Boolean,
      default: false,
    },

    delete_project_request: {
      type: Boolean,
      default: false,
    },
    read_all_project_request: {
      type: Boolean,
      default: false,
    },
    update_project_request: {
      type: Boolean,
      default: false,
    },
    accept_project_request: {
      type: Boolean,
      default: false,
    },
    create_project_request: {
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
