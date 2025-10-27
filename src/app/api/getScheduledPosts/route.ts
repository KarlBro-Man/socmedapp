import { PostService } from "@/app/lib/services/post.service";
const postService = new PostService();
export async function GET() {
  return await postService.getScheduledPosts();
}
