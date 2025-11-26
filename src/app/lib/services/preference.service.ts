import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";

interface Details {
  tone: string;
  length: string;
  contentFocus: string;
}

export class PreferenceService {
  async savePreferences(details: Details) {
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

      // Find existing preference data for user
      const userId = user.id;

      // const dbPreference = await preferenceRepository.findOneBy({
      //   user: { id: userId },
      // });
      const dbPreference = await prisma.preferences.findFirst({
        where: {
          users: { id: userId },
        },
      });

      // Apply update if already existing
      if (dbPreference) {
        const response = await prisma.preferences.update({
          where: { id: dbPreference.id },
          data: {
            tone: details.tone,
            length: details.length,
            content_focus: details.contentFocus,
            users: { connect: { id: user.id } },
          },
        });

        return NextResponse.json(
          { message: "Preferences Updated", data: response },
          { status: 200 }
        );
      }

      // Construct new preference data

      // Save
      const response = await prisma.preferences.create({
        data: {
          tone: details.tone,
          length: details.length,
          content_focus: details.contentFocus,
          users: { connect: { id: user.id } },
        },
      });

      return NextResponse.json(
        { message: "Preferences saved", data: response },
        { status: 201 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal server error", error: e },
        { status: 500 }
      );
    }
  }

  async getPreferences() {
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
      const response = await prisma.preferences.findFirst({
        where: { users: { id: userId } },
      });

      return NextResponse.json(
        { message: "Successfully retrieved preferences", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error", error: e },
        { status: 500 }
      );
    }
  }

  async getPreferencesByUserId(userId: number) {
    const preferences = await prisma.preferences.findFirst({
      where: {
        userId: userId,
      },
    });

    if (!preferences) {
      throw new Error("No Preferences");
    }

    return preferences;
  }
}
