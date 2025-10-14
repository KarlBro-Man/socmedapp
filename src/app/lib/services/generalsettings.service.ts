import { error } from "console";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { userRepository } from "../repositories/user.repository";
import { generalSettingsRepository } from "../repositories/generalsettings.repository";
import { GeneralSetting } from "../database/models/GeneralSetting";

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
      const user = await userRepository.findOneBy({
        username: session.user?.name,
        email: session.user?.email,
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }
      const userId = user.id;
      // Search if general settings exists for user
      const dbSettings = await generalSettingsRepository.findOneBy({
        user: { id: userId },
      });

      if (dbSettings) {
        dbSettings.post_interval = details.postInterval;
        dbSettings.draft_quantity = details.draftQuantity;
        dbSettings.time_slot = details.timeSlot;
        dbSettings.smart_scheduling_opt = details.smartSchedulingOpt;
        dbSettings.notif_new_post = details.notifNewPost;
        dbSettings.notif_new_draft = details.notifNewDraft;
        dbSettings.notif_failed_post = details.notifFailedPost;
        dbSettings.user = user;
        const response = await generalSettingsRepository.save(dbSettings);

        return NextResponse.json(
          {
            message: "Successfully updated general settings",
            data: dbSettings,
          },
          { status: 200 }
        );
      }
      const generalSettings = new GeneralSetting();
      generalSettings.post_interval = details.postInterval;
      generalSettings.draft_quantity = details.draftQuantity;
      generalSettings.time_slot = details.timeSlot;
      generalSettings.smart_scheduling_opt = details.smartSchedulingOpt;
      generalSettings.notif_new_post = details.notifNewPost;
      generalSettings.notif_new_draft = details.notifNewDraft;
      generalSettings.notif_failed_post = details.notifFailedPost;
      generalSettings.user = user;

      const response = await generalSettingsRepository.save(generalSettings);

      return NextResponse.json(
        {
          message: "Successfully Added general settings",
          data: dbSettings,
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
      const user = await userRepository.findOneBy({
        username: session.user?.name,
        email: session.user?.email,
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }
      const userId = user.id;

      const response = await generalSettingsRepository.findOneBy({
        user: { id: userId },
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
