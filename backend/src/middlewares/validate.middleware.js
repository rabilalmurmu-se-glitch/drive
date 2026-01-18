import ApiError from "../utils/ApiError.js";

/* --------------------
   Zod Validation Middleware
---------------------*/
export const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    console.log(JSON.parse(error));
    const errArr = JSON.parse(error);
    next(
      new ApiError(
        400,
        "Validation failed",
        errArr?.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }))
      )
    );
  }
};
