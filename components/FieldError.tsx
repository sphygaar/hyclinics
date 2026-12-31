/** Red message under a form box that still needs filling in. */
export default function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return <p id={`${name}-error`} className="m-0 mt-[4px] whitespace-normal font-inter text-[13px] font-normal leading-[18px] text-[#c62828]">{message}</p>;
}

/** Props that mark a box as invalid: red stroke, and the message read out with it. */
export const invalid = (name: string, message?: string) => (message ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});
