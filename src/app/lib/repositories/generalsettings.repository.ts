import { getRepository } from "typeorm";
import { getDataSource } from "@/app/lib/config/data-source";
import { GeneralSetting } from "../database/models/GeneralSetting";

const dataSource = await getDataSource();

export const generalSettingsRepository =
  dataSource.getRepository(GeneralSetting);
