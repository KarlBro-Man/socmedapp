"use client";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { H1, Large, Lead, Muted } from "@/components/ui/Typography";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

const Page = () => {
  const [tone, setTone] = useState<string>();
  const [length, setLength] = useState<string>();
  const [contentFocus, setContentFocus] = useState<string[]>([]);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      tone,
      length,
      contentFocus: contentFocus.toString(),
    };

    const response = await axios.post("/api/savePreferences", data);
    const doneOnboarding = await axios.patch("/api/doneOnboarding");
    console.log(doneOnboarding.data);
    console.log(response);
    console.log("Submit");
    router.push("/onboarding/images");
  };

  const handleCheckBox = (value: string) => {
    setContentFocus((prev) => {
      if (prev.includes(value)) {
        // Value is already checked. Must uncheck and remove
        return prev.filter((item) => item !== value);
      } else if (prev.length < 2) {
        // Value not checked. Must add
        // Previous is less than 2, add
        return [...prev, value];
      } else {
        // Previous is more than 2. Dont do anything
        return prev;
      }
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="flex flex-col w-[985px] h-fit p-16">
        <CardHeader>
          <CardTitle>
            <H1>What’s your content style?</H1>
          </CardTitle>
          <CardDescription>
            <Lead>
              Pick your preferences so posts feel like they’re written by you.
            </Lead>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            className="flex flex-col gap-6"
            id="preferenceForm"
            onSubmit={handleSubmit}
          >
            {/* Tone Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="tone">
                <Large>What tone do you want your posts to have?</Large>
              </label>
              <input
                onChange={(e) => setTone(e.target.value)}
                id="tone"
                type="text"
                placeholder="e.g. Professional, Friendly, Witty"
                className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm 
               placeholder:text-muted-foreground 
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            {/* Post Length Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="length">
                <Large>How long should your posts usually be?</Large>
              </label>
              <Select value={length} onValueChange={setLength}>
                <SelectTrigger id="length" className="w-[300px]">
                  <SelectValue placeholder="Select length" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Short (1–2 sentences)</SelectItem>
                  <SelectItem value="medium">
                    Medium (1–2 paragraphs)
                  </SelectItem>
                  <SelectItem value="long">Long-form (blog-style)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Content Focus Field */}
            <div className="flex flex-col gap-2">
              <label>
                <Large>
                  What type of content do you want to focus on? (choose up to 2)
                </Large>
              </label>

              <div className="flex flex-col gap-2">
                {[
                  { id: "educational", label: "Educational / Tips" },
                  { id: "promotional", label: "Promotional / Offers" },
                  {
                    id: "storytelling",
                    label: "Storytelling / Behind-the-scenes",
                  },
                  { id: "industry", label: "Industry News / Trends" },
                  { id: "engagement", label: "Engagement (polls, questions)" },
                ].map((option) => (
                  <div key={option.id} className="flex items-center gap-2">
                    <input
                      onChange={() => handleCheckBox(option.id)}
                      checked={contentFocus.includes(option.id)}
                      type="checkbox"
                      id={option.id}
                      name="content"
                      value={option.id}
                      className="h-4 w-4 rounded border-gray-300 text-primary 
                     focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    />
                    <label htmlFor={option.id} className="text-sm">
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground">
                You can select up to 2 options.
              </p>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex flex-row items-center justify-between">
          <Muted>You can update these details anytime in Settings.</Muted>
          <div className="flex gap-2">
            <Link href="/onboarding/brand">
              <Button className="cursor-pointer">Back</Button>
            </Link>
            <Button
              type="submit"
              form="preferenceForm"
              className="cursor-pointer"
            >
              Next
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Page;
