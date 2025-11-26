import { NextResponse } from "next/server";
import { getPostRepository } from "../repositories/post.repository";
import { ScheduledPostDTO } from "../dtos/scheduledpost-request.dto";
import { Post, PostStatus } from "../database/models/Post";
import { User } from "../database/models/User";
import { getUserRepository } from "../repositories/user.repository";
import { getServerSession } from "next-auth";
import { error } from "console";
import { DraftPostDTO } from "../dtos/draftpost-request.dto";
import { In, IsNull, Not } from "typeorm";
import prisma from "@/lib/prisma";
import { posts_status_enum } from "@/generated/prisma/enums";
import { ImageService } from "./image.service";
import { BrandDetailsService } from "./branddetails.service";
import { PreferenceService } from "./preference.service";
import { generateLinkedInCaption } from "../utils/generateImageCaption";

export class PostService {
  async saveScheduledPost(scheduledPost: ScheduledPostDTO) {
    try {
      const session = await getServerSession();

      const email = session?.user?.email;
      const name = session?.user?.name;
      if (!session || !email || !name) {
        return NextResponse.json(
          { message: "Unauthorized Request" },
          { status: 401 }
        );
      }
      const userRepository = await getUserRepository();
      const user = await userRepository.findOneByOrFail({
        email: email,
        username: name,
      });

      const post = new Post();
      post.content = scheduledPost.content;
      post.status = scheduledPost.status;
      post.scheduled_at = scheduledPost.scheduledAt;
      post.social_media_platform = scheduledPost.socialMediaPlatform;
      post.user = user;
      const postRepository = await getPostRepository();
      const response = await postRepository.save(post);

      return NextResponse.json({ message: response }, { status: 201 });
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
    }
  }
  async getUserPosts(userId) {
    try {
      const postRepository = await getPostRepository();
      const posts = await postRepository.findBy({ user: userId });
      return NextResponse.json(
        { message: "Posts found", data: posts },
        { status: 201 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }

  async getDraftPosts() {
    try {
      const session = await getServerSession();

      const email = session?.user?.email;
      const name = session?.user?.name;
      if (!session || !email || !name) {
        return NextResponse.json(
          { message: "Unauthorized Request" },
          { status: 401 }
        );
      }
      const userRepository = await getUserRepository();
      const user = await userRepository.findOneByOrFail({
        email: email,
        username: name,
      });

      const userID = user.id;
      console.log("UserID: ", userID);
      const postRepository = await getPostRepository();
      const posts = await postRepository.find({
        where: {
          user: { id: userID },
          status: PostStatus.DRAFT,
        },
        select: {
          id: true,
          content: true,
          created_at: true,
        },
      });
      console.log("POSTS: ", posts);

      const formattedPosts = posts.map((post) => ({
        ...post,
        created_at: post.created_at
          ? new Date(post.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "", // fallback if created_at is undefined
      }));

      return NextResponse.json(
        { message: "Draft Posts found", data: formattedPosts },
        { status: 201 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }

  async getApprovedPosts() {
    try {
      const session = await getServerSession();

      const email = session?.user?.email;
      const name = session?.user?.name;
      if (!session || !email || !name) {
        return NextResponse.json(
          { message: "Unauthorized Request" },
          { status: 401 }
        );
      }
      const userRepository = await getUserRepository();
      const user = await userRepository.findOneByOrFail({
        email: email,
        username: name,
      });

      const userID = user.id;
      const postRepository = await getPostRepository();
      const posts = await postRepository.find({
        where: {
          user: { id: userID },
          status: PostStatus.APPROVED,
          scheduled_at: Not(IsNull()),
        },
        select: {
          id: true,
          content: true,
          created_at: true,
          scheduled_at: true,
          social_media_platform: true,
        },
      });
      console.log("POSTS bro: ", posts);

      const formattedPosts = posts.map((post) => ({
        ...post,
        created_at: post.created_at
          ? new Date(post.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "", // fallback if created_at is undefined
      }));

      return NextResponse.json(
        { message: "Approved Posts found", data: formattedPosts },
        { status: 201 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }

  async getScheduledPosts() {
    try {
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
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }

      const userID = user.id;
      console.log("break");
      const posts = await prisma.posts.findMany({
        where: {
          users: { id: userID },
          status: {
            in: [posts_status_enum.scheduled, posts_status_enum.draft],
          },
        },

        select: {
          id: true,
          content: true,
          created_at: true,
          scheduled_at: true,
          social_media_platform: true,
          status: true,
          image_url: true,
        },
      });
      console.log("SCHEDULED POSTS bro: ", posts);

      const formattedPosts = posts.map((post) => ({
        ...post,
        created_at: post.created_at
          ? new Date(post.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "", // fallback if created_at is undefined
      }));

      return NextResponse.json(
        { message: "Scheduled Posts found", data: formattedPosts },
        { status: 201 }
      );
    } catch (e) {
      console.error("🔥 Prisma error:", e);
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }

  async saveDraftPost(draftPost: DraftPostDTO) {
    try {
      const session = await getServerSession();

      const email = session?.user?.email;
      const name = session?.user?.name;

      if (!session || !email || !name) {
        return NextResponse.json(
          { message: "Unauthorized Request" },
          { status: 401 }
        );
      }

      if (!draftPost.content?.trim()) {
        return NextResponse.json(
          { message: "Post content cannot be empty" },
          { status: 400 }
        );
      }
      const userRepository = await getUserRepository();
      const user = await userRepository.findOneByOrFail({
        email: email,
        username: name,
      });

      const post = new Post();
      post.content = draftPost.content;
      post.status = PostStatus.DRAFT;
      post.user = user;

      console.log("post: ", post);
      const postRepository = await getPostRepository();
      const response = await postRepository.save(post);

      return NextResponse.json(
        { message: "Draft post saved successfully", data: response },
        { status: 201 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
    }
  }

  async approvePost(id: number, scheduledAt: Date) {
    try {
      const postRepository = await getPostRepository();
      const dbPost = await postRepository.findOneBy({ id });
      console.log("scheduledAt: ", scheduledAt);

      if (!dbPost) {
        return NextResponse.json(
          { message: "Post not found" },
          { status: 404 }
        );
      }

      dbPost.status = PostStatus.APPROVED;
      dbPost.scheduled_at = scheduledAt;
      const response = await postRepository.save(dbPost);

      return NextResponse.json(
        { message: "Post successfully approved", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
    }
  }

  async returnToDraft(id: number) {
    try {
      console.log("server id: ", id);

      const dbPost = await prisma.posts.findFirst({ where: { id: id } });

      if (!dbPost) {
        return NextResponse.json(
          { message: "Cannot find post" },
          { status: 404 }
        );
      }

      const response = await prisma.posts.update({
        where: { id: id },
        data: { status: posts_status_enum.draft },
      });

      return NextResponse.json(
        { message: "Post moved to draft", data: response },
        { status: 200 }
      );
    } catch (e: any) {
      return NextResponse.json(
        { message: "Internal server errorasd", error: e },
        { status: 500 }
      );
    }
  }

  async deletePost(id: number) {
    try {
      const response = await prisma.posts.delete({ where: { id: id } });

      return NextResponse.json(
        { message: "Post deleted successfully", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
    }
  }

  async generateInitialPosts(userId: number) {
    try {
      const imageService = new ImageService();
      const brandDetailsService = new BrandDetailsService();
      const preferencesService = new PreferenceService();
      const images = await imageService.getInitialImagesToPost(userId);
      const details = await brandDetailsService.getBrandDetailsByUserId(userId);
      let companyContext: any = null;
      if (!details) {
        companyContext;
      } else {
        companyContext = {
          name: details.business_name,
          audience: details.audience,
          industry: details.industry,
        };
      }
      const preferences = await preferencesService.getPreferencesByUserId(
        userId
      );
      let companyPreferences: any = null;
      if (!preferences) {
        companyPreferences;
      } else {
        companyPreferences = {
          tone: preferences.tone,
          content_focus: preferences.content_focus,
          length: preferences.length,
        };
      }
      for (const image of images) {
        const caption = await generateLinkedInCaption(
          image.url,
          companyContext,
          companyPreferences
        );

        // 1️⃣ Find the latest scheduled post
        const lastPost = await prisma.posts.findFirst({
          where: { users: { id: userId } },
          orderBy: { scheduled_at: "desc" },
        });
        // 2️⃣ Determine next scheduled_at
        let nextScheduledAt: Date;
        if (lastPost && lastPost.scheduled_at) {
          // one day after the latest
          nextScheduledAt = new Date(lastPost.scheduled_at);
          nextScheduledAt.setDate(nextScheduledAt.getDate() + 1);
        } else {
          // if no post exists yet, start today
          nextScheduledAt = new Date();
        }

        await prisma.posts.create({
          data: {
            content: caption,
            status: "scheduled",
            image_url: image.url,
            users: { connect: { id: userId } },
            scheduled_at: nextScheduledAt,
          },
        });
      }

      return "Initial posts created";
    } catch (e) {
      throw e;
    }
  }
}
