/**
 * Generate 10 million users JSON file
 * File Size ≈ 1.5GB+
 */

import fs from "fs";

const TOTAL_USERS = 10_000_000; // 10 million users
const CHUNK_SIZE = 50_000; // write 50k users at a time

const stream = fs.createWriteStream("users_1.json");

stream.write("[\n");

let id = 1;

function generateUser(id) {
  return {
    id,
    name: `User_${id}`,
    email: `user${id}@test.com`,
    phone: `+123456789${id}`,
    password: `password${id}`,
    avatar: `https://example.com/avatar${id}.png`,
    age: Math.floor(Math.random() * 90) + 1,
    createdAt: new Date().toISOString()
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
async function generate() {

  while (id <= TOTAL_USERS) {

    let batch = [];

    for (let i = 0; i < CHUNK_SIZE && id <= TOTAL_USERS; i++) {
      batch.push(JSON.stringify(generateUser(id)));
      id++;
    }

    let text = batch.join(",\n");

    if (id <= TOTAL_USERS) {
      text += ",\n";
    }

    await writeChunk(text);

    console.log("Generated", id - 1);
  }

  await writeChunk("\n]");
  stream.end();
}

generate();
