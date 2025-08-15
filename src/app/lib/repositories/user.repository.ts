import { getDataSource } from "@/app/lib/config/data-source";
import { User } from "../database/models/User";

const dataSource = await getDataSource();

export const userRepository = dataSource.getRepository(User);
