import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import dotenv from "dotenv";
dotenv.config();

const key = process.env.OPENAI_API_KEY!;
export const chatModel = new ChatOpenAI({ model: "gpt-4", apiKey: key });

const messages = [
  new SystemMessage("Translate the following from English into Italian"),
  new HumanMessage("hi!"),
];
