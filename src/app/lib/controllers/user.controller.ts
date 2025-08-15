import { NextRequest } from "next/server";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
  async getUsers() {
    return userService.getUsers();
  }

  async deleteAllUsers() {
    return userService.deleteAllUsers();
  }

  async findByNameAndEmail(name, email) {
    return await userService.findByNameAndEmail(name, email);
  }

  async findById(id) {
    return await userService.findById(id);
  }
}
