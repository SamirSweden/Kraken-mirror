import PostForm from "../components/PostForm";
import PostList from "../components/PostList";
import { Post } from "../types/post";

async function getPosts(): Promise<Post[]> {
  const response = await fetch("https://posts-backend-p041.onrender.com/api/posts", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("an error occured");
  }

  return response.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-white/[0.06] blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-white/[0.03] blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative py-12 sm:py-16">
        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6">
          <header className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full backdrop-blur-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium uppercase tracking-wider text-white/50">
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              Live feed
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white/90">
              Twitter.lv
              <span className="block text-base sm:text-lg font-normal text-white/40 mt-2">
                write your own twits
              </span>
            </h1>
          </header>

          <PostForm />

          <section className="mt-12">
            <div className="flex items-center gap-3 mb-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white/50">
                All posts
              </h2>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-white/40">
                {posts.length}
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
            </div>

            <PostList posts={posts} />
          </section>
        </div>
      </div>
    </main>
  );
}