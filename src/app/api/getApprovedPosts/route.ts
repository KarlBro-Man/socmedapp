import { PostController } from "@/app/lib/controllers/post.controller";
const postController = new PostController();
export async function GET() {
  return await postController.getApprovedPosts();
}
