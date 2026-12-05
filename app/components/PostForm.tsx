import { createPost } from "../services/posts";

export default async function PostForm() {
  return (
    <div className="backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/40 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <form action={createPost} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="title" className="text-xs font-medium uppercase tracking-wider text-white/40">
            Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            required
            placeholder="Enter a post title"
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white/90 placeholder:text-white/30 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-white/25 focus:ring-2 focus:ring-white/10"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="content" className="text-xs font-medium uppercase tracking-wider text-white/40">
            Content
          </label>
          <textarea
            id="content"
            rows={5}
            name="content"
            required
            placeholder="Write your post content..."
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white/90 placeholder:text-white/30 outline-none resize-none transition-all duration-300 focus:bg-white/[0.06] focus:border-white/25 focus:ring-2 focus:ring-white/10"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-black text-sm font-semibold capitalize py-2.5 px-7 rounded-xl shadow-lg shadow-black/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create
          </button>
        </div>
      </form>
    </div>
  );
}