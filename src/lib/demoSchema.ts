import { z } from "zod";

export const sizes = ["1-10", "11-50", "51-200", "201-1000", "1000+"] as const;
export const interests = ["Threat detection", "Vulnerability scanning", "Monitoring", "Incident response"] as const;

// Used by both the browser and the server, so the rules can't drift apart
export const demoSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.email("Enter a valid business email").max(120),
  company: z.string().trim().min(2, "Enter your company name").max(100),
  size: z.enum(sizes, "Choose a company size"),
  interest: z.enum(interests, "Choose an area of interest"),
  message: z.string().trim().max(1000, "Keep it under 1000 characters").optional(),
});

export type DemoRequest = z.infer<typeof demoSchema>;
