import { site } from "../data/site";

export type Enquiry = {
  full_name: string; email: string; business_name: string; website: string;
  service: string; budget: string; timeline: string; description: string;
};

const env = import.meta.env;
const supabase = env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY
  ? { url: String(env.VITE_SUPABASE_URL).replace(/\/$/, ""), key: String(env.VITE_SUPABASE_ANON_KEY) } : null;
const endpoint = env.VITE_FORM_ENDPOINT ? String(env.VITE_FORM_ENDPOINT) : null;

/**
 * Where enquiries go. See README, "Connect the enquiry form".
 *  "supabase"  saved to the `enquiries` table
 *  "endpoint"  posted to a form service such as Formspree or Web3Forms, which emails you
 *  "handoff"   nothing connected yet: the visitor sends the finished enquiry by WhatsApp or email
 */
export const channel: "supabase" | "endpoint" | "handoff" = supabase ? "supabase" : endpoint ? "endpoint" : "handoff";

/** Resolves only when the service confirms it has the enquiry. Throws otherwise. */
export async function submitEnquiry(data: Enquiry): Promise<void> {
  const signal = AbortSignal.timeout(20000);
  let res: Response;
  if (supabase) {
    res = await fetch(`${supabase.url}/rest/v1/enquiries`, {
      method: "POST", signal,
      headers: { "Content-Type": "application/json", apikey: supabase.key, Authorization: `Bearer ${supabase.key}`, Prefer: "return=minimal" },
      body: JSON.stringify(data),
    });
  } else if (endpoint) {
    const key = env.VITE_FORM_ACCESS_KEY ? { access_key: String(env.VITE_FORM_ACCESS_KEY) } : {};
    res = await fetch(endpoint, {
      method: "POST", signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...key, subject: `New project enquiry: ${data.service}`, name: data.full_name, ...data }),
    });
  } else throw new Error("No submission service is connected");
  if (!res.ok) throw new Error(`Submission failed (${res.status})`);
}

export const asText = (d: Enquiry) =>
  [`Hello ${site.founderName.split(" ")[0]}, I would like to discuss a project.`, "",
    `Name: ${d.full_name}`, `Email: ${d.email}`, `Business: ${d.business_name}`, `Website: ${d.website || "None yet"}`,
    `Service: ${d.service}`, `Budget: ${d.budget}`, `Timeline: ${d.timeline}`, "", d.description].join("\n");
