import { getRepository } from "typeorm";
import { getDataSource } from "@/app/lib/config/data-source";
import { Image } from "../database/models/Image";

const dataSource = await getDataSource();

export const imageRepository = dataSource.getRepository(Image);
