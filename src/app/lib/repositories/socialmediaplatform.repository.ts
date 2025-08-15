import { getDataSource } from "@/app/lib/config/data-source";
import { SocialMediaPlatform } from "../database/models/SocialMediaPlatform";

const dataSource = await getDataSource();

export const socialmediaplatformRepository =
  dataSource.getRepository(SocialMediaPlatform);
