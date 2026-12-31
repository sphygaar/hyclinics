import { submitToConsole } from "@/lib/submitToConsole";

// POST /api/audit   Free audit form. Shows in the console under Audit Leads; the backend also emails sales and the practice.
export async function POST(req: Request) {
  return submitToConsole(req, "/api/public/audit/submit/", [
    "practice_name", "website", "locality", "city", "region", "postal_code", "country", "treatments", "competitors", "priority_treatments", "contact_name", "email", "phone", "wants_call", "company",
  ]);
}
