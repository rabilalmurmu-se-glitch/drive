import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import { generateToken } from "../utils/jwt.js";
import ApiError from "../utils/ApiError.js";

/* --------------------
   Signup Service
---------------------*/
export const signupService = async (data) => {
  const { firstName, lastName, gender, dob, email, username, password } = data;

  // Check existing user
  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    throw new ApiError(409, "Email or username already exists");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName,
    lastName,
    gender,
    dob,
    email,
    username,
    password: hashedPassword,
  });

  const token = generateToken({ id: user._id });

  return {
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      username: user.username,
    },
    token,
  };
};

/* --------------------
   Login Service
---------------------*/
export const loginService = async ({ username: identifier, password }) => {
  // identifier = email or username
  const user = await User.findOne({
    $or: [{ email: identifier }, { username: identifier }],
  }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid credentials");
  }

  const token = generateToken({ id: user._id });

  return {
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      username: user.username,
    },
    token,
  };
};
