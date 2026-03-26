import {
  fetchUsersService,
  fetchUserByIdService,
  addUserService,
  modifyUserService,
  removeUserService,
} from "../services/userService.js";

// GET /users
export const getUsersController = async (req, res) => {
  try {
    const users = await fetchUsersService(req.query);
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /users/:id
export const getUserByIdController = async (req, res) => {
  const user = await fetchUserByIdService(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

// POST /users
export const createUserController = async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name & Email required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  const user = await addUserService(req.body);

  res.status(201).json(user);
};

// PUT /users/:id
export const updateUserController = async (req, res) => {
  const { email } = req.body;

  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
  }

  const updatedUser = await modifyUserService(req.params.id, req.body);

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(updatedUser);
};

// DELETE /users/:id
export const deleteUserController = async (req, res) => {
  const success = await removeUserService(req.params.id);

  if (!success) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted" });
};
