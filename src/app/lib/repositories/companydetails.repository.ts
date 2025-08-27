import { getRepository } from "typeorm";
import { getDataSource } from "@/app/lib/config/data-source";
import { CompanyDetails } from "../database/models/CompanyDetails";

const dataSource = await getDataSource();

export const companyDetailsRepository =
  dataSource.getRepository(CompanyDetails);
