import { getRepository } from "typeorm";
import { getDataSource } from "@/app/lib/config/data-source";
import { Post } from "../database/models/Post";

const dataSource = await getDataSource();

export const postRepository = dataSource.getRepository(Post);
