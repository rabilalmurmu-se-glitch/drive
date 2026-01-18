import { z } from "zod";

/* --------------------
   Signup DTO
---------------------*/
export const signupDTO = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  gender: z.enum(["male", "female", "other"]),
  dob: z.coerce.date(),
  email: z.email("Invalid email"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

/* --------------------
   Login DTO
---------------------*/
export const loginDTO = z.object({
  username: z.string().min(3, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

/* --------------------
   Update Profile DTO
---------------------*/
export const updateProfileDTO = z
  .object({
    firstName: z.string().min(2).optional(),
    lastName: z.string().min(2).optional(),
    gender: z.enum(["male", "female", "other"]).optional(),
    dob: z.coerce.date().optional(),
    username: z.string().min(3).optional(),
  })
  .strict();
