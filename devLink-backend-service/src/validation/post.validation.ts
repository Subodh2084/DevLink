import { z } from "zod";

const tagsSchema = z.object({
  tagsName: z
    .string()
    .min(3, {
      message: `The Tags Name must be At Least 3 Character Long`,
    })
    .max(10, {
      message: "The Tags Name Must be Maximum 100 Character ",
    }),
});

const codeSchema = z.object({
  sample: z
    .string()
    .min(3, {
      message: `The Sample Name must be At Least 3 Character Long`,
    })
    .max(1000, {
      message: "The Sample Name Must be Maximum 100 Character ",
    }),

  language: z
    .string()
    .min(2, {
      message: `The Language Name must be At Least 2 Character Long`,
    })
    .max(20, {
      message: "The Language Name Must be Maximum 100 Character ",
    })
    .optional(),
});

const postSchema = z.object({
  name: z
    .string()
    .min(3, {
      message: `The Name must be At Least 3 Character Long`,
    })
    .max(100, {
      message: "The Name Must be Maximum 100 Character ",
    }),

  title: z
    .string()
    .min(3, {
      message: `The Title must be At Least 3 Character Long`,
    })
    .max(100, {
      message: "The Title Must be Maximum 100 Character ",
    }),

  body: z
    .string()
    .min(3, {
      message: `The Body must be At Least 3 Character Long`,
    })
    .max(500, {
      message: "The Body Must be Maximum 100 Character ",
    }),

  tags: z.array(tagsSchema),
  code: codeSchema,
});

export default postSchema;
