import { PostController } from "@/app/lib/controllers/post.controller";
import { NextResponse } from "next/server";

const postController = new PostController();
export async function PATCH(req) {
  const { postId } = await req.json();
  if (!postId) {
    return NextResponse.json({ message: "No postId" }, { status: 400 });
  }
  return postController.approvePost(postId);
}
