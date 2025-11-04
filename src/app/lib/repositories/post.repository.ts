// src/app/lib/repositories/postRepository.ts
import { getDataSource } from "@/app/lib/config/data-source";
import { Post } from "../database/models/Post";

// Lazy-initialize repository at runtime
export async function getPostRepository() {
  const dataSource = await getDataSource();
  return dataSource.getRepository(Post);
}
