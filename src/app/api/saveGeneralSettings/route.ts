import { GeneralSettingsController } from "@/app/lib/controllers/generalsettings.controller";
const generalSettingsController = new GeneralSettingsController();
interface Details {
  postInterval: string;
  draftQuantity: string;
  timeSlot: string;
  smartSchedulingOpt: boolean;
  notifNewPost: boolean;
  notifFailedPost: boolean;
  notifNewDraft: boolean;
}

export async function POST(req: Request) {
  const {
    postInterval,
    draftQuantity,
    timeSlot,
    smartSchedulingOpt,
    notifNewPost,
    notifFailedPost,
    notifNewDraft,
  } = (await req.json()) as Details;

  const details = {
    postInterval,
    draftQuantity,
    timeSlot,
    smartSchedulingOpt,
    notifNewPost,
    notifFailedPost,
    notifNewDraft,
  };
  return generalSettingsController.saveGeneralSettings(details);
}
