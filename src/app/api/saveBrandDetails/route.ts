import { BrandDetailsController } from "@/app/lib/controllers/branddetails.controller";
const brandDetailsController = new BrandDetailsController();
interface Details {
  brandName: string;
  industry: string;
  audience: string;
}
export async function POST(req: Request) {
  const { brandName, industry, audience } = (await req.json()) as Details;

  const details = {
    brandName,
    industry,
    audience,
  };
  return brandDetailsController.saveBrandDetails(details);
}
