import "dotenv/config";
import mongoose from "mongoose";
import { roleDB } from "../../src/v1/app/modules/auth/services/roleDB.js";
import { superAdminPermissions } from "./permissions.js";
import mongoDB from "../../src/config/mongoDB.js";

async function main() {
  try {
    await mongoDB();
    console.log("super admin permissions: ", superAdminPermissions)
    let role = await roleDB.find({ name: "super_admin" });

    if (!role) {
      console.log("ℹ️ Admin role not found. Creating...");
      role = await roleDB.create({
        ...superAdminPermissions,
        name: "super_admin",
        description: "Super admin",
      });
      console.log("✅ Admin role created.");
    } else {
      console.log("✅ Admin role found. Updating permissions...");
      role.modules_permissions = superAdminPermissions.modules_permissions;
      role.permissions = superAdminPermissions.permissions;
      await role.save();
      console.log("✅ Admin role updated.");
    }
  } catch (error) {
    console.error("❌ Error handling Super Admin permissions:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB disconnected");
  }
}

main();
