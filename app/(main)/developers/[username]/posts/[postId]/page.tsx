import { notFound } from "next/navigation";
import { getPostById } from "@/data/posts";

const PostDetail = async ({
  params,
}: {
  params: Promise<{ username: string; postId: string }>;
}) => {
  const { username, postId } = await params;
  const post = getPostById(postId);

  if (!post || post.username !== username) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-[#121212]">{post.title}</h1>
      <p className="mt-4 text-base leading-7 text-gray-600">
        {post.content}
      </p>
    </div>
  );
};

export default PostDetail;