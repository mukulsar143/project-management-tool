import * as yup from "yup";

export const taskSchema = yup.object({
  title: yup.string().trim().required("Task title is required."),
  description: yup.string().optional(),
  status: yup.mixed<"todo" | "in-progress" | "done">().oneOf(["todo", "in-progress", "done"]).required(),
  due_date: yup.string().nullable().optional()
});
