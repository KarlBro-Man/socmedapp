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
import { useRouter } from "next/navigation";
import axios from "axios";

const Page = () => {
  const router = useRouter();
  const [brandName, setBrandName] = useState<string>("");
  const [industry, setIndustry] = useState<string>("");
  const [audience, setAudience] = useState<string>("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit");
    const data = {
      brandName,
      industry,
      audience,
    };
    console.log(data);
    const response = await axios.post("/api/saveBrandDetails", data);

    console.log("Response: ", response.data);
    router.push("/onboarding/preference");
  };
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="flex flex-col w-[985px] h-[589px] p-16">
        <CardHeader>
          <CardTitle>
            <H1>Tell us about your brand</H1>
          </CardTitle>
          <CardDescription>
            <Lead>
              This helps us create posts that fit your brand and audience.
            </Lead>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            className="flex flex-col gap-6"
            id="brandForm"
            onSubmit={handleSubmit}
          >
            {/* Business Name Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="brandName">
                <Large>What’s the name of your business/brand?</Large>
              </label>
              <input
                onChange={(e) => setBrandName(e.target.value)}
                id="brandName"
                type="text"
                placeholder="e.g. Acme Co."
                className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background 
                           file:border-0 file:bg-transparent file:text-sm file:font-medium 
                           placeholder:text-muted-foreground 
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            {/* Industry Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="industry">
                <Large>What industry are you in?</Large>
              </label>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger id="industry" className="w-[300px]">
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tech">Technology</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="food">Food & Beverage</SelectItem>
                  <SelectItem value="health">Health & Wellness</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Target Audience Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="targetAudience">
                <Large>Who is your target audience?</Large>
              </label>
              <Select value={audience} onValueChange={setAudience}>
                <SelectTrigger id="targetAudience" className="w-[300px]">
                  <SelectValue placeholder="Select your audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="genz">Gen Z (18–24)</SelectItem>
                  <SelectItem value="millennials">
                    Millennials (25–40)
                  </SelectItem>
                  <SelectItem value="genx">Gen X (41–56)</SelectItem>
                  <SelectItem value="boomers">Baby Boomers (57+)</SelectItem>
                  <SelectItem value="business">Businesses / B2B</SelectItem>
                  <SelectItem value="all">General Audience</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex flex-row items-center justify-between">
          <Muted>You can update these details anytime in Settings.</Muted>
          <Button type="submit" form="brandForm">
            Next
            {/* <Link href="/onboarding/preference">Next</Link> */}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Page;
