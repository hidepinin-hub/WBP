"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";

const topicOptions = [
  { value: "general", label: "一般のお問い合わせ" },
  { value: "advisory", label: "顧問契約について相談する" },
  { value: "recruit", label: "採用について" },
  { value: "other", label: "その他" },
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultTopic = searchParams.get("topic") === "advisory" ? "advisory" : "general";

  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const company = String(formData.get("company") ?? "");
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const topicValue = String(formData.get("topic") ?? "general");
    const topicLabel = topicOptions.find((t) => t.value === topicValue)?.label ?? "";
    const message = String(formData.get("message") ?? "");

    const subject = `【お問い合わせ】${topicLabel}`;
    const body = [
      `会社名: ${company}`,
      `お名前: ${name}`,
      `メールアドレス: ${email}`,
      `電話番号: ${phone}`,
      `お問い合わせ種別: ${topicLabel}`,
      "",
      "お問い合わせ内容:",
      message,
    ].join("\n");

    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus("ready");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field label="会社名" htmlFor="company">
          <input
            id="company"
            name="company"
            type="text"
            className="w-full border border-charcoal/20 bg-paper px-4 py-3 text-sm text-charcoal focus:border-gold"
          />
        </Field>
        <Field label="お名前" htmlFor="name" required>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-charcoal/20 bg-paper px-4 py-3 text-sm text-charcoal focus:border-gold"
          />
        </Field>
        <Field label="メールアドレス" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-charcoal/20 bg-paper px-4 py-3 text-sm text-charcoal focus:border-gold"
          />
        </Field>
        <Field label="電話番号" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full border border-charcoal/20 bg-paper px-4 py-3 text-sm text-charcoal focus:border-gold"
          />
        </Field>
      </div>

      <Field label="お問い合わせ種別" htmlFor="topic">
        <select
          id="topic"
          name="topic"
          defaultValue={defaultTopic}
          className="w-full border border-charcoal/20 bg-paper px-4 py-3 text-sm text-charcoal focus:border-gold"
        >
          {topicOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="お問い合わせ内容" htmlFor="message" required>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="w-full border border-charcoal/20 bg-paper px-4 py-3 text-sm text-charcoal focus:border-gold"
        />
      </Field>

      <button
        type="submit"
        className="inline-flex w-fit items-center gap-3 border border-navy px-8 py-4 text-sm tracking-wide2 text-navy transition-colors duration-500 ease-bridge hover:bg-navy hover:text-paper"
      >
        内容を確認してメールを送る
      </button>

      {status === "ready" ? (
        <p className="text-sm text-charcoal/60">
          メールソフトが起動しない場合は、お手数ですが {siteConfig.email} までメールにてご連絡ください。
        </p>
      ) : null}

      <p className="text-xs text-charcoal/40">
        ※
        現在このフォームはメールソフト連携による仮設置です。本稼働にあたっては、送信システム(APIやフォーム基盤)の接続を推奨します。
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm text-charcoal/70">
        {label}
        {required ? <span className="ml-1 text-gold">*</span> : null}
      </label>
      {children}
    </div>
  );
}
