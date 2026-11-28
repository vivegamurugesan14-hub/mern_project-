
import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

const CustomerSchema = z.object({
  name: z.string()
    .trim()
    .min(3, "Name must contain at least 3 characters")
    .max(30, "Name cannot exceed 30 characters")
    .transform(clean),

  email: z.string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email address"),

  phone: z.string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

  address: z.string()
    .trim()
    .min(5, "Address must contain at least 5 characters")
    .max(100, "Address cannot exceed 100 characters")
    .transform(clean),

  city: z.string()
    .trim()
    .min(2, "City is required")
    .transform(clean),

  customerType: z.enum(["Individual", "Business"], {
    message: "Please select customer type",
  }),
});

export default CustomerSchema;
