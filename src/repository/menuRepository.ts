import { AppDataSource } from "../config/data-source";
import { MenuItem } from "../entity/MenuItem";

export const menuRepository = AppDataSource.getRepository(MenuItem);