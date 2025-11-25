import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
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

      const response = await prisma.images.delete({ where: { id: id } });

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

  async getNextImageToPost(userId: number) {
    //const imageRepository = await getImageRepository();
    try {
      // const validateImages = await imageRepository.find({
      //   where: { user: { id: userId } },
      // });
      const validateImages = await prisma.images.findMany({
        where: { users: { id: userId } },
      });

      if (validateImages.length === 0) {
        console.log("No images lmao");
        return;
      }
      const images = await prisma.images.findMany({
        where: {
          userId: userId,
          lastGeneratedAt: null,
        },
        include: {
          users: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      console.log("Images null lastGeneratedAt: ", images);
      let imageToPost: any;

      if (images.length === 0) {
        // Images all have been posted. Move all images to next cycle
        console.log(
          "Images all have been posted. Move all images to next cycle"
        );
        // await imageRepository.update(
        //   { user: { id: userId } },
        //   { lastGeneratedAt: null }
        // );

        await prisma.images.updateMany({
          where: { users: { id: userId } },
          data: { lastGeneratedAt: null },
        });

        // Refetch all photos for the new cycle
        // const allPhotos = await imageRepository.find({
        //   where: { user: { id: userId } },
        //   order: {
        //     createdAt: "DESC",
        //   },
        // });
        const allPhotos = await prisma.images.findMany({
          where: { users: { id: userId } },
          orderBy: { createdAt: "desc" },
        });
        // Pick one randomly or sequentially
        imageToPost = allPhotos[0];
      } else {
        // Cycle still not done. Fetch last created
        console.log("Cycle still not done. Fetch last created");
        imageToPost = images[0];
      }

      // Update image to post
      // imageToPost.lastGeneratedAt = new Date();
      // await imageRepository.save(imageToPost);
      await prisma.images.update({
        where: { id: imageToPost.id },
        data: { lastGeneratedAt: new Date() },
      });

      return imageToPost;
    } catch (e) {
      console.error(e);
    }
  }
}
