'use client';

import { useState } from "react";

interface FormData {
  planningFor: string;
  serviceType: string;
  timeline: string;
  priority: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
}

interface Props {
  homeName: string;
  directorEmail: string;
  isDemo: boolean;
}

const TOTAL_STEPS = 6;

type StepStatus = "idle" | "submitting" | "success" | "error";

export function PreneedForm({ homeName, directorEmail, isDemo }: Props) {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<StepStatus>("idle");
  const [formData, setFormData] = useState<FormData>({
    planningFor: "",
    serviceType: "",
    timeline: "",
    priority: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canAdvance = () => {
    switch (step) {
      case 1: return !!formData.planningFor;
      case 2: return !!formData.serviceType;
      case 3: return !!formData.timeline;
      case 4: return !!formData.priority;
      case 5: return !!formData.name && !!formData.phone && !!formData.email;
      case 6: return true;
      default: return false;
    }
  };

  const handleSubmit = async () => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, homeName, directorEmail, isDemo }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return <SuccessScreen name={formData.name.split(" ")[0]} homeName={homeName} />;
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--cedar-cream)", fontFamily: "var(--font-inter)" }}
    >
      {/* Header */}
      <div
        className="px-6 py-4 border-b flex items-center gap-2"
        style={{ borderColor: "var(--cedar-200)", backgroundColor: "var(--cedar-warm)" }}
      >
        <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
          <path
            d="M14 2 C14 2 6 8 6 16 C6 20.4 9.6 24 14 24 C18.4 24 22 20.4 22 16 C22 8 14 2 14 2Z"
            fill="var(--cedar-700)"
          />
          <path d="M14 24 L14 28" stroke="var(--cedar-700)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "1.1rem",
            fontWeight: 600,
            color: "var(--cedar-900)",
          }}
        >
          {homeName}
        </span>
        {isDemo && (
          <span
            className="ml-auto text-xs px-2 py-0.5 rounded-full"
            style={{ backgroundColor: "var(--cedar-100)", color: "var(--cedar-600)" }}
          >
            Demo
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div className="px-6 pt-5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs" style={{ color: "var(--cedar-muted)" }}>
            Step {step} of {TOTAL_STEPS}
          </span>
          <span className="text-xs" style={{ color: "var(--cedar-muted)" }}>
            {Math.round((step / TOTAL_STEPS) * 100)}% complete
          </span>
        </div>
        <div
          className="w-full h-1.5 rounded-full overflow-hidden"
          style={{ backgroundColor: "var(--cedar-200)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${(step / TOTAL_STEPS) * 100}%`,
              backgroundColor: "var(--cedar-500)",
            }}
          />
        </div>
      </div>

      {/* Form content */}
      <div className="flex-1 px-6 py-6">
        {step === 1 && (
          <StepCard
            question="Who are you planning for?"
            description="There's no pressure — we just want to understand how best to help."
          >
            <OptionGroup
              options={[
                { value: "myself", label: "Myself", icon: "🕊️" },
                { value: "loved_one", label: "A loved one", icon: "🌿" },
                { value: "both", label: "Both myself and a loved one", icon: "💛" },
                { value: "not_sure", label: "I'm not sure yet", icon: "✦" },
              ]}
              selected={formData.planningFor}
              onSelect={(v) => updateField("planningFor", v)}
            />
          </StepCard>
        )}

        {step === 2 && (
          <StepCard
            question="What type of service are you considering?"
            description="Your preferences guide how we approach the conversation. You can change your mind at any time."
          >
            <OptionGroup
              options={[
                { value: "burial", label: "Traditional burial", icon: "⚘" },
                { value: "cremation", label: "Cremation", icon: "🌅" },
                { value: "green", label: "Green or natural burial", icon: "🌱" },
                { value: "not_sure", label: "I haven't decided yet", icon: "✦" },
              ]}
              selected={formData.serviceType}
              onSelect={(v) => updateField("serviceType", v)}
            />
          </StepCard>
        )}

        {step === 3 && (
          <StepCard
            question="What's your timeline for formalizing arrangements?"
            description="Understanding your timeline helps us follow up in a way that feels right for you."
          >
            <OptionGroup
              options={[
                { value: "soon", label: "Within the next few months", icon: "📋" },
                { value: "year", label: "Within the next year", icon: "🗓️" },
                { value: "exploring", label: "I'm just starting to explore", icon: "🌤️" },
                { value: "no_rush", label: "No particular timeline", icon: "✦" },
              ]}
              selected={formData.timeline}
              onSelect={(v) => updateField("timeline", v)}
            />
          </StepCard>
        )}

        {step === 4 && (
          <StepCard
            question="What matters most to you in planning ahead?"
            description="This helps your counselor prepare the most meaningful conversation for you."
          >
            <OptionGroup
              options={[
                { value: "family", label: "Protecting my family from difficult decisions", icon: "🤝" },
                { value: "wishes", label: "Ensuring my wishes are honored", icon: "📜" },
                { value: "pricing", label: "Locking in today's pricing", icon: "🔒" },
                { value: "peace", label: "Peace of mind for myself", icon: "🕊️" },
              ]}
              selected={formData.priority}
              onSelect={(v) => updateField("priority", v)}
            />
          </StepCard>
        )}

        {step === 5 && (
          <StepCard
            question="How can we reach you?"
            description="Your information is shared only with our preneed counselor and is never sold."
          >
            <div className="space-y-4">
              <InputField
                label="Full name"
                type="text"
                placeholder="Margaret Lopez"
                value={formData.name}
                onChange={(v) => updateField("name", v)}
              />
              <InputField
                label="Phone number"
                type="tel"
                placeholder="(305) 555-0182"
                value={formData.phone}
                onChange={(v) => updateField("phone", v)}
              />
              <InputField
                label="Email address"
                type="email"
                placeholder="margaret@example.com"
                value={formData.email}
                onChange={(v) => updateField("email", v)}
              />
            </div>
          </StepCard>
        )}

        {step === 6 && (
          <StepCard
            question="Is there anything else you'd like us to know?"
            description="This is entirely optional. Any additional context helps your counselor prepare a more thoughtful conversation."
          >
            <textarea
              rows={4}
              placeholder="For example: I'd prefer to meet in person at my home, or I have specific family members to involve in the conversation…"
              value={formData.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              className="w-full rounded-xl text-sm p-4 outline-none transition-all resize-none"
              style={{
                border: "1.5px solid var(--cedar-300)",
                backgroundColor: "var(--cedar-cream)",
                color: "var(--cedar-slate)",
                fontFamily: "var(--font-inter)",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--cedar-500)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--cedar-300)";
              }}
            />
          </StepCard>
        )}
      </div>

      {/* Navigation */}
      <div
        className="px-6 py-4 border-t flex gap-3"
        style={{ borderColor: "var(--cedar-200)", backgroundColor: "var(--cedar-warm)" }}
      >
        {step > 1 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="px-5 py-2.5 rounded-full text-sm font-medium border transition-all"
            style={{
              borderColor: "var(--cedar-300)",
              color: "var(--cedar-700)",
              backgroundColor: "transparent",
            }}
          >
            ← Back
          </button>
        )}
        <div className="flex-1" />
        {step < TOTAL_STEPS ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={!canAdvance()}
            className="px-6 py-2.5 rounded-full text-sm font-medium transition-all"
            style={{
              backgroundColor: canAdvance() ? "var(--cedar-700)" : "var(--cedar-200)",
              color: canAdvance() ? "#fff" : "var(--cedar-400)",
              cursor: canAdvance() ? "pointer" : "not-allowed",
            }}
          >
            Continue →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={status === "submitting"}
            className="px-6 py-2.5 rounded-full text-sm font-medium transition-all"
            style={{
              backgroundColor: "var(--cedar-700)",
              color: "#fff",
              opacity: status === "submitting" ? 0.7 : 1,
            }}
          >
            {status === "submitting" ? "Sending…" : "Send my inquiry →"}
          </button>
        )}
      </div>
      {status === "error" && (
        <div
          className="px-6 py-3 text-xs text-center"
          style={{ backgroundColor: "#FEE2E2", color: "#DC2626" }}
        >
          Something went wrong. Please try again or call us directly.
        </div>
      )}
    </div>
  );
}

