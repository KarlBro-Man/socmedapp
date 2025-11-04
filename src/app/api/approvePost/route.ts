import { PostController } from "@/app/lib/controllers/post.controller";
import { NextResponse } from "next/server";

export async function PATCH(req) {
  const postController = new PostController();
  const { postId, scheduledAt } = await req.json();
  if (!postId || !scheduledAt) {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 }
    );
  }
  return postController.approvePost(postId, scheduledAt);
}
