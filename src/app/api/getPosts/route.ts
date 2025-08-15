import { PostController } from "@/app/lib/controllers/post.controller";
const postController = new PostController();
export async function POST(req) {
  const { userId } = req.json();
  return await postController.getUserPosts(userId);
}
