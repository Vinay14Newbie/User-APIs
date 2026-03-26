import fs from "fs/promises";

const FILE_PATH = "./data/users.json";

export const readUsers = async () => {
  const data = await fs.readFile(FILE_PATH, "utf-8");
  return JSON.parse(data);
};

export const writeUsers = async (users) => {
  await fs.writeFile(FILE_PATH, JSON.stringify(users, null, 2));
};
