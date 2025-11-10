import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { getUserRepository } from "../repositories/user.repository";
import { getImageRepository } from "../repositories/image.repository";
import prisma from "@/lib/prisma";

export class ImageService {
  async getImages() {
    // Validate if session is existing
    const session = await getServerSession();
    if (!session || !session.user?.name || !session.user?.email) {
      return NextResponse.json(
        { message: "No session testingers" },
        { status: 400 }
      );
    }

    try {
      // Validate if user exists
      // const userRepository = await getUserRepository();
      // const user = await userRepository.findOneBy({
      //   username: session.user?.name,
      //   email: session.user?.email,
      // });
      const user = await prisma.users.findFirst({
        where: { username: session.user?.name, email: session.user?.email },
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }
      const userId = user.id;

      // const imageRepository = await getImageRepository();
      // const response = await imageRepository.find({
      //   where: { user: { id: userId } },
      // });

      const response = await prisma.images.findMany({
        where: { users: { id: userId } },
      });

      return NextResponse.json(
        {
          message: "Successfully retrieved images",
          data: response,
        },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }

  async deleteImage(id: number) {
    try {
      // Validate if session is existing
      const session = await getServerSession();
      if (!session || !session.user?.name || !session.user?.email) {
        return NextResponse.json(
          { message: "No session testingers" },
          { status: 400 }
        );
      }

      const imageRepository = await getImageRepository();
      const response = await imageRepository.delete(id);

      return NextResponse.json(
        { message: "Successfully deleted image", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }
}
