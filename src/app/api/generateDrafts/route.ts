import { getUserRepository } from "@/app/lib/repositories/user.repository";
import { getCompanyDetailsRepository } from "@/app/lib/repositories/companydetails.repository";
import { chatModel } from "@/app/lib/chatModel/model";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";

export async function POST(req: Request) {
  const { topic, numVersions } = await req.json();
  const session = await getServerSession();

  // Validation for needed variables
  if (!session || !session.user?.name || !session.user.email) {
    return NextResponse.json(
      { message: "No session or user not logged in" },
      { status: 400 }
    );
  }

  try {
    // Searching for loggedin user
    const userRepository = await getUserRepository();
    const user = await userRepository.findOneBy({
      username: session?.user?.name,
      email: session.user.email,
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    const companyDetailsRepository = await getCompanyDetailsRepository();
    // Getting user company details -- change to user saved settings (For now maybe not yet?)
    const companydetails = await companyDetailsRepository.findOneBy({
      user: { id: user.id },
    });
    const details = companydetails?.details;

    const systemMessage = new SystemMessage(
      `You help business owners create LinkedIn posts. 
        Company: ${details || "N/A"}.

        Guidelines:
        - Tone: professional, approachable, positive.
        - Length: 80–150 words.
        - Style: clear, simple, LinkedIn-friendly.
        - Focus: highlight company value, updates, or announcements.
        - Add a light call-to-action if natural.
        - Skip hashtags/emojis unless user requests.`
    );

    // Loop through number of versions to create
    interface Post {
      content: string;
      id: number;
    }
    const results: Post[] = [];

    for (let i = 0; i < numVersions; i++) {
      console.log("Version ", i + 1);
      // Creating prompt for AI
      const messages = [systemMessage, new HumanMessage(`Topic: ${topic}`)];
      // Invoking the prompt
      const res = await chatModel.invoke(messages);
      const content = res.content as string;
      const post = { content: content, id: i + 1 };
      results.push(post);
      console.log(res.content);
    }

    // Return results of the loop for frontend
    return NextResponse.json(
      { message: "Post generated successfully", data: results },
      { status: 200 }
    );
  } catch (e) {
    return NextResponse.json(
      { message: "Internal Server Error", error: e },
      { status: 500 }
    );
  }
}
