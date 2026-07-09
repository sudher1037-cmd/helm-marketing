interface EmailFormProps {
  align?: "left" | "center";
}

export function EmailForm({ align = "left" }: EmailFormProps) {
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "mx-auto max-w-md text-center" : ""}>
      <form
        action="https://formspree.io/f/YOUR_FORM_ID"
        method="POST"
        className={`flex flex-col gap-3 sm:flex-row ${isCenter ? "mx-auto max-w-md" : ""}`}
      >
        <input
          type="email"
          name="email"
          required
          placeholder="you@email.com"
          className="flex-1 rounded-full border border-glass-stroke bg-glass-fill px-5 py-3.5 text-sm text-text placeholder:text-text-faint outline-none transition-colors focus:border-helm-green"
        />
        <input type="hidden" name="_subject" value="New Helm launch signup" />
        <input type="hidden" name="_redirect" value="/thanks" />
        <button
          type="submit"
          className="rounded-full bg-helm-green px-6 py-3.5 text-sm font-bold text-[#06280f] transition-[filter] hover:brightness-110"
        >
          Notify me
        </button>
      </form>
      <p className="mt-3 text-xs text-text-faint">
        We&apos;ll only email you about Helm&apos;s launch and updates. No spam, unsubscribe anytime.
      </p>
    </div>
  );
}
