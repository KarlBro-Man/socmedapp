import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { posts_status_enum } from "@/generated/prisma/enums";

export async function PATCH(req) {
  const { id } = await req.json();

  try {
    const post = await prisma.posts.findFirst({ where: { id: id } });

    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    const response = await prisma.posts.update({
      where: { id: id },
      data: { status: posts_status_enum.scheduled },
    });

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
