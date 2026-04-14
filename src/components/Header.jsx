import { Menu } from "lucide-react";

function Header({ userName, onOpenSidebar }) {
  return (
    <header className="border-b border-white/10 bg-slate-950/40 px-3 py-3 backdrop-blur-md sm:px-4 md:px-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-white transition hover:bg-white/10 md:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold tracking-wide sm:text-xl md:text-2xl">
              Nexa AI
            </h1>
            <p className="mt-1 truncate text-xs text-slate-400 sm:text-sm">
              Welcome, {userName}
            </p>
          </div>
        </div>

        <div className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs text-cyan-300 sm:px-4 sm:py-2 sm:text-sm">
          Online
        </div>
      </div>
    </header>
  );
}

export default Header;