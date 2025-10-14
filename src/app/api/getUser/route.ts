import { UserController } from "@/app/lib/controllers/user.controller";

const userController = new UserController();
export async function GET() {
  return userController.findById();
}
