import {
  getUserProfileByEmailService,
  getUserProfileService,
  updateUserProfileService,
} from "../services/user.service.js";

/* --------------------
   Get My Profile
---------------------*/
export const getMyProfile = async (req, res, next) => {
  try {
    const user = await getUserProfileService(req.user.id);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/* --------------------
   Get user Profile by email
---------------------*/
export const getUserProfileByEmail = async (req, res, next) => {
  try {
    const user = await getUserProfileByEmailService(req.params.email);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/* --------------------
   Update My Profile
---------------------*/
export const updateMyProfile = async (req, res, next) => {
  try {
    const user = await updateUserProfileService(req.user.id, req.body);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
