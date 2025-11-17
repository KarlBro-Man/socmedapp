import { UserService } from "@/app/lib/services/user.service";
export async function PATCH(req: Request) {
  const userService = new UserService();
  const response = await userService.doneOnboarding();
  return response;
}
