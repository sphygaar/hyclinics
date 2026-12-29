"use client";
import { useRef, useState } from "react";
import TopicSelect from "./TopicSelect";

/** Topic dropdown for the static desktop FAQ markup. FaqInteractive reads #faq-topic and listens for its change event. */
export default function DesktopTopicFilter() {
  const [value, setValue] = useState("all");
  const field = useRef<HTMLInputElement>(null);
  const change = (v: string) => {
    setValue(v);
    if (!field.current) return;
    field.current.value = v;
    field.current.dispatchEvent(new Event("change"));
  };
  return (
    <>
      <input ref={field} id="faq-topic" type="hidden" defaultValue="all" />
      <TopicSelect value={value} onChange={change} />
    </>
  );
}
