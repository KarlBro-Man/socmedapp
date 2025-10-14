import { GeneralSettingsController } from "@/app/lib/controllers/generalsettings.controller";

const generalSettingsController = new GeneralSettingsController();

export async function GET() {
  return generalSettingsController.getGeneralSettings();
}
