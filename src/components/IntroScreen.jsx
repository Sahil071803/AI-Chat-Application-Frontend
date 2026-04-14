import { useState } from "react";
import BotAvatar from "./BotAvatar";

function IntroScreen({ onStart }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = name.trim();

    if (!cleanName) {
      setError("Please enter your name first");
      return;
    }

    setError("");
    onStart(cleanName);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">
        <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl md:grid-cols-2">
          
          {/* Avatar */}
          <div className="flex justify-center">
            <BotAvatar />
          </div>

          {/* Content */}
          <div>
            <div className="mb-4 inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-cyan-300">
              Nexa AI
            </div>

            <h1 className="mb-4 text-4xl font-bold leading-tight text-slate-100 md:text-5xl">
              Hi, I’m Nexa AI 👋
              <br />
              What should I call you?
            </h1>

            <p className="mb-8 max-w-lg text-base leading-8 text-slate-400">
              Smart conversations, faster answers, and a clean AI experience built just for you.
            </p>

            <form onSubmit={handleSubmit} className="max-w-xl">
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/50 p-3 shadow-xl sm:flex-row">
                <input
                  type="text"
                  placeholder="Enter your name to begin..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 rounded-xl bg-transparent px-4 py-3 text-white outline-none placeholder:text-slate-500"
                />

                <button
                  type="submit"
                  className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-600"
                >
                  Start with Nexa AI
                </button>
              </div>

              {error && (
                <p className="mt-3 text-sm font-medium text-red-400">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IntroScreen;