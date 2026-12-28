import { prisma } from "@/lib/db/prisma";
import { databaseConfigured } from "@/lib/db/configured";

export async function publicContactSettings() {
  const rows = databaseConfigured() ? await prisma.websiteSetting.findMany({
    where: { key: { in: ["contact.email", "contact.phone", "contact.location"] } }
  }).catch(() => []) : [];
  const values = Object.fromEntries(rows.map(row => [row.key, typeof row.value === "string" ? row.value.trim() : ""]));
  return {
    email: values["contact.email"] || "",
    phone: values["contact.phone"] || "",
    location: values["contact.location"] || "India"
  };
}
