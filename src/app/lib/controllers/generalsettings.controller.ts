import { GeneralSettingsService } from "../services/generalsettings.service";

const generalSettingsService = new GeneralSettingsService();

interface Details {
  postInterval: string;
  draftQuantity: string;
  timeSlot: string;
  smartSchedulingOpt: boolean;
  notifNewPost: boolean;
  notifFailedPost: boolean;
  notifNewDraft: boolean;
}

export class GeneralSettingsController {
  async saveGeneralSettings(details: Details) {
    return generalSettingsService.saveGeneralSettings(details);
  }

  async getGeneralSettings() {
    return generalSettingsService.getGeneralSettings();
  }
}
