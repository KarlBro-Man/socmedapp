import { ScheduledPostDTO } from "@/app/lib/dtos/scheduledpost-request.dto";
import { NextResponse } from "next/server";
import { PostController } from "@/app/lib/controllers/post.controller";
export async function POST(req) {
  const { content, status, scheduledAt, socialMediaPlatform } =
    await req.json();

  const scheduledPost = new ScheduledPostDTO(
    content,
    status,
    scheduledAt,
    socialMediaPlatform
  );

  const postController = new PostController();

  return postController.saveScheduledPost(scheduledPost);
}
