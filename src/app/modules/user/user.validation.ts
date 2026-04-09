import z from "zod";

const createCandidateValidationSchema = z.object({
  password: z.string(),
  candidate: z.object({
    name: z.string().nonempty("Name is required"),
    email: z.string().nonempty("Invalid email address"),
    address: z.string().optional(),
  }),
});
const createEmployeeValidationSchema = z.object({
  password: z.string(),
  employee: z.object({
    name: z.string().nonempty("Name is required"),
    email: z.string().nonempty("Invalid email address"),
    address: z.string().optional(),
    contactNumber: z.string().nonempty("Contact number is required"),
    designation: z.string().nonempty("Designation is required"),
  }),
});

const createAdminValidationSchema = z.object({
  password: z.string(),
  admin: z.object({ 
    name: z.string().nonempty("Name is required"),
    email: z.string().nonempty("Invalid email address"),
    contactNumber: z.string().nonempty("Contact number is required"),
  }),
});


export const UserValidation = {
  createCandidateValidationSchema,
  createEmployeeValidationSchema,
  createAdminValidationSchema
};
