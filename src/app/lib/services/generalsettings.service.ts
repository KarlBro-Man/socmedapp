import { error } from "console";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

interface Details {
  postInterval: string;
  draftQuantity: string;
  timeSlot: string;
  smartSchedulingOpt: boolean;
  notifNewPost: boolean;
  notifFailedPost: boolean;
  notifNewDraft: boolean;
}

export class GeneralSettingsService {
  async saveGeneralSettings(details: Details) {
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
      // Search if general settings exists for user
      // const dbSettings = await generalSettingsRepository.findOneBy({
      //   user: { id: userId },
      // });
      const dbSettings = await prisma.general_settings.findFirst({
        where: {
          users: { id: userId },
        },
      });

      if (dbSettings) {
        const [hours, minutes, seconds = 0] = details.timeSlot
          .split(":")
          .map(Number);
        const date = new Date();
        date.setHours(hours, minutes, seconds || 0, 0);
        // const response = await generalSettingsRepository.save(dbSettings);
        const response = await prisma.general_settings.update({
          where: { id: dbSettings.id },
          data: {
            post_interval: details.postInterval,
            draft_quantity: details.draftQuantity,
            time_slot: date,
            smart_scheduling_opt: details.smartSchedulingOpt,
            notif_new_post: details.notifNewPost,
            notif_new_draft: details.notifNewDraft,
            notif_failed_post: details.notifFailedPost,
            users: { connect: { id: userId } },
          },
        });

        return NextResponse.json(
          {
            message: "Successfully updated general settings",
            data: response,
          },
          { status: 200 }
        );
      }

      const [hours, minutes, seconds = 0] = details.timeSlot
        .split(":")
        .map(Number);
      const date = new Date();
      date.setHours(hours, minutes, seconds || 0, 0);

      // const response = await generalSettingsRepository.save(generalSettings);
      const response = await prisma.general_settings.create({
        data: {
          post_interval: details.postInterval,
          draft_quantity: details.draftQuantity,
          time_slot: date,
          smart_scheduling_opt: details.smartSchedulingOpt,
          notif_new_post: details.notifNewPost,
          notif_new_draft: details.notifNewDraft,
          notif_failed_post: details.notifFailedPost,
          users: { connect: { id: userId } },
        },
      });

      return NextResponse.json(
        {
          message: "Successfully Added general settings",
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

  async getGeneralSettings() {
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

      // const response = await generalSettingsRepository.findOneBy({
      //   user: { id: userId },
      // });
      const response = await prisma.general_settings.findFirst({
        where: { users: { id: userId } },
      });

      return NextResponse.json(
        { message: "Successfully retrieved general settings", data: response },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error", error: e },
        { status: 500 }
      );
    }
  }
}
