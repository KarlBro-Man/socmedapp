import { PostController } from "@/app/lib/controllers/post.controller";
import { NextResponse } from "next/server";
const postController = new PostController();

export async function DELETE(req) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 }
    );
  }

  return await postController.deletePost(id);
}
