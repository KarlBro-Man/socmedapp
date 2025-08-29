"use client";

import React, { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import axios from "axios";
import { Dialog, DialogHeader, DialogTitle, DialogContent } from "./ui/dialog";
import { useRouter } from "next/navigation"; // ✅ correct import
const GeneratePost = () => {
  const [content, setContent] = useState<string>();
  const [response, setResponse] = useState();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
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
    <form
      onSubmit={handleGenerate}
      className="flex flex-row pt-10 gap-6 w-full h-144"
    >
      <Card className="flex w-5/7">
        <CardHeader>
          What kind of post do you want to post today for your business?
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Type your content here."
            id="content"
            className="flex h-56    "
            onChange={(e) => setContent(e.target.value)}
          />
        </CardContent>
        <CardFooter>
          <Button type="submit">Create Post</Button>
        </CardFooter>
      </Card>
      <Dialog open={loading}>
        <DialogContent className="flex flex-col items-center justify-center gap-4">
          <DialogHeader>
            <DialogTitle>Generating your post...</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-500">Please wait a moment.</p>
        </DialogContent>
      </Dialog>
    </form>
  );
};

export default GeneratePost;
