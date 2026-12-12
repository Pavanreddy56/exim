import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ExternalLink, Instagram, Twitter } from "lucide-react";
import InViewReveal from "./InViewReveal";
import SectionWatermark from "./SectionWatermark";
import CatalogueCTA from "./CatalogueCTA";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const INSTAGRAM_URL = "https://www.instagram.com/viloraimpex?igsh=Z3VzOXY0ZHYzeWJr";
const X_URL = "https://x.com/viloraimpex";

const PRODUCTS = ["Rice & Grain", "Spice & Masala", "Dry Fruit & Pulse", "Fresh Produce", "Multi-category", "Other"];

/**
 * Inquiry - typewriter-form aesthetic. Fields are hairline-underlined, mono
 * labels, layout reads like a typed correspondence form. On submit, the
 * card rotates in a small "RECEIVED" stamp.
 */
export default function InquirySection() {
  const [form, setForm] = useState({ name:"", company:"", email:"", country:"", product_interest:"", message:"" });
  const [submitting, setSubmitting] = useState(false);
  const [received, setReceived] = useState(false);
  const socialRef = useRef(null);
  const [socialCue, setSocialCue] = useState(false);
  const selectedProducts = form.product_interest
    ? form.product_interest.split(",").map((item) => item.trim()).filter(Boolean)
    : [];

  useEffect(() => {
    const node = socialRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSocialCue(true);
        timer = window.setTimeout(() => setSocialCue(false), 2000);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors((current) => ({ ...current, [k]: undefined }));
  };
  const validate = (values) => {
    const next = {};
    if (!values.name.trim()) next.name = "Enter your name.";
    if (!values.email.trim()) next.email = "Enter your email so we can reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email, like name@company.com.";
    if (!values.message.trim()) next.message = "Tell us briefly what you need.";
    return next;
  };
  const toggleProduct = (product) => {
    setForm((current) => {
      const currentProducts = current.product_interest
        ? current.product_interest.split(",").map((item) => item.trim()).filter(Boolean)
        : [];
      const nextProducts = currentProducts.includes(product)
        ? currentProducts.filter((item) => item !== product)
        : [...currentProducts, product];
      return { ...current, product_interest: nextProducts.join(", ") };
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = ["name", "email", "message"].find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(`inq-${firstInvalid}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/inquiries`, form);
      setReceived(true);
      toast.success("Inquiry received. We will write back within one business day.");
      setForm({ name:"", company:"", email:"", country:"", product_interest:"", message:"" });
    } catch (err) {
      const msg = err?.response?.data?.detail || "Unable to submit. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Unable to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="inquiry" className="relative paper" style={{ overflow: "hidden" }}>
      <SectionWatermark variant="monogram" position="top-right" size={420} opacity={0.18} />
      <div className="relative px-6 sm:px-10 py-14 md:py-20" style={{ zIndex: 1 }}>

        <InViewReveal className="flex items-baseline gap-4 mb-8 md:mb-12">
          <span className="folio">№ 06</span>
          <span className="rule rule-grow" style={{ flex: 1, height: 1 }} />
          <span className="folio" style={{ color: "var(--ink-mute)" }}>OPEN A FILE</span>
        </InViewReveal>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16">

          {/* Left - column of words */}
          <InViewReveal delay={2} className="md:col-span-5">
            <h2 className="display" style={{ fontSize: "clamp(40px, 5vw, 72px)", lineHeight: 1, letterSpacing: "-0.02em" }}>
              Send us
              <br/>
              <em className="display-italic" style={{ color: "var(--vermilion)" }}>a few lines.</em>
            </h2>
            <p className="mt-6" style={{ fontSize: "clamp(17px, 1.25vw, 20px)", lineHeight: 1.65, color: "var(--ink-soft)", maxWidth: "44ch" }}>
              Destination port, category, approximate volume, and a date you
              would like the cargo to arrive. We will write back within one
              business day with a price, a sample plan, and the documents we
              will need from you.
            </p>

            {/* Why-we-ask block - NN/g: explaining the reason for an info
                request raises compliance and perceived legitimacy. */}
            <div className="v-inquiry-whyask">
              <div className="v-inquiry-whyask-title">Why we ask for these details</div>
              <ul className="v-inquiry-whyask-list">
                <li><span className="dot">·</span> Destination port → tells us which inspections, papers, and shipping line apply.</li>
                <li><span className="dot">·</span> Volume → drives mill allocation and a sample plan.</li>
                <li><span className="dot">·</span> Target date → so we book reefer / dry container before the slot fills.</li>
              </ul>
              <div className="v-inquiry-whyask-foot">
                Your details are used to reply only. We do not enrol you in any list.
              </div>
            </div>

            <div className="rule-engraved my-10" />

            {/* Contact details - ledger-style rows with dotted underlines */}
            <div className="mb-3 flex items-center gap-3">
              <span className="status-dot status-dot--live" />
              <span className="folio">DESK · OPEN NOW</span>
            </div>
            <div
              ref={socialRef}
              className={`paper p-4 social-contact-card ${socialCue ? "social-cta-active" : ""}`}
              style={{ background: "var(--paper-2)", border: "1px solid var(--rule-soft)" }}
            >
              {socialCue ? (
                <div className="social-follow-message social-follow-message--light">
                  Follow us on Instagram
                </div>
              ) : null}
              <div className="ledger-row">
                <span className="folio" style={{ color: "var(--ink-mute)" }}>Export desk</span>
                <a href="mailto:exports@viloraimpex.com" className="hover:text-[var(--vermilion)] transition-colors" style={{ fontSize: 16 }}>exports@viloraimpex.com</a>
              </div>
              <div className="ledger-row">
                <span className="folio" style={{ color: "var(--ink-mute)" }}>Voice</span>
                <a href="tel:+918669999901" className="hover:text-[var(--vermilion)] transition-colors mono" style={{ fontSize: 15.5, letterSpacing: "0.04em" }}>+91 86699 99901</a>
              </div>
              <div className="ledger-row">
                <span className="folio" style={{ color: "var(--ink-mute)" }}>Instagram</span>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="social-inline-link social-cta-link">
                  <Instagram size={15} strokeWidth={1.6} />
                  <span>@viloraimpex</span>
                  <ExternalLink size={12} strokeWidth={1.7} />
                  <span className="clickable-pill clickable-pill--light">Open</span>
                </a>
              </div>
              <div className="ledger-row">
                <span className="folio" style={{ color: "var(--ink-mute)" }}>X</span>
                <a href={X_URL} target="_blank" rel="noopener noreferrer" className="social-inline-link social-cta-link">
                  <Twitter size={15} strokeWidth={1.6} />
                  <span>@viloraimpex</span>
                  <ExternalLink size={12} strokeWidth={1.7} />
                  <span className="clickable-pill clickable-pill--light">Open</span>
                </a>
              </div>
              <div className="ledger-row">
                <span className="folio" style={{ color: "var(--ink-mute)" }}>House</span>
                <span style={{ fontSize: 16 }}>Rajkot, Gujarat - India</span>
              </div>
              <div className="ledger-row">
                <span className="folio" style={{ color: "var(--ink-mute)" }}>Hours</span>
                <span className="mono" style={{ fontSize: 14.5, color: "var(--ink-soft)", letterSpacing: "0.04em" }}>Mon–Sat · 09:00–19:00 IST</span>
              </div>
            </div>
            <CatalogueCTA className="mt-5" code="BEFORE YOU WRITE" compact />
          </InViewReveal>

          {/* Right - typewriter form */}
          <InViewReveal delay={3} className="md:col-span-7 lg:col-span-6 lg:col-start-7 relative">
            {/* "RECEIVED" stamp overlay */}
            {received && (
              <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                <div
                  className="stamp-anim"
                  style={{
                    border: "3px double var(--vermilion)",
                    color: "var(--vermilion)",
                    padding: "16px 32px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 600,
                    fontSize: 26,
                    letterSpacing: "0.32em",
                    transform: "rotate(-6deg)",
                    background: "rgba(244, 239, 227, 0.85)",
                  }}
                >
                  RECEIVED · {new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase()}
                </div>
              </div>
            )}

            <form
              onSubmit={submit}
              noValidate
              aria-labelledby="inq-title"
              className="inq-form relative border p-6 sm:p-10 paper overflow-hidden"
              style={{ borderColor: "var(--rule)", background: "var(--paper-1)" }}
            >
              {/* Watermark - house logo embossed into the form's paper */}
              <img
                src="/logo.png"
                alt=""
                aria-hidden="true"
                className="absolute pointer-events-none select-none"
                style={{
                  right: -64,
                  bottom: -64,
                  width: 380,
                  height: 380,
                  opacity: 0.045,
                  filter: "grayscale(1) contrast(1.4)",
                  zIndex: 0,
                }}
              />
              <div className="relative z-10">
              {/* Form header - plain title + how required fields are marked */}
              <div className="inq-head">
                <h3 id="inq-title" className="inq-title">Export inquiry</h3>
                <p className="inq-sub">
                  Takes about 2 minutes. Fields marked <span className="inq-req" aria-hidden="true">*</span> are required.
                </p>
              </div>

              <fieldset className="inq-group">
                <legend className="inq-legend"><span className="inq-step">1</span> Your details</legend>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
                  <Field id="inq-name" label="Full name" required value={form.name} onChange={set("name")}
                    placeholder="e.g. Ahmed Khan" autoComplete="name" error={errors.name} />
                  <Field id="inq-company" label="Company" value={form.company} onChange={set("company")}
                    placeholder="e.g. Gulf Foods LLC" autoComplete="organization" />
                  <Field id="inq-email" label="Work email" required type="email" value={form.email} onChange={set("email")}
                    placeholder="e.g. name@company.com" autoComplete="email" inputMode="email" error={errors.email} />
                  <Field id="inq-country" label="Destination country / port" value={form.country} onChange={set("country")}
                    placeholder="e.g. UAE, Jebel Ali" autoComplete="country-name" />
                </div>
              </fieldset>

              <fieldset className="inq-group">
                <legend className="inq-legend"><span className="inq-step">2</span> What you need</legend>

                <div className="inq-field">
                  <span className="inq-label" id="inq-cat-label">Products of interest</span>
                  <span className="inq-help" id="inq-cat-help">Select all that apply.</span>
                  <div className="inq-chips" role="group" aria-labelledby="inq-cat-label" aria-describedby="inq-cat-help">
                    {PRODUCTS.map((p) => {
                      const active = selectedProducts.includes(p);
                      return (
                        <button
                          type="button"
                          key={p}
                          onClick={() => toggleProduct(p)}
                          aria-pressed={active}
                          className={`inq-chip ${active ? "is-active" : ""}`}
                        >
                          <span className="inq-chip-check" aria-hidden="true">
                            {active ? (
                              <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.6 2.6L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            ) : null}
                          </span>
                          {p}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="inq-field mt-5">
                  <label className="inq-label" htmlFor="inq-message">
                    Your requirement <span className="inq-req" aria-hidden="true">*</span>
                  </label>
                  <span className="inq-help" id="inq-message-help">
                    Include volume, packaging, and your target arrival date if you know them.
                  </span>
                  <textarea
                    id="inq-message"
                    className={`inq-input inq-textarea ${errors.message ? "has-error" : ""}`}
                    rows={5}
                    value={form.message}
                    onChange={set("message")}
                    placeholder="e.g. 2 × 20ft containers of 1121 basmati, 25 kg bags, arriving by March"
                    required
                    aria-required="true"
                    aria-invalid={errors.message ? "true" : undefined}
                    aria-describedby={`inq-message-help${errors.message ? " inq-message-error" : ""}`}
                  />
                  {errors.message && <p className="inq-error" id="inq-message-error" role="alert">{errors.message}</p>}
                </div>
              </fieldset>

              <div className="inq-submit-row">
                <button type="submit" disabled={submitting} className="btn-accent disabled:opacity-50">
                  <span>{submitting ? "Sending…" : "Send inquiry"}</span>
                  <span className="btn-arrow">
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                      <path d="M1 5h10M7 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square"/>
                    </svg>
                  </span>
                </button>
                <p className="inq-reassure">
                  We reply within one business day.
                </p>
              </div>

              <div className="v-inquiry-next">
                <div className="v-inquiry-next-title">What happens next</div>
                <ol className="v-inquiry-next-list">
                  <li className="v-inquiry-next-step">
                    <span className="num">01</span>
                    <span>We confirm receipt and assign a file number within the hour.</span>
                  </li>
                  <li className="v-inquiry-next-step">
                    <span className="num">02</span>
                    <span>A reply within one business day with price, sample plan, and required documents.</span>
                  </li>
                  <li className="v-inquiry-next-step">
                    <span className="num">03</span>
                    <span>On agreement, we open a shipment file - sourcing, lab tests, packaging, sailing.</span>
                  </li>
                </ol>
              </div>
              </div>
            </form>
          </InViewReveal>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, required = false, value, onChange, placeholder, type = "text", autoComplete, inputMode, error }) {
  const errorId = `${id}-error`;
  return (
    <div className="inq-field">
      <label className="inq-label" htmlFor={id}>
        {label}
        {required ? (
          <span className="inq-req" aria-hidden="true"> *</span>
        ) : (
          <span className="inq-optional"> (optional)</span>
        )}
      </label>
      <input
        id={id}
        className={`inq-input ${error ? "has-error" : ""}`}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <p className="inq-error" id={errorId} role="alert">{error}</p>}
    </div>
  );
}
