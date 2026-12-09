// function Posts() {
//          useEffect(() => {
//             const posts=async()=>{
//         try{
//             const res = await fetch(
//               "http://localhost:3000/pen/pages/all-pages",
//             );
//             const data = await res.json();
//             console.log(data);
//         }
//         catch(error){
//             console.log("Error in fetching posts");
//         }
//     }
//            posts();
//          }, []);
//     }
//   return (
//     <div className="justify-center items-center flex h-screen">
//       <h1>Posts </h1>
//     </div>
//   );

// export default Posts;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("http://localhost:3000/pen/pages/all-pages");
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);

        const data = await res.json();
        console.log(data);

        // Works whether your API returns an array or { pages: [...] } / { data: [...] }
        const list = Array.isArray(data) ? data : data.pages || data.data || [];
        setPosts(list);
      } catch (err) {
        console.log("Error in fetching posts", err);
        setError("Couldn't load posts. Check that the server is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="rounded-lg bg-red-50 px-4 py-3 text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-slate-900">Posts</h1>
        <Link
          to="/AddPost"
          className="flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-500 active:translate-y-px"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" d="M12 5v14M5 12h14" />
          </svg>
          Add post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-slate-500">No posts yet.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {posts.map((post, i) => {
            const id = post._id || post.id || i;
            return (
              <article
                key={id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <Link
                  to={`/PostDetails/${id}`}
                  className="flex items-center gap-5"
                >
                  <img
                    src={post.file || "https://placehold.co/300x300"}
                    alt={post.title || "Untitled"}
                    className="h-32 w-32 flex-shrink-0 rounded-xl object-cover sm:h-36 sm:w-36"
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="mb-2 truncate text-lg font-semibold text-slate-900">
                      {post.title || "Untitled"}
                    </h2>
                    <p className="line-clamp-2 text-sm text-slate-600">
                      {post.content ||
                        post.description ||
                        "No content available."}
                    </p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Posts;