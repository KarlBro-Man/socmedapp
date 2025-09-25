import { brandDetailsRepository } from "../repositories/branddetails.repository";

interface Details {
  brandName: string;
  industry: string;
  audience: string;
}

export class BrandDetailsService {
  async saveBrandDetails(details: Details) {}
}
