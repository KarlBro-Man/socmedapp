import { getRepository } from "typeorm";
import { getDataSource } from "@/app/lib/config/data-source";
import { BrandDetails } from "../database/models/BrandDetails";

const dataSource = await getDataSource();

export const brandDetailsRepository = dataSource.getRepository(BrandDetails);
