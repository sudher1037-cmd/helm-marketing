export function Nav() {
  return (
    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7">
      <div className="flex items-center gap-2.5 text-[19px] font-extrabold tracking-tight">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-helm-green text-sm font-extrabold text-[#06280f]">
          H
        </span>
        Helm
      </div>
      <div className="hidden gap-7 text-sm text-text-muted sm:flex">
        <a href="#preview" className="transition-colors hover:text-text">
          Preview
        </a>
        <a href="#features" className="transition-colors hover:text-text">
          Features
        </a>
      </div>
      <a
        href="#signup"
        className="rounded-full border border-glass-stroke px-5 py-2.5 text-sm font-bold transition-colors hover:border-white/25"
      >
        Get notified
      </a>
    </nav>
  );
}
