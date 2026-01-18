import { signupService, loginService } from "../services/auth.service.js";

/* --------------------
   Signup Controller
---------------------*/
export const signup = async (req, res, next) => {
  try {
    const result = await signupService(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* --------------------
   Login Controller
---------------------*/
export const login = async (req, res, next) => {
  try {
    const result = await loginService(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
