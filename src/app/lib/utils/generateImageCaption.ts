import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function generateLinkedInCaption(
  imageUrl: string,
  companyContext: object,
  companyPreferences: object
) {
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: `The prompter is a business owner who wants to generate LinkedIn posts to market their company.
Company details: ${JSON.stringify(companyContext)}
Preferences: ${JSON.stringify(companyPreferences)}
Generate a LinkedIn caption based on this image:`,
          },
          {
            type: "input_image",
            image_url: imageUrl,
            detail: "high", // <-- Required field
          },
        ],
      },
    ],
  });

  console.log("Response from new branch: ", response.output_text);
  return response.output_text;
}
