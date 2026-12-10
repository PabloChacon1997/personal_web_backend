import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import z from "zod";

extendZodWithOpenApi(z);


export const technologiesSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  icon: z.string().optional(),
});


