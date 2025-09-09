import { CompanyDetailsService } from "../services/companydetails.service";
const companyDetailsService = new CompanyDetailsService();
export class CompanyDetailsController {
  async saveCompanyDetails(details: any) {
    return companyDetailsService.saveCompanyDetails(details);
  }
}
