import { PostController } from "@/app/lib/controllers/post.controller";

const postController = new PostController();

export async function PATCH(req) {
  const { id } = await req.json();
  return await postController.returnToDraft(id);
}
