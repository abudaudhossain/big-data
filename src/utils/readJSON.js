import fs from "fs";
import readline from "readline";
import { userDB } from "../v1/app/modules/users/services/userDB.js";

export default async function readJSON(filePath = "") {
    try {
        console.log("filePath", filePath);
        const data = await fs.readFileSync(filePath || "./data/test.json", "utf-8", (err, data) => {
            if (err) {
                console.error("Error reading file:", err);
                return;
            }
        });
        return JSON.parse(data);
    } catch (error) {
        console.log("Error reading file:", error);
    }

}

export async function readJSONStream(filePath = "") {
    try {

        console.log("filePath", filePath);
        const stream = fs.createReadStream(filePath || "./data/test.json", {
            encoding: "utf-8",
        });

        const rl = readline.createInterface(stream);

        for await (const line of rl){
            if(!line.trim() || line.trim() === "[" || line.trim() === "]") {
                console.log("skipping line", line);
                continue;
            }; // skip array brackets

            const user = JSON.parse(line.replace(/,$/, "")); // remove trailing comma
           const result =await userDB.create(user);
           console.log("Created user:", result);
        }

        console.log("Finished reading file");


    } catch (error) {
        console.log("Error reading file:", error);
    }
}

