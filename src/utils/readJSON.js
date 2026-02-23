import fs from "fs";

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
        const stream = await fs.createReadStream(filePath || "./test.json", {
            encoding: "utf-8",
            highWaterMark: 1024
        });

        stream.on('data', (chunk) => {
            console.log("chunk", chunk);
        })

        stream.on('error', (err) => {
            console.log("Error reading file:", err);
        })

        stream.on('end', () => {
            console.log("Finished reading file");
            return "Finished reading file";
        })


    } catch (error) {
        console.log("Error reading file:", error);
    }
}

