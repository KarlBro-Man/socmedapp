"use client";

import React, { useEffect, useState } from "react";
import { H1 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useSession } from "next-auth/react";
import SubmittedDialog from "./SubmittedDialog";
import axios from "axios";

const page = () => {
  const session = useSession();
  const [content, setContent] = useState<any>();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    console.log(content);

    const requestBody = {
      content: content,
      status: "pending",
      scheduledAt: new Date(),
      socialMediaPlatform: "linkedin",
    };
    const response = await axios.post("/api/savePost", requestBody);

    console.log(response);
  };

  useEffect(() => {
    const data = localStorage.getItem("generatedPost");
    setContent(data?.replace(/\\n/g, "\n"));

    // return () => {
    //   localStorage.setItem("generatedPost", "");
    // };
  }, []);

  return (
    <form onSubmit={handleFormSubmit} id="savePostForm">
      <div className="mt-10 flex flex-row gap-6 h-144">
        <Card className="flex flex-col min-h-full w-5/7 relative">
          <CardHeader>
            <CardTitle>Content Area</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="flex flex-col h-full w-full gap-3">
              <Label htmlFor="content">Text Content</Label>
              <Textarea
                placeholder="Type your content here."
                id="content"
                className="flex-grow"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-row justify-between">
            <ToggleGroup variant="outline" type="single">
              <ToggleGroupItem value="a" className="px-5">
                Now
              </ToggleGroupItem>
              <ToggleGroupItem value="b" className="px-5">
                Schedule
              </ToggleGroupItem>
            </ToggleGroup>
            <SubmittedDialog>
              <Button type="button">Post</Button>
            </SubmittedDialog>
          </CardFooter>
        </Card>
        <Card className="flex w-2/7">
          <CardHeader>
            <CardTitle>Select Accounts to Post to:</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </form>
  );
};

export default page;
