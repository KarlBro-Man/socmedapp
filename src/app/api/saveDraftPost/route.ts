import { ScheduledPostDTO } from "@/app/lib/dtos/scheduledpost-request.dto";
import { PostController } from "@/app/lib/controllers/post.controller";
import { DraftPostDTO } from "@/app/lib/dtos/draftpost-request.dto";

export async function POST(req) {
  const { content } = await req.json();
  console.log("Content: ", content);

  const draftPost = new DraftPostDTO(content);

  const postController = new PostController();

  return postController.saveDraftPost(draftPost);
}
