import { userRepository } from "../repositories/user.repository";
import { User } from "../database/models/User";
import { UserResponseDTO } from "../dtos/user-response.dto";

export class UserService {
  async getUsers() {
    const users = userRepository.find();

    return (await users).map((user) => new UserResponseDTO(user));
  }

  async deleteAllUsers() {
    return userRepository.deleteAll();
  }

  async findByNameAndEmail(name, email) {
    const user = await userRepository.findOneBy({
      username: name,
      email: email,
    });

    if (!user) {
      return;
    }

    return user;
  }

  async findById(id) {
    const user = await userRepository.findOneByOrFail({ id: id });
    return user;
  }
}
