import User from "../models/User.model.js";
import ApiError from "../utils/ApiError.js";

/* --------------------
   Get User Profile
---------------------*/
export const getUserProfileService = async (userId) => {
  const user = await User.findById(userId).select("-password -__v");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

/* --------------------
   Search User by email / username
---------------------*/
export const searchUserProfilesService = async (query) => {
  if (!query?.trim()) return [];

  const users = await User.find({
    $or: [
      { email: { $regex: query, $options: "i" } },
      { username: { $regex: query, $options: "i" } },
    ],
  })
    .select("-password -__v")
    .limit(10);

  return users;
};

/* --------------------
   Update User Profile
---------------------*/
export const updateUserProfileService = async (userId, updateData) => {
  // Prevent password updates from this route
  if ("password" in updateData) {
    delete updateData.password;
  }

  const user = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
    select: "-password -__v",
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};
