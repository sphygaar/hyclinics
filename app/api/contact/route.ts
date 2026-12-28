import { submitToConsole } from "@/lib/submitToConsole";

// POST /api/contact   Home page "Get in touch" form. Shows in the console under Contact Requests.
export async function POST(req: Request) {
  return submitToConsole(req, "/api/public/contact/submit/", ["practice_name", "locality", "email", "profile_link", "company"]);
}
