import { v4 as uuidv4 } from "uuid";
import { readUsers, writeUsers } from "../utils/fileHandler.js";

// Get all users
export const fetchUsersService = async (query) => {
  let users = await readUsers();

  const { search, sort, order } = query;

  // search
  if (search) {
    users = users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // sort
  if (sort && ["name", "email"].includes(sort)) {
    users.sort((a, b) => {
      const aValue = a[sort] ? String(a[sort]).toLowerCase() : "";
      const bValue = b[sort] ? String(b[sort]).toLowerCase() : "";

      if (order === "desc") {
        return bValue.localeCompare(aValue);
      }
      return aValue.localeCompare(bValue);
    });
  }

  return users;
};

// Get user by ID
export const fetchUserByIdService = async (id) => {
  const users = await readUsers();
  return users.find((u) => u.id === id);
};

// Create user
export const addUserService = async (data) => {
  const users = await readUsers();

  const newUser = {
    id: uuidv4(),
    ...data,
  };

  users.push(newUser);
  await writeUsers(users);

  return newUser;
};

// Update user
export const modifyUserService = async (id, data) => {
  const users = await readUsers();

  const index = users.findIndex((u) => u.id === id);

  if (index === -1) return null;

  users[index] = { ...users[index], ...data };

  await writeUsers(users);

  return users[index];
};

// Delete user
export const removeUserService = async (id) => {
  const users = await readUsers();

  const filtered = users.filter((u) => u.id !== id);

  if (users.length === filtered.length) return false;

  await writeUsers(filtered);

  return true;
};
