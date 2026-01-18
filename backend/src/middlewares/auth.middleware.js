import User from "../models/User.model.js";
import ApiError from "../utils/ApiError.js";
import { verifyToken } from "../utils/jwt.js";

/* --------------------
   Protect Routes Middleware
---------------------*/
export const protect = async (req, res, next) => {
  try {
    let token;

    // 1️⃣ Get token from Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      throw new ApiError(401, "Not authorized, token missing");
    }

    // 2️⃣ Verify token
    const decoded = verifyToken(token);

    // 3️⃣ Check if user still exists
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      throw new ApiError(401, "User no longer exists");
    }

    // 4️⃣ Attach user to request
    req.user = {
      id: user.id,
      email: user.email,
      username: user.username,
    };

    next();
  } catch (error) {
    // Handle JWT specific errors
    if (error.name === "JsonWebTokenError") {
      return next(new ApiError(401, "Invalid token"));
    }

    if (error.name === "TokenExpiredError") {
      return next(new ApiError(401, "Token expired"));
    }

    next(error);
  }
};
