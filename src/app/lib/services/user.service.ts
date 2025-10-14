import { userRepository } from "../repositories/user.repository";
import { User } from "../database/models/User";
import { UserResponseDTO } from "../dtos/user-response.dto";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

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

  async findById() {
    // Validate if session is existing
    const session = await getServerSession();
    if (!session || !session.user?.name || !session.user?.email) {
      return NextResponse.json(
        { message: "No session testingers" },
        { status: 400 }
      );
    }
    try {
      // Validate if user exists
      const user = await userRepository.findOneBy({
        username: session.user?.name,
        email: session.user?.email,
      });
      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { message: "Successfully retrieved user details", data: user },
        { status: 200 }
      );
    } catch (e) {
      return NextResponse.json(
        { message: "Internal Server Error", error: e },
        { status: 500 }
      );
    }
  }
}
