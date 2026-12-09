import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
function PostDetails() {
const { id } = useParams();
const [postDetails, setPostDetails] = useState(null);
    useEffect(() => {
          const fetchPostDetails = async () => {
            try {
              const res = await fetch(
                `http://localhost:3000/pen/pages/getPage/${id}`,
              );
              if (!res.ok) throw new Error(`Server responded with ${res.status}`);
              const data = await res.json();
              console.log(data.page);
                setPostDetails(data.page);
            } catch (err) {
              console.error("Error fetching post details:", err);
            }
            };
            fetchPostDetails();
    }, []);

    if (!postDetails) {
      return (
        <div className="mx-auto max-w-3xl animate-pulse px-4 py-12">
          <div className="mb-6 h-4 w-24 rounded bg-slate-200" />
          <div className="mb-4 h-10 w-3/4 rounded bg-slate-200" />
          <div className="space-y-3">
            <div className="h-4 rounded bg-slate-200" />
            <div className="h-4 rounded bg-slate-200" />
            <div className="h-4 w-5/6 rounded bg-slate-200" />
          </div>
        </div>
      );
    }
 const content =
   postDetails.content || postDetails.body || postDetails.description;
  return (
    //  <div className="min-h-screen bg-slate-50">

    // <div>
    //   {postDetails && (
    //     <div>
    //       <h1>{postDetails.title || "Untitled"}</h1>
    //       <p>{postDetails.content || postDetails.body || postDetails.description}</p>
    //     </div>
    //   )}
    // </div>
    <div className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-4 py-12">
        <Link
          to="/posts"
          className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          ← Back to posts
        </Link>

        <h1 className="mb-3 text-4xl font-bold leading-tight text-slate-900">
          {postDetails.title || "Untitled"}
        </h1>

        
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {content ? (
            <p className="whitespace-pre-line text-lg leading-relaxed text-slate-700">
              {content}
            </p>
          ) : (
            <p className="text-slate-400">This post has no content yet.</p>
          )}
        </div>
      </article>
    </div>
  );
}
export default PostDetails;
