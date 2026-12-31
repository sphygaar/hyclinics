"use client";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
import { useRouter } from "next/navigation";
import { AUDIT_MAX, useAuditForm } from "@/components/useAuditForm";
import MobileNav from "@/components/mobile/MobileNav";
import FieldError, { invalid } from "@/components/FieldError";
import AuditConfirm from "@/components/AuditConfirm";
import { HEAD, MPage, MobileFooter } from "@/components/mobile/ui";

// The audit is currently offered in the USA only.
const COUNTRIES = ["United States"];
const inp = "mt-2 min-h-[52px] w-full rounded-[14px] border border-[#bad2c3] bg-white px-4 text-[16px] text-[#0f1a16] outline-none placeholder:text-[#6a7f74] focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="mt-4 block min-w-0">
      <span className="text-[14px] font-semibold text-[#0f1a16]">{label}{required ? " *" : ""}</span>
      {children}
    </label>
  );
}

export default function FreeAuditMobile() {
  const router = useRouter();
  const { f, setF, done, setDone, sending, error, errors, send } = useAuditForm();
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const info = (t: string, d: string) => (
    <div className="mt-[10px] rounded-[18px] bg-white/[.14] p-4">
      <div className="font-manrope text-[17px] font-bold">{t}</div>
      <p className="m-0 mt-1 text-[14px] leading-[1.5] text-[#e6f1ea]">{d}</p>
    </div>
  );
  return (
    <MPage>
      <section className="relative flex flex-col gap-[18px] bg-[linear-gradient(180deg,#c6dcd1_0%,#7db39b_20%,#3d7c62_62%,#4f9a7b_100%)] px-5 pb-11 pt-[104px] text-white">
        <MobileNav />
        <div className="self-start rounded-full bg-[#0f1a16]/50 px-[14px] py-2 text-[11px] font-semibold uppercase tracking-[.12em]">Free visibility audit</div>
        <h1 className={`m-0 ${HEAD} text-[38px] leading-[1.06] text-white`}>See where your practice stands on Google and AI.</h1>
        <p className="m-0 text-[17px] leading-[1.5]">Your report in 3 working days. No obligation.</p>
        <div>
          {info("What is a visibility audit?", "A free report on where you stand on Google Maps, Google Search and AI compared with local competitors.")}
          {info("Is the audit really free?", "Yes. The visibility audit is free, with no obligation. If you sign up through the Leixir Group, the marketing program is also free to you.")}
        </div>
      </section>

      <section className="bg-white px-5 pb-10 pt-7">
        <form
          noValidate
          onSubmit={(e) => { e.preventDefault(); send(); }}
          className="rounded-[24px] border border-[#d5e5db] bg-white px-5 py-6 shadow-[0_12px_32px_rgba(20,43,34,.08)]"
        >
          <h2 className={`m-0 ${HEAD} text-[26px] leading-[1.15]`}>Request your free audit</h2>
          <p className="m-0 mt-2 text-[15px] leading-[1.55] text-[#4a6358]">Share your practice details and where we should send your report.</p>
          <div className="mt-[22px] text-[12px] font-bold tracking-[.14em] text-[#2f7a5c]">YOUR PRACTICE</div>
          <Field label="Practice name" required><input className={inp} name="practice" {...invalid("practice", errors.practice)} maxLength={AUDIT_MAX.practice} type="text" placeholder="e.g. Parkside Dental" value={f.practice} onChange={set("practice")} required /><FieldError name="practice" message={errors.practice} /></Field>
          <Field label="Website" required><input className={inp} name="website" {...invalid("website", errors.website)} maxLength={AUDIT_MAX.website} type="text" placeholder="yourpractice.com" value={f.website} onChange={set("website")} required /><FieldError name="website" message={errors.website} /></Field>
          <Field label="Locality" required><input className={inp} name="locality" {...invalid("locality", errors.locality)} maxLength={AUDIT_MAX.locality} type="text" placeholder="e.g. South Tampa" value={f.locality} onChange={set("locality")} required /><FieldError name="locality" message={errors.locality} /></Field>
          <Field label="Town or city" required><input className={inp} name="city" {...invalid("city", errors.city)} maxLength={AUDIT_MAX.city} type="text" placeholder="Enter town or city" value={f.city} onChange={set("city")} required /><FieldError name="city" message={errors.city} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="State" required><input className={inp} name="state" {...invalid("state", errors.state)} maxLength={AUDIT_MAX.state} type="text" placeholder="State" value={f.state} onChange={set("state")} required /><FieldError name="state" message={errors.state} /></Field>
            <Field label="Postal / Zip code" required><input className={inp} name="postal" {...invalid("postal", errors.postal)} maxLength={AUDIT_MAX.postal} type="text" placeholder="Postal code" value={f.postal} onChange={set("postal")} required /><FieldError name="postal" message={errors.postal} /></Field>
          </div>
          <Field label="Country" required>
            <select className={`${inp} appearance-none`} name="country" {...invalid("country", errors.country)} value={f.country} onChange={set("country")} required>
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select><FieldError name="country" message={errors.country} />
          </Field>
          <Field label="Treatments offered" required><textarea className={`${inp} min-h-[96px] py-3`} name="services" {...invalid("services", errors.services)} maxLength={AUDIT_MAX.services} placeholder="e.g. Cleanings, implants, orthodontics, root canals. For groups, list services across all locations." value={f.services} onChange={set("services")} required /><FieldError name="services" message={errors.services} /></Field>
          <Field label="Please tell us the top 3 competitors in your area/locality." required><textarea className={`${inp} min-h-[96px] py-3`} name="competitors" {...invalid("competitors", errors.competitors)} maxLength={AUDIT_MAX.competitors} placeholder="Enter one to three competitors, one per line." value={f.competitors} onChange={set("competitors")} required /></Field><FieldError name="competitors" message={errors.competitors} />
          <Field label="Preferred treatments" required><textarea className={`${inp} min-h-[96px] py-3`} name="priorities" {...invalid("priorities", errors.priorities)} maxLength={AUDIT_MAX.priorities} placeholder="Which treatments would you most like to grow?" value={f.priorities} onChange={set("priorities")} required /></Field><FieldError name="priorities" message={errors.priorities} />
          <div className="mt-[26px] text-[12px] font-bold tracking-[.14em] text-[#2f7a5c]">WHERE TO SEND YOUR REPORT</div>
          <Field label="Your name" required><input className={inp} name="fullName" {...invalid("fullName", errors.fullName)} maxLength={AUDIT_MAX.fullName} type="text" placeholder="Full name" value={f.fullName} onChange={set("fullName")} required /><FieldError name="fullName" message={errors.fullName} /></Field>
          <Field label="Email" required><input className={inp} name="email" {...invalid("email", errors.email)} maxLength={AUDIT_MAX.email} type="email" placeholder="you@yourpractice.com" value={f.email} onChange={set("email")} required /><FieldError name="email" message={errors.email} /></Field>
          <Field label="Phone" required><input className={inp} name="phone" {...invalid("phone", errors.phone)} maxLength={AUDIT_MAX.phone} type="tel" placeholder="Phone number" value={f.phone} onChange={set("phone")} required /><FieldError name="phone" message={errors.phone} /></Field>
          <label className="mt-[18px] flex min-h-[44px] items-center gap-3 text-[17px] font-semibold">
            <input type="checkbox" name="bookCall" checked={f.bookCall} onChange={(e) => setF({ ...f, bookCall: e.target.checked })} className="h-6 w-6 flex-none accent-[#255948]" />
            I’d also like to book a call
          </label>
          <input type="text" name="company" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
          {error && <p role="alert" className="m-0 mt-[18px] text-[14px] leading-[20px] text-[#b3261e]">{error}</p>}
          <HyClinicsButton type="submit" disabled={sending} variant="black" size="large" className="mt-[22px] w-full">{sending ? "Sending…" : "Get my free visibility audit"}</HyClinicsButton>
          <p className="m-0 mt-3 text-center text-[13px] text-[#4a6358]">* Required fields · Free, with no obligation.</p>
        </form>
      </section>
      <MobileFooter />
      {done && (
        <AuditConfirm onBook={() => { setDone(false); router.push("/book-a-call"); }} onSkip={() => { setDone(false); router.push("/"); }} />
      )}
    </MPage>
  );
}
