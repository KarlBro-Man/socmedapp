import { PostStatus } from "@/app/lib/database/models/Post";
import { getPostRepository } from "@/app/lib/repositories/post.repository";
import { error } from "console";
import { NextResponse } from "next/server";

export async function PATCH(req) {
  const { id } = await req.json();

  try {
    const postRepository = await getPostRepository();
    const post = await postRepository.findOne({ where: { id: id } });

    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    post.status = PostStatus.SCHEDULED;

    const response = await postRepository.save(post);

    return NextResponse.json(
      { message: "Post rescheduled successfully", data: response },
      { status: 200 }
    );
  } catch (e) {
    return NextResponse.json(
      { message: "Internal Server Error", error: e },
      { status: 500 }
    );
  }
}
