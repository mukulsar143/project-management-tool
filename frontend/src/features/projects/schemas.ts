import * as yup from "yup";

export const projectSchema = yup.object({
  title: yup.string().trim().required("Project title is required."),
  description: yup.string().optional(),
  status: yup.mixed<"active" | "completed">().oneOf(["active", "completed"]).required()
});
