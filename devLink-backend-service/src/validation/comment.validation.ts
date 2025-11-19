import { z } from "zod";

const commentSchema = z.object({
  comment: z
    .string()
    .min(3, {
      message: `The Comment Must be At Least 3 Character Long`,
    })
    .max(500, {
      message: `The Comment is Too Long, It has Cross the Maximum Exceeded`,
    }),
});

export { commentSchema };
