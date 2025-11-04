// src/app/lib/repositories/imageRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { Image } from "../database/models/Image";

// Lazy-initialize repository at runtime
export async function getImageRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(Image);
}
