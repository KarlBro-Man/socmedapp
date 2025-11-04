// src/app/lib/repositories/generalSettingsRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { GeneralSetting } from "../database/models/GeneralSetting";

// Export an async function that returns the repository at runtime
export async function getGeneralSettingsRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(GeneralSetting);
}
