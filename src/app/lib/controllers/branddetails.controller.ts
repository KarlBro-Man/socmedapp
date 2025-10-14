import { BrandDetailsService } from "../services/branddetails.service";
const brandDetailsService = new BrandDetailsService();

interface Details {
  brandName: string;
  industry: string;
  audience: string;
}
export class BrandDetailsController {
  async saveBrandDetails(details: Details) {
    return brandDetailsService.saveBrandDetails(details);
  }

  async getBrandDetails() {
    return brandDetailsService.getBrandDetails();
  }
}
