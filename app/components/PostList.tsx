import Link from "next/link"
import { Post } from "../types/post"

interface Props {
    posts: Post[]
}

export default function PostList({ posts }: Props) {
    if (posts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-12 py-10 shadow-2xl shadow-black/50 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                        <svg className="w-8 h-8 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-semibold text-white/90">No posts found</h2>
                    <p className="text-sm text-white/40 mt-2 mb-6">Be the first to share something</p>
                    <Link
                        href="/posts"
                        className="inline-flex items-center gap-2 py-2.5 px-6 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 text-white/90 text-sm font-medium backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Create new Post
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-5">
            {posts.map((post) => (
                <article
                    key={post.id}
                    className="group relative backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 shadow-xl shadow-black/40 transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.15] hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-0.5"
                >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-2xl" />
                    <div className="flex flex-col gap-3">
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="text-lg font-semibold text-white/90 leading-snug group-hover:text-white transition-colors">
                                {post.title}
                            </h3>
                            <span className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/40">
                                #{post.id}
                            </span>
                        </div>
                        <p className="text-sm text-white/50 leading-relaxed">{post.content}</p>
                    </div>
                </article>
            ))}
        </div>
    )
}