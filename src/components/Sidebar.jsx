function Sidebar({
  userName,
  chats,
  activeChatId,
  setActiveChatId,
  createNewChat,
  deleteChat,
  onLogout,
  onResetApp,
}) {
  const firstLetter = userName ? userName.charAt(0).toUpperCase() : "U";

  return (
    <aside className="flex h-full w-full flex-col justify-between border-r border-white/10 bg-slate-950/95 px-4 py-5 text-white md:w-72">
      <div className="min-h-0">
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-lg font-bold text-slate-900 shadow-lg">
            N
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold tracking-wide">
              Nexa AI
            </h2>
            <p className="truncate text-sm text-slate-400">
              Intelligent Chat Assistant
            </p>
          </div>
        </div>

        <button
          onClick={createNewChat}
          className="mb-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:scale-[1.01] hover:bg-cyan-300"
        >
          + New Chat
        </button>

        <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Recent Chats
        </div>

        <div className="max-h-[50vh] space-y-2 overflow-y-auto pr-1 md:max-h-none">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`group flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 transition ${
                chat.id === activeChatId
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <div className="min-w-0 flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium">
                  {chat.title || "New Chat"}
                </p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteChat(chat.id);
                }}
                className="ml-2 text-red-400 transition hover:text-red-300 md:opacity-0 md:group-hover:opacity-100"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        <div className="mb-3 flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400 font-bold text-slate-950">
            {firstLetter}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {userName}
            </p>
            <p className="text-xs text-slate-400">Active now</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="mb-2 w-full rounded-2xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
        >
          Logout
        </button>

        <button
          onClick={onResetApp}
          className="w-full rounded-2xl border border-red-500/20 px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          Reset Chat App
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;