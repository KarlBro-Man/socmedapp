import { getRepository } from "typeorm";
import { getDataSource } from "@/app/lib/config/data-source";
import { Preference } from "../database/models/Preference";

const dataSource = await getDataSource();

export const preferenceRepository = dataSource.getRepository(Preference);
