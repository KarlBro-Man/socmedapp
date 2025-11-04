// src/app/lib/repositories/socialMediaPlatformRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { SocialMediaPlatform } from "../database/models/SocialMediaPlatform";

// Lazy-initialize repository at runtime
export async function getSocialMediaPlatformRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(SocialMediaPlatform);
}
