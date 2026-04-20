export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted sm:flex-row">
        <div className="font-display text-base text-ink">Dream Home Studio</div>
        <div>Crafted with warmth · Powered by OpenAI</div>
        <div>© {new Date().getFullYear()}</div>
      </div>
    </footer>
  );
}
