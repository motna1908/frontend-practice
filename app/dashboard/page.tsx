// app/dashboard/page.tsx
import Link from "next/link";
import PostCard from "../components/PostCard";

// Define Post type
type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default async function Dashboard() {
  const BASE_API = "https://jsonplaceholder.typicode.com/";
  let posts: Post[] = [];

  try {
    const res = await fetch(`${BASE_API}posts`);
    posts = await res.json();
  } catch (error) {
    console.error("Failed to load posts:", error);
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Welcome to Dashboard</h2>

      {posts.length > 0 ? (
        <div className="grid grid-cols-4 gap-4">
          {posts.map((post) => (
            <Link href={`/dashboard/blog/${post.id}`} key={post.id}>
              <PostCard
                userId={post.userId}
                id={post.id}
                title={post.title}
                body={post.body}
              />
            </Link>
          ))}
        </div>
      ) : (
        <p>No posts available.</p>
      )}
    </div>
  );
}
