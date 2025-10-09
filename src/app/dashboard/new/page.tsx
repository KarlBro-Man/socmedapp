"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CardLabel, Large, P } from "@/components/ui/Typography";
import axios from "axios";
import Preview from "@/components/Preview";
import { Results } from "@/components/Results";
import Link from "next/link";

interface Post {
  content: string;
  id: number;
}

const Page = () => {
  const [topic, setTopic] = useState("");
  const [numVersions, setNumVersions] = useState("1");
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    console.log({
      topic,
      numVersions,
      file,
    });

    try {
      const response = await axios.post("/api/generateDrafts", {
        topic: topic,
        numVersions: numVersions,
      });

      console.log("Response: ", response.data);

      setResults(response.data.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col min-h-full pt-[32px] px-[32px]">
        <Large>Create New Post</Large>
        <div className="flex flex-row w-full h-full gap-6">
          <Card className="flex flex-col border w-1/3 px-[24px] ">
            <CardLabel>Tell Us About Your Post</CardLabel>
            <form
              className="flex flex-col gap-4 flex-1"
              onSubmit={handleSubmit}
            >
              {/* Topic */}
              <div className="flex flex-col gap-2">
                <label htmlFor="brandName">
                  <P>What do you want to talk about?</P>
                </label>
                <textarea
                  id="brandName"
                  placeholder="e.g. Write a friendly post announcing that Acme Co. is hiring a new sales manager."
                  rows={3}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm placeholder:text-muted-foreground
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                />
              </div>

              {/* Number of drafts */}
              <div className="flex flex-col gap-2">
                <label htmlFor="numVersions">
                  <P>How many drafts would you like to generate?</P>
                </label>
                <Select value={numVersions} onValueChange={setNumVersions}>
                  <SelectTrigger id="numVersions" className="w-full">
                    <SelectValue placeholder="Select number of versions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 version</SelectItem>
                    <SelectItem value="2">2 versions</SelectItem>
                    <SelectItem value="3">3 versions</SelectItem>
                    <SelectItem value="4">4 versions</SelectItem>
                    <SelectItem value="5">5 versions</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* File upload */}
              <div className="flex flex-col gap-2">
                <label htmlFor="postImage">
                  <P>Do you want to add a photo to your post?</P>
                </label>
                <Input
                  id="postImage"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full h-[64px] rounded-md border border-input bg-white px-3 py-2 text-sm
                     file:border-0 file:bg-transparent file:text-sm file:font-medium
                     placeholder:text-muted-foreground
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
                <p className="text-xs text-muted-foreground">
                  Supported formats: JPG, PNG. Max file size: 5MB.
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-5">
                Need to adjust tone or language?{" "}
                <Link
                  href="/dashboard/settings"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Set preferences in settings
                </Link>
              </p>

              {/* Submit button */}
              <div className="mt-auto flex justify-end ">
                <Button
                  type="submit"
                  disabled={loading} // disable when loading is true
                  className="cursor-pointer"
                >
                  {loading ? "Creating..." : "Create Drafts"}
                </Button>
              </div>
            </form>
          </Card>

          <Card className="flex border w-2/3 px-[24px]">
            <CardLabel>Results</CardLabel>
            {results.length > 0 ? (
              <Results items={results} />
            ) : loading === false ? (
              <div className="flex flex-col items-center justify-center w-full h-full">
                <P className="text-gray-400">
                  No results yet. Create drafts to see them here.
                </P>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center w-full h-full">
                <P className="text-gray-400">
                  Creating your drafts. Please wait a moment...
                </P>
              </div>
            )}
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default Page;
