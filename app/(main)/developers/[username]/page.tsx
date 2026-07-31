import { notFound } from "next/navigation";
import Link from "next/link";
import { getDeveloperByUsername } from "@/data/developers";
import { getPostsByUsername } from "@/data/posts";

const DeveloperProfile = async ({
  params,
}: {
  params: Promise<{ username: string }>;
}) => {
  const { username } = await params;
  const developer = getDeveloperByUsername(username);

  if (!developer) {
    notFound();
  }

  const posts = getPostsByUsername(username);

  return (
    <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        Developer profile
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#121212]">
        {developer.username}
      </h1>
      <h2 className="mt-3 text-xl text-gray-700">{developer.role}</h2>
      <p className="mt-4 text-base leading-7 text-gray-600">{developer.bio}</p>

      {posts.length > 0 && (
        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-[#121212]">Posts</h3>
          <ul className="mt-3 space-y-2">
            {posts.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/developers/${developer.username}/posts/${post.id}`}
                  className="text-[#223ebb] hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DeveloperProfile;