"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import axios from "axios";
import { Dialog, DialogHeader, DialogTitle, DialogContent } from "./ui/dialog";
import { useRouter } from "next/navigation"; // ✅ correct import
import { Label } from "./ui/label";
interface Form {
  tone: string;
  requiredWords: string;
  bannedWords: string;
  contentTypes: string[];
  postLength: string;
  hashtagPreferences: string[];
  customHashtags: string[];
  mentions: string[];
}
const GeneratePost = () => {
  const [content, setContent] = useState<string>();
  const [response, setResponse] = useState();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<Form>({
    tone: "",
    requiredWords: "",
    bannedWords: "",
    contentTypes: [],
    postLength: "",
    hashtagPreferences: [],
    customHashtags: [],
    mentions: [],
  });
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setForm((prev) => ({ ...prev, [name]: value }));
    console.log(form);
  };

  const handleTypeChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setForm((prev) => ({
        ...prev,
        contentTypes: [...prev.contentTypes, value],
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        contentTypes: prev.contentTypes.filter((item) => item !== value),
      }));
    }

    console.log(form);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("submitted");

    try {
      const response = await axios.post("/api/generatePost", {
        prompt: content,
      });

      console.log("Response: ", response.data.data);
      localStorage.setItem("generatedPost", JSON.stringify(response.data.data));

      // Redirect immediately after response
      router.push("/dashboard");
    } catch (error) {
      console.error("Error generating post:", error);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleGenerate}>
      <div className="mt-10 flex flex-col gap-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Tone & Voice</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div>
              <Label htmlFor="tone">How should your posts sound? </Label>
              <input
                type="text"
                id="tone"
                name="tone"
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Friendly, professional, playful, motivational, luxury, casual, authoritative, etc."
                value={form.tone}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="requiredWords">
                Any words/phrases you want to always include?
              </Label>
              <input
                type="text"
                id="requiredWords"
                name="requiredWords"
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                value={form.requiredWords}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="bannedWords">
                Any words/phrases you want to never use?
              </Label>
              <input
                type="text"
                id="bannedWords"
                name="bannedWords"
                className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                value={form.bannedWords}
                onChange={handleChange}
                required
              />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Content Types</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div>
              <Label htmlFor="contentTypes">
                What type of content do you want to create?{" "}
                <span className="text-gray-400">(Select all that apply)</span>
              </Label>
              <div className="flex flex-row items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  name="contentTypes"
                  value="sample"
                  checked={form.contentTypes.includes("sample")}
                  onChange={handleTypeChange}
                />
                <span>Sample</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
};

export default GeneratePost;
