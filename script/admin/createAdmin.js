import "dotenv/config";
import readline from "readline";
import bcrypt from "bcrypt";
import { roleDB } from "../../src/v1/app/modules/auth/services/roleDB.js";
import { superAdminPermissions } from "./permissions.js";
import { userDB } from "../../src/v1/app/modules/users/services/userDB.js";
import mongoDB from "../../src/config/mongoDB.js";



const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
async function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function main() {
  try {
    await mongoDB()
    let role = await roleDB.find({ name: "super_admin" });

    if (!role) {
      console.log("ℹ️  Admin role not found. Creating...");
      role = await roleDB.create({
        superAdminPermissions,
        description: "Super admin",
        name: "super_admin"
      });
      console.log("✅  Admin role created.");
    } else {
      console.log("✅  Admin role found.");
    }

    const existingAdmin = await userDB.find({ role: role._id });

    if (existingAdmin) {
      console.error("Error:  Admin already exists in the system.");
      process.exit(1);
    }

    const email = await askQuestion("Enter  Admin email: ");
    const password = await askQuestion("Enter  Admin password: ");
    const name = await askQuestion("Enter  Admin name: ");


    const existingUser = await userDB.find({ email });
    if (existingUser) {
      console.error("Error: User with this email already exists.");
      process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await userDB.create({
      email,
      password: hashedPassword,
      name,
      roleId: role.id,
      isConfirmed: true,
      isActivated: true,
      role: role._id
    })

    console.log(" Admin created successfully!");
  } catch (error) {
    console.error("Error creating  Admin:", error);
  } finally {
    console.log("close....")
    rl.close();
    process.exit(1)
  }
}

main();
