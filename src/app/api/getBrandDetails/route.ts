import { BrandDetailsController } from "@/app/lib/controllers/branddetails.controller";

const brandDetailsController = new BrandDetailsController();

export async function GET() {
  return brandDetailsController.getBrandDetails();
}
