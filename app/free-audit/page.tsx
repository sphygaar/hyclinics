"use client";
import FreeAuditMobile from "@/components/mobile/pages/FreeAuditMobile";
import { useRouter } from "next/navigation";
import { NavPill } from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { AUDIT_MAX, useAuditForm } from "@/components/useAuditForm";
import FieldError, { invalid } from "@/components/FieldError";
import AuditConfirm from "@/components/AuditConfirm";
import { Icon } from "@/components/Icons";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";

const imgHyClinicsHome = "/assets/54a05553b49a26cd.svg";
// The audit is currently offered in the USA only.
const COUNTRIES = ["United States"];

function FreeAuditDesktop() {
  const router = useRouter();
  const { f, setF, done, setDone, sending, error, errors, send } = useAuditForm();
  return (
    <div id="audit-form" className="bg-white content-stretch flex flex-col items-start relative min-h-[100vh] w-full">
<div className="content-stretch flex flex-col h-[140px] items-start pt-[21px] px-[96px] relative shrink-0 w-full" style={{
    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1441 140' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(6.5 -10.131 -104.27 -3.6792 656 101.31)'><stop stop-color='rgba(51,120,92,1)' offset='0.02'/><stop stop-color='rgba(87,147,111,1)' offset='0.43'/><stop stop-color='rgba(119,180,164,1)' offset='0.77'/><stop stop-color='rgba(158,199,188,1)' offset='0.88002'/><stop stop-color='rgba(196,217,212,1)' offset='0.99003'/></radialGradient></defs></svg>\")"
  }}>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <NavPill />
        </div>
        <div className="content-stretch flex flex-col h-[36px] items-start pt-[var(--spacing-4,16px)] relative shrink-0 w-[1249px]" />
      </div><div className="bg-white content-stretch flex flex-col items-center pb-[64px] pt-[34px] relative shrink-0 w-full">
        <div className="gap-x-[41px] gap-y-[41px] grid grid-cols-[__476px_732px] grid-rows-[auto] relative shrink-0 w-[1249px]">
          <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch pr-[20px] py-[var(--spacing-8,32px)] relative row-1 self-start shrink-0">
            <div className="relative shrink-0 w-full">
              <div className="content-stretch flex items-start">
                <p className="[word-break:break-word] font-inter font-bold leading-[29px] not-italic relative shrink-0 text-[24px] text-[color:var(--seafoam,#5eaf8e)] uppercase whitespace-nowrap">
                  Free visibility audit
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <p className="[word-break:break-word] font-manrope font-bold leading-[0] relative shrink-0 text-[#152b23] text-[55px] w-[456px]">
                <span className="leading-[63px]">{`See where your practice stands on `}</span>
                <span className="leading-[63px] text-[#2c6a53]">Google and AI.</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start max-w-[405px] pt-[24px] relative shrink-0 w-[405px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[28.5px] not-italic relative shrink-0 text-[#405d50] text-[19px] whitespace-nowrap">
                Your report in 3 working days. No obligation.
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[30px] relative shrink-0 w-full">
              <div className="border-[#d7e8dc] border-solid border-t content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="[word-break:break-word] font-manrope font-bold leading-[0] relative shrink-0 text-[#152b23] text-[21px] tracking-[-0.42px] whitespace-nowrap">
                    <span className="leading-[24.15px]">What is a visibility audi</span>
                    <span className="leading-[24.15px]">t</span>
                    <span className="leading-[24.15px]">?</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-[456px]">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4d6559] text-[15px] w-[456px]">
                    A free report on where you stand on Google Maps, Google Search and AI compared with local competitors.
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[19px] relative shrink-0 w-full">
              <div className="border-[#d7e8dc] border-solid border-t content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <p className="[word-break:break-word] font-manrope font-bold leading-[0] relative shrink-0 text-[#152b23] text-[21px] tracking-[-0.42px] whitespace-nowrap">
                    <span className="leading-[24.15px]">Is the audit real</span>
                    <span className="leading-[24.15px]">l</span>
                    <span className="leading-[24.15px]">y free?</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[6px] relative shrink-0 w-[456px]">
                  <p className="[word-break:break-word] font-inter font-normal leading-[22.5px] not-italic relative shrink-0 text-[#4d6559] text-[15px] w-[456px]">
                    Yes. The visibility audit is free, with no obligation. If you sign up through the Leixir Group, the marketing program is also free to you.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--color-action-secondary-hover-bg,white)] border border-[#dbe8df] border-solid col-2 content-stretch drop-shadow-[0px_13px_17px_#18402e12] flex flex-col gap-[6px] min-h-[981px] items-start justify-self-stretch pb-[25px] pt-[26px] px-[31px] relative rounded-[23px] row-1 self-start shrink-0">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="[word-break:break-word] font-manrope font-bold leading-[34.5px] relative shrink-0 text-[#152b23] text-[30px] whitespace-nowrap">
                Request your free audit
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[25px] items-start pt-[4px] relative shrink-0 w-[668px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[21px] not-italic relative shrink-0 text-[#4d6559] text-[14px] whitespace-nowrap">
                Share your practice details and where we should send your report.
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[43px] items-start pt-[22px] relative shrink-0 w-[668px]">
              <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#4d6559] text-[14px] tracking-[1.68px] uppercase whitespace-nowrap">
                <span className="leading-[21px]">Your pra</span>
                <span className="leading-[21px]">c</span>
                <span className="leading-[21px]">tice</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full">
              <div className="gap-x-[15px] gap-y-[16px] grid grid-cols-[__326.50px_326.50px] auto-rows-[minmax(69px,auto)] relative shrink-0 w-full">
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Practice name `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="text" name="practice" {...invalid("practice", errors.practice)} maxLength={AUDIT_MAX.practice} placeholder="e.g. Parkside Dental" value={f.practice} onChange={(e) => setF({ ...f, practice: e.target.value })} required /><FieldError name="practice" message={errors.practice} />
                  </div>
                </div>
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Website `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="text" name="website" {...invalid("website", errors.website)} maxLength={AUDIT_MAX.website} placeholder="yourpractice.com" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} required /><FieldError name="website" message={errors.website} />
                  </div>
                </div>
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-3 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Locality `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="text" name="locality" {...invalid("locality", errors.locality)} maxLength={AUDIT_MAX.locality} placeholder="e.g. South Tampa" value={f.locality} onChange={(e) => setF({ ...f, locality: e.target.value })} required /><FieldError name="locality" message={errors.locality} />
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-4 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Town or city `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="text" name="city" {...invalid("city", errors.city)} maxLength={AUDIT_MAX.city} placeholder="Enter town or city" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} required /><FieldError name="city" message={errors.city} />
                  </div>
                </div>
                <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-4 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`State `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="text" name="state" {...invalid("state", errors.state)} maxLength={AUDIT_MAX.state} placeholder="Enter state" value={f.state} onChange={(e) => setF({ ...f, state: e.target.value })} required /><FieldError name="state" message={errors.state} />
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-5 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Postal / Zip code `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="text" name="postal" {...invalid("postal", errors.postal)} maxLength={AUDIT_MAX.postal} placeholder="Enter postal code" value={f.postal} onChange={(e) => setF({ ...f, postal: e.target.value })} required /><FieldError name="postal" message={errors.postal} />
                  </div>
                </div>
                <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-5 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Country `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <div className="relative w-full"><select className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20] appearance-none pr-[32px]" name="country" {...invalid("country", errors.country)} value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} required>{COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}</select><Icon name="chevR" className="pointer-events-none absolute right-[12px] top-1/2 h-[14px] w-[14px] -translate-y-1/2 rotate-90 text-[#586f63]" /></div><FieldError name="country" message={errors.country} />
                  </div>
                </div>
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-6 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Treatments offered `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <textarea className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[84px] resize-none w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" name="services" {...invalid("services", errors.services)} maxLength={AUDIT_MAX.services} placeholder="e.g. Cleanings, implants, orthodontics, root canals. For groups, list services across all locations." value={f.services} onChange={(e) => setF({ ...f, services: e.target.value })} required /><FieldError name="services" message={errors.services} />
                  </div>
                </div>
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-7 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Please tell us the top 3 competitors in your area/locality. `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <textarea className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[84px] resize-none w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" name="competitors" {...invalid("competitors", errors.competitors)} maxLength={AUDIT_MAX.competitors} placeholder="Enter one to three competitors, one per line." value={f.competitors} onChange={(e) => setF({ ...f, competitors: e.target.value })} required /><FieldError name="competitors" message={errors.competitors} />
                  </div>
                </div>
                <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-8 self-stretch shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                      <span className="leading-[21px]">{`Preferred treatments `}</span>
                      <span className="leading-[21px] text-[#265c48]">*</span>
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                    <textarea className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[84px] resize-none w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" name="priorities" {...invalid("priorities", errors.priorities)} maxLength={AUDIT_MAX.priorities} placeholder="Which treatments would you most like to grow?" value={f.priorities} onChange={(e) => setF({ ...f, priorities: e.target.value })} required /><FieldError name="priorities" message={errors.priorities} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-full">
              <div className="border-[#e0ebe3] border-solid border-t content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-col h-[33px] items-start pt-[15px] relative shrink-0 w-[668px]">
                  <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#2a5946] text-[12px] tracking-[1.44px] uppercase whitespace-nowrap">
                    <span className="leading-[18px]">Where to se</span>
                    <span className="leading-[18px]">n</span>
                    <span className="leading-[18px]">d your report</span>
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[9px] relative shrink-0 w-full">
                  <div className="gap-x-[15px] gap-y-[16px] grid grid-cols-[__326.50px_326.50px] auto-rows-[minmax(69px,auto)] relative shrink-0 w-full">
                    <div className="col-[1/span_2] content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                          <span className="leading-[21px]">{`Your name `}</span>
                          <span className="leading-[21px] text-[#265c48]">*</span>
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                        <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="text" name="fullName" {...invalid("fullName", errors.fullName)} maxLength={AUDIT_MAX.fullName} placeholder="Full name" value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} required /><FieldError name="fullName" message={errors.fullName} />
                      </div>
                    </div>
                    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                          <span className="leading-[21px]">{`Email `}</span>
                          <span className="leading-[21px] text-[#265c48]">*</span>
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                        <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="email" name="email" {...invalid("email", errors.email)} maxLength={AUDIT_MAX.email} placeholder="you@yourpractice.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /><FieldError name="email" message={errors.email} />
                      </div>
                    </div>
                    <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <p className="[word-break:break-word] font-inter font-bold leading-[0] not-italic relative shrink-0 text-[#152b23] text-[14px] whitespace-nowrap">
                          <span className="leading-[21px]">{`Phone `}</span>
                          <span className="leading-[21px] text-[#265c48]">*</span>
                        </p>
                      </div>
                      <div className="content-stretch flex flex-col items-start pt-[5px] relative shrink-0 w-full">
                        <input className="bg-[#fafcfb] border border-[#cdded2] border-solid rounded-[9px] px-[12px] py-[9px] h-[43px] w-full font-inter text-[14px] leading-[21px] text-[#152b23] placeholder:text-[#61796d] outline-none focus:border-[#5eaf8e] aria-[invalid=true]:border-[#d92d20] aria-[invalid=true]:focus:border-[#d92d20]" type="tel" name="phone" {...invalid("phone", errors.phone)} maxLength={AUDIT_MAX.phone} placeholder="Phone number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} required /><FieldError name="phone" message={errors.phone} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[11px] items-center pt-[var(--spacing-4,16px)] relative shrink-0 w-[668px]">
              <input type="checkbox" name="bookCall" checked={f.bookCall} onChange={(e) => setF({ ...f, bookCall: e.target.checked })} className="size-[20px] shrink-0 cursor-pointer rounded-[4px] border border-[#a6c5b4] accent-[#2c6a53]" />
              <p className="[word-break:break-word] font-inter font-[650] leading-[25px] not-italic relative shrink-0 text-[#152b23] text-[17px] whitespace-nowrap">
                I’d also like to book a call
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full">
              <input type="text" name="company" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
              {error && <p role="alert" className="m-0 pb-[12px] font-inter text-[14px] leading-[20px] text-[#b3261e]">{error}</p>}
              <HyClinicsButton variant="black" onClick={send} disabled={sending} className="w-full">{sending ? "Sending…" : "Get my free visibility audit"} <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="inline-block"><path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></HyClinicsButton>
            </div>
            <div className="content-stretch flex flex-col h-[31px] items-start pt-[11px] relative shrink-0 w-[668px]">
              <p className="[word-break:break-word] font-inter font-normal leading-[19.5px] not-italic relative shrink-0 text-[#526c5e] text-[13px] whitespace-nowrap">
                * Required fields · Free, with no obligation.
              </p>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
      {done && (
        <AuditConfirm onBook={() => { setDone(false); router.push("/book-a-call"); }} onSkip={() => { setDone(false); router.push("/"); }} />
      )}
    </div>
  );
}

export default function FreeAudit() {
  return (
    <>
      <div className="hidden lg:block"><FreeAuditDesktop /></div>
      <FreeAuditMobile />
    </>
  );
}
