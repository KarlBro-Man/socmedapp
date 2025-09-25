import { PreferenceController } from "@/app/lib/controllers/preference.controller";
const preferenceController = new PreferenceController();
interface Details {
  tone: string;
  length: string;
  contentFocus: string;
}
export async function POST(req: Request) {
  const { tone, length, contentFocus } = (await req.json()) as Details;

  const details = {
    tone,
    length,
    contentFocus,
  };
  return preferenceController.savePreferences(details);
}
