import { z } from "zod";

export const SYSTEM_OPTIONS = [
  { id: "ecommerce", label: "E-commerce Website" },
  { id: "blog", label: "Blog / Content Website" },
  { id: "pms", label: "Property Management System (PMS)" },
  { id: "corporate", label: "Corporate / Business Website" },
  { id: "mobile-app", label: "Mobile Application" },
  { id: "custom-software", label: "Custom Software / System" },
  { id: "landing-page", label: "Landing Page" },
  { id: "portfolio", label: "Portfolio Website" },
  { id: "booking", label: "Booking / Reservation System" },
  { id: "crm", label: "CRM / Client Portal" },
] as const;

export type SystemOptionId = (typeof SYSTEM_OPTIONS)[number]["id"];

export const quotationRequestSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  contactNumber: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v === "" ? undefined : v)),
  systems: z
    .array(z.string())
    .min(1, "Please select at least one system type."),
  tellUsMore: z
    .string()
    .trim()
    .max(2000, "Please keep your message under 2000 characters.")
    .optional()
    .transform((v) => (v === "" ? undefined : v)),
  website: z.string().max(0).optional(),
});

export type QuotationRequest = z.infer<typeof quotationRequestSchema>;

export function getSystemLabels(ids: string[]) {
  const map = new Map(SYSTEM_OPTIONS.map((o) => [o.id, o.label]));
  return ids.map((id) => map.get(id as SystemOptionId) ?? id);
}
