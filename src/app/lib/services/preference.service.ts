import { NextResponse } from "next/server";
import { getPreferenceRepository } from "../repositories/preference.repository";
import { Preference } from "../database/models/Preference";
import { getServerSession } from "next-auth";
import { getUserRepository } from "../repositories/user.repository";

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
      const userRepository = await getUserRepository();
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

      // Find existing preference data for user
      const userId = user.id;
      const preferenceRepository = await getPreferenceRepository();
      const dbPreference = await preferenceRepository.findOneBy({
        user: { id: userId },
      });

      // Apply update if already existing
      if (dbPreference) {
        dbPreference.tone = details.tone;
        dbPreference.length = details.length;
        dbPreference.content_focus = details.contentFocus;
        dbPreference.user = user;

        const response = await preferenceRepository.save(dbPreference);

        return NextResponse.json(
          { message: "Preferences Updated", data: response },
          { status: 200 }
        );
      }

      // Construct new preference data
      const preferences = new Preference();
      preferences.tone = details.tone;
      preferences.length = details.length;
      preferences.content_focus = details.contentFocus;
      preferences.user = user;

      // Save
      const response = await preferenceRepository.save(preferences);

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
      const userRepository = await getUserRepository();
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
      const preferenceRepository = await getPreferenceRepository();
      const response = await preferenceRepository.findOneBy({
        user: { id: userId },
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
}