// ── Sub-components ──────────────────────────────────────────────

function StepCard({
  question,
  description,
  children,
}: {
  question: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2
        className="text-2xl font-semibold mb-2 leading-snug"
        style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
      >
        {question}
      </h2>
      <p className="text-sm mb-6 leading-relaxed" style={{ color: "var(--cedar-600)" }}>
        {description}
      </p>
      {children}
    </div>
  );
}

function OptionGroup({
  options,
  selected,
  onSelect,
}: {
  options: { value: string; label: string; icon: string }[];
  selected: string;
  onSelect: (v: string) => void;
}) {
  return (
    <div className="space-y-2.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSelect(opt.value)}
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left text-sm transition-all border"
          style={{
            borderColor: selected === opt.value ? "var(--cedar-500)" : "var(--cedar-200)",
            backgroundColor:
              selected === opt.value ? "var(--cedar-50)" : "var(--cedar-cream)",
            color: "var(--cedar-slate)",
            fontWeight: selected === opt.value ? 500 : 400,
            boxShadow: selected === opt.value ? "0 0 0 1px var(--cedar-500)" : "none",
          }}
        >
          <span style={{ fontSize: "1.1rem", lineHeight: 1 }}>{opt.icon}</span>
          <span>{opt.label}</span>
          {selected === opt.value && (
            <span className="ml-auto" style={{ color: "var(--cedar-500)" }}>
              ✓
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function InputField({
  label,
  type,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label
        className="block text-xs font-medium mb-1.5"
        style={{ color: "var(--cedar-700)" }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
        style={{
          border: "1.5px solid var(--cedar-300)",
          backgroundColor: "var(--cedar-cream)",
          color: "var(--cedar-slate)",
          fontFamily: "var(--font-inter)",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "var(--cedar-500)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "var(--cedar-300)";
        }}
      />
    </div>
  );
}

function SuccessScreen({ name, homeName }: { name: string; homeName: string }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12 text-center"
      style={{ backgroundColor: "var(--cedar-cream)" }}
    >
      <div className="mb-6">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <circle cx="28" cy="28" r="28" fill="var(--cedar-100)" />
          <path
            d="M28 8 C28 8 16 17 16 28 C16 34.6 21.4 40 28 40 C34.6 40 40 34.6 40 28 C40 17 28 8 28 8Z"
            fill="var(--cedar-500)"
          />
          <path
            d="M28 40 L28 48"
            stroke="var(--cedar-500)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M21 36 C21 36 18 39 19 42"
            stroke="var(--cedar-400)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M35 36 C35 36 38 39 37 42"
            stroke="var(--cedar-400)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h2
        className="text-3xl font-semibold mb-3"
        style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
      >
        Thank you, {name}.
      </h2>
      <p
        className="text-base mb-4 max-w-sm leading-relaxed"
        style={{ color: "var(--cedar-700)", fontFamily: "var(--font-cormorant)" }}
      >
        Your inquiry has been received by{" "}
        <strong>{homeName}</strong>. A preneed counselor will be in touch
        with you personally within one business day.
      </p>
      <p className="text-sm max-w-xs leading-relaxed" style={{ color: "var(--cedar-600)" }}>
        You will also receive a gentle confirmation at the email address you provided.
      </p>
      <div
        className="mt-8 text-xs"
        style={{ color: "var(--cedar-muted)" }}
      >
        Powered by{" "}
        <a
          href="https://cedarform.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--cedar-500)" }}
        >
          CedarForm
        </a>
      </div>
    </div>
  );
}
