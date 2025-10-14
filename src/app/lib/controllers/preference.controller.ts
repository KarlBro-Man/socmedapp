import { PreferenceService } from "../services/preference.service";
const preferenceService = new PreferenceService();

interface Details {
  tone: string;
  length: string;
  contentFocus: string;
}
export class PreferenceController {
  async savePreferences(details: Details) {
    return preferenceService.savePreferences(details);
  }

  async getPreferences() {
    return preferenceService.getPreferences();
  }
}
