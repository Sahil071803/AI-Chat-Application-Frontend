function BotAvatar() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute bottom-0 h-6 w-28 rounded-full bg-slate-400/30 blur-md animate-pulse" />

      <div className="relative animate-botFloat">
        <div className="relative mx-auto h-40 w-52 rounded-[42px] border-8 border-slate-900 bg-slate-200 shadow-xl">
          <div className="absolute -top-8 left-1/2 h-8 w-2 -translate-x-1/2 rounded-full bg-slate-900">
            <div className="absolute -top-3 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-cyan-400" />
          </div>

          <div className="absolute -left-5 top-1/2 h-20 w-10 -translate-y-1/2 rounded-l-3xl border-8 border-slate-900 bg-slate-300" />
          <div className="absolute -right-5 top-1/2 h-20 w-10 -translate-y-1/2 rounded-r-3xl border-8 border-slate-900 bg-slate-300" />

          <div className="absolute inset-3.5 overflow-hidden rounded-[30px] bg-[#12344a]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_30%)]" />

            <div className="absolute left-13 top-14 h-8 w-8 rounded-full bg-cyan-300 animate-botBlink" />
            <div className="absolute right-13 top-14 h-8 w-8 rounded-full bg-cyan-300 animate-botBlink" />

            <div className="absolute left-1/2 top-24 h-4 w-10 -translate-x-1/2 rounded-b-full bg-cyan-300" />
          </div>
        </div>

        <div className="mx-auto h-8 w-20 rounded-b-[20px] rounded-t-[14px] border-8 border-slate-900 border-t-0 bg-slate-300" />

        <div className="relative mx-auto h-56 w-72 rounded-[120px] border-8 border-slate-900 bg-slate-200 shadow-xl">
          <div className="absolute left-1/2 top-16 h-24 w-44 -translate-x-1/2 rounded-full bg-white/20" />

          <div className="absolute bottom-16 left-1/2 h-5 w-40 -translate-x-1/2 border-b-4 border-cyan-300" />
          <div className="absolute bottom-16 left-18 h-5 w-6 border-b-4 border-l-4 border-cyan-300" />
          <div className="absolute bottom-16 right-18 h-5 w-6 border-b-4 border-r-4 border-cyan-300" />

          <div className="absolute -left-2.5 top-10 origin-top-right animate-leftArmWave">
            <div className="h-36 w-16 rounded-full border-8 border-slate-900 bg-slate-300" />
          </div>

          <div className="absolute -right-2.5 top-10 origin-top-left animate-rightArmFloat">
            <div className="h-36 w-16 rounded-full border-8 border-slate-900 bg-slate-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BotAvatar;