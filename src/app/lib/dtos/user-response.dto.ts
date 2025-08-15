import { User } from "../database/models/User";

export class UserResponseDTO {
  id?: number;
  emailaddy?: string;
  username?: string;

  constructor(user: User) {
    this.id = user.id;
    this.emailaddy = user.email;
    this.username = user.username;
  }
}
