import { z } from "zod";

const signupSchema = z.object({
  username: z
    .string()
    .min(3, {
      message: `The Username Must be At Least 3 Character Long`,
    })
    .max(100, {
      message: `The Username must be Maximum 100 Character`,
    }),

  email: z.string().email({
    message: `Please Enter the Correct Format Email`,
  }),

  password: z.string().min(8, {
    message: `The Username Must be At Least 8 Character Long`,
  }),
});

const loginSchema = z.object({
  name: z.string().optional(),

  password: z.string().min(8, {
    message: `The Username Must be At Least 8 Character Long`,
  }),
});

export { signupSchema, loginSchema };

