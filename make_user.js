/**
 * Generate 10 million users JSON file
 * File Size ≈ 1.5GB+
 */

import fs from "fs";
import bcrypt, { compareSync } from "bcrypt";
import { userDB } from "./src/v1/app/modules/users/services/userDB.js";

const TOTAL_USERS = 10_000_000; // 10 million users
const CHUNK_SIZE = 500; // write 50k users at a time

// const stream = fs.createWriteStream("./data/users.json");

// stream.write("[\n");

let id = 472680;

function getRandomDate() {
  const start = new Date("2024-01-01T00:00:00Z").getTime();
  const end = new Date("2026-12-31T23:59:59Z").getTime();

  const randomTimestamp = start + Math.random() * (end - start);

  return new Date(randomTimestamp).toISOString();
}

function getHash(str) {
  try {
    // console.log("Hashing password for", str);
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(str, salt);
    return hash;
  } catch (error) {
    console.error("Error hashing password:", error);
    return null;
  }
}

function generateUser(id) {
  return {
    id,
    name: `User_${id}`,
    email: `user${id}@test.com`,
    phone: `+123456789${id}`,
    password: `password${id}`,
    avatar: `https://example.com/avatar${id}.png`,
    age: Math.floor(Math.random() * 90) + 1,
    createdAt: getRandomDate()
  };
}

async function writeChunk(data) {
  return new Promise(resolve => {
    if (!stream.write(data)) {
      stream.once("drain", resolve); // wait
    } else {
      resolve();
    }
  });
}
export async function generate() {
  try {
    console.log("Starting user generation...");
  
    while (id <= TOTAL_USERS) {

      let batch = [];

      for (let i = 0; i < CHUNK_SIZE && id <= TOTAL_USERS; i++) {
        let user = generateUser(id);
        let result = await userDB.create(user);
        console.log("Generated user", result._id);
        id++;
      }

      let text = batch.join(",\n");

      if (id <= TOTAL_USERS) {
        text += ",\n";
      }

      // await writeChunk(text);

      console.log("Generated", id - 1);
    }

   
    return { success: true, message: "User generation completed successfully", totalUsers: id - 1 };
  } catch (error) {
    console.error("Error generating users:", error);
  }
}


