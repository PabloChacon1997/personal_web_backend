import z from "zod";

export const subscribeSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().trim().toLowerCase().max(100)
});


export const listEmailsResponseSchema = z.object({
  data: z.array(subscribeSchema),
  meta: z.object({
    total: z.number(),
    page: z.number().default(1),
    limit: z.number().default(10),
    totalPages: z.number(),
  })
})


export type SubscribeDto = z.infer<typeof subscribeSchema>;