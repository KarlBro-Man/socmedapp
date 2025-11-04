// src/app/lib/repositories/companyDetailsRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { CompanyDetails } from "../database/models/CompanyDetails";

// Export an async function to get the repository at runtime
export async function getCompanyDetailsRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(CompanyDetails);
}
