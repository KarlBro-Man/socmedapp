import { PostService } from "@/app/lib/services/post.service";
import prisma from "@/lib/prisma";
import { error } from "console";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
  const postService = new PostService();
  try {
    // Check if session exists
    const session = await getServerSession();
    const email = session?.user?.email;
    const name = session?.user?.name;

    if (!session || !email || !name) {
      return NextResponse.json(
        { message: "Unauthorized Request" },
        { status: 401 }
      );
    }

    const user = await prisma.users.findFirst({
      where: { username: session.user?.name, email: session.user?.email },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const userID = user.id;
    const data = await postService.generateInitialPosts(userID);

    return NextResponse.json(
      { message: "Successfully generated initial posts", data: data },
      { status: 200 }
    );
  } catch (e) {
    return NextResponse.json(
      { message: "Internal Server Error", error: e },
      { status: 500 }
    );
  }
}
