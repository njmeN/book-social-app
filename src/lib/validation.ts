import { z } from "zod";

const requiredString = z.string().trim().min(1, "Requied");

export const signUpSchema = z.object({
    email: requiredString.email("Invalid email address"),
    username: requiredString.regex(
        /^[a-zA-Z0-9_-]+$/,
        "Only letters, numbers, - and _ allowed",
    ),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .regex(/[A-Z]/, "Password Must contain at least one uppercase letter")
        .regex(/[a-z]/, "Password Must contain at least one lowercase letter")
        .regex(/\d/, "Password Must contain at least one number")
        .regex(/[^a-zA-Z0-9]/, "Password Must contain at least one special character"),
});

export type SignUpValues = z.infer<typeof signUpSchema>;

export const loginSchema = z.object({
    username: requiredString,
    password:requiredString,
})

export type LoginValues = z.infer<typeof loginSchema>

export const createPostSchema = z.object({
    content: requiredString,
});