import { PreferenceController } from "@/app/lib/controllers/preference.controller";

const preferenceController = new PreferenceController();
export async function GET() {
  return preferenceController.getPreferences();
}
