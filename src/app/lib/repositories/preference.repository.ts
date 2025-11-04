// src/app/lib/repositories/preferenceRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { Preference } from "../database/models/Preference";

// Lazy-initialize repository at runtime
export async function getPreferenceRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(Preference);
}
