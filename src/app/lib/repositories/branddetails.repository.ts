// src/app/lib/repositories/brandDetailsRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { BrandDetails } from "../database/models/BrandDetails";

export async function getBrandDetailsRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(BrandDetails);
}
