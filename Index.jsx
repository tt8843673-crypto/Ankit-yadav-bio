export default function InstaBioPage() { const links = [ { title: "Instagram", subtitle: "Follow my daily updates", emoji: "📸" }, { title: "YouTube", subtitle: "Watch my latest videos", emoji: "🎥" }, { title: "WhatsApp", subtitle: "Chat with me anytime", emoji: "💬" }, { title: "Telegram", subtitle: "Join my community", emoji: "🚀" }, ];

return ( <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-800 text-white flex items-center justify-center p-6"> <div className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-6"> <div className="flex flex-col items-center text-center"> <img
src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
alt="profile"
className="w-28 h-28 rounded-full border-4 border-white/20 shadow-lg object-cover"
/>

<h1 className="text-3xl font-bold mt-4 tracking-wide">
        Ankit Yadav
      </h1>

      <p className="text-zinc-300 mt-2 text-sm leading-relaxed max-w-xs">
        Dream big ✨ | BBA Student 📚 | Creating my own journey 🚀
      </p>

      <div className="flex gap-3 mt-5 text-sm">
        <div className="bg-white/10 px-4 py-2 rounded-2xl">
          🔥 10K+ Views
        </div>
        <div className="bg-white/10 px-4 py-2 rounded-2xl">
          ❤️ Good Vibes
        </div>
      </div>
    </div>

    <div className="mt-8 space-y-4">
      {links.map((link, index) => (
        <button
          key={index}
          className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 transition-all duration-300 rounded-2xl p-4 shadow-lg border border-white/10"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="text-2xl">{link.emoji}</div>
            <div>
              <h2 className="font-semibold text-lg">{link.title}</h2>
              <p className="text-zinc-300 text-sm">{link.subtitle}</p>
            </div>
          </div>
          <span className="text-xl">→</span>
        </button>
      ))}
    </div>

    <div className="mt-8 text-center text-zinc-400 text-xs">
      Made with ❤️ for Instagram Bio
    </div>
  </div>
</div>

); }
