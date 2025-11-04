import { getUserRepository } from "@/app/lib/repositories/user.repository";
import { getCompanyDetailsRepository } from "@/app/lib/repositories/companydetails.repository";
import { chatModel } from "@/app/lib/chatModel/model";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  console.log("function starting");
  const session = await getServerSession();
  if (!session || !session.user?.name || !session.user.email) {
    return NextResponse.json(
      { message: "No session or user not logged in" },
      { status: 400 }
    );
  }
  const userRepository = await getUserRepository();
  const user = await userRepository.findOneBy({
    username: session?.user?.name,
    email: session.user.email,
    // username: "Boopbeep Doobap",
    // email: "hahaha102301@gmail.com",
  });

  console.log("user generating");

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }
  const companyDetailsRepository = await getCompanyDetailsRepository();
  const companydetails = await companyDetailsRepository.findOneBy({
    user: { id: user.id },
  });

  console.log("company details");

  const details = companydetails?.details;
  console.log("details: ", details);

  const messages = [
    new SystemMessage(
      "The prompter is a business owner who wants to generate posts in LinkedIn to market their company. Their company details is: " +
        details +
        ". Generate them LinkedIn post based on the specification on their prompt"
    ),
    new HumanMessage(prompt),
  ];

  console.log("messages");

  const chatResponse = (await chatModel.invoke(messages)).content;
  return NextResponse.json(
    { message: "Post generated successfully", data: chatResponse },
    { status: 200 }
  );
}
