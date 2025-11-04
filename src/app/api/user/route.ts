import { getDataSource } from "@/app/lib/config/data-source";
import { User } from "@/app/lib/database/models/User";
import { NextRequest, NextResponse } from "next/server";
import { getUserRepository } from "@/app/lib/repositories/user.repository";
import { UserController } from "@/app/lib/controllers/user.controller";
import { Code } from "typeorm";

const userController = new UserController();

export async function GET() {
  const users = await userController.getUsers();

  return NextResponse.json(users);
}
export async function POST(req: NextRequest) {
  const dataSource = await getDataSource();

  const user = new User();
  user.email = "email@email.com";

  const response = await dataSource.manager.save(user);

  return NextResponse.json({ response: response });
}

export async function DELETE(req: NextRequest) {
  return NextResponse.json({
    message: "Successfully deleted",
    response: userController.deleteAllUsers(),
  });
}
