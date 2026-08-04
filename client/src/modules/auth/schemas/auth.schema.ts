import { z } from "zod";

export const registerSchema = z.object({
    fullName : z.string().min(1, "Full name is required")
    .regex(/^[A-Za-z\s]+$/, {
        message: "Full name can only contain letters and spaces",
      }),
    email : z.email({
        message: "Enter a valid Email",
      }),
    password: z.string().min(6, "Password must be of 6 characters"),
    confirmPassword: z.string().min(1,"Confirm Password is required")
})
.refine((data)=> data.password === data.confirmPassword ,{
message:"Password do not match",
path: ["confirmPassword"]
})

export type RegisterFormValues = z.infer<typeof registerSchema>

export const loginSchema = z.object({
    email : z.email({
        message: "Enter a valid Email",
      }),
    password: z.string().min(1, "Password is required"),
})

export type LoginFormValues = z.infer<typeof loginSchema>
