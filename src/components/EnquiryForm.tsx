"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Content } from "@/content/cms";

const OTHER = [
  { value: "commission", label: "A commissioned portrait" },
  { value: "exhibition", label: "An exhibition, loan or studio visit" },
  { value: "press", label: "Press or collaboration" },
  { value: "other", label: "Something else" },
];

/**
 * Enquiry form without a backend. With a studio email configured it opens a
 * pre-filled email; otherwise it copies the message and opens an Instagram DM.
 */
export function EnquiryForm({ site, works }: Pick<Content, "site" | "works">) {
  const getWork = (slug: string) => works.find((w) => w.slug === slug);
  const [interest, setInterest] = useState("commission");
  const [status, setStatus] = useState<"idle" | "copied">("idle");

  useEffect(() => {
    const onPick = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (works.some((w) => w.slug === v) || OTHER.some((o) => o.value === v)) setInterest(v);
    };
    window.addEventListener("enquire-work", onPick);
    const fromUrl = new URLSearchParams(window.location.search).get("work");
    if (fromUrl) window.dispatchEvent(new CustomEvent("enquire-work", { detail: fromUrl }));
    return () => window.removeEventListener("enquire-work", onPick);
  }, [works]);

  const label = (v: string) => getWork(v)?.title ?? OTHER.find((o) => o.value === v)?.label ?? v;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Enquiry: ${label(String(f.get("interest")))}`;
    const body = [
      `Hello Tolu,`,
      ``,
      String(f.get("message") || "").trim(),
      ``,
      `Interested in: ${label(String(f.get("interest")))}`,
      f.get("location") ? `Based in / shipping to: ${f.get("location")}` : "",
      ``,
      `— ${f.get("name")}${f.get("email") ? ` (${f.get("email")})` : ""}`,
    ]
      .filter((l, n, a) => !(l === "" && a[n - 1] === ""))
      .join("\n");

    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setStatus("copied");
    } catch {
      /* clipboard can be blocked; the DM still opens */
    }
    window.open(site.instagramDm, "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <label className="field">
          <span>Your name</span>
          <input name="name" required autoComplete="name" placeholder="Ada Okafor" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>I&apos;m interested in</span>
          <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
            <optgroup label="Work with the studio">
              {OTHER.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="A work on this site">
              {works.map((w) => (
                <option key={w.slug} value={w.slug}>
                  {w.title} ({w.year})
                </option>
              ))}
            </optgroup>
          </select>
        </label>
        <label className="field">
          <span>Based in / shipping to</span>
          <input name="location" autoComplete="country-name" placeholder="City, country" />
        </label>
      </div>
      <label className="field">
        <span>Tell the story</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={interest === "commission" ? "Who is the portrait for? What should it hold — a milestone, a family, an ambition? Any size in mind?" : "Anything the studio should know?"}
        />
      </label>
      <div className="form__foot">
        <button className="btn btn--red" type="submit">
          {site.email ? "Send enquiry" : "Send via Instagram"}
        </button>
        <p className="form__hint" role="status">
          {status === "copied"
            ? "Your message is copied — paste it into the Instagram chat that just opened."
            : site.email
              ? "Opens your email app with everything filled in."
              : "We'll copy your message and open a DM with @tolualiki."}
        </p>
      </div>
    </form>
  );
}
