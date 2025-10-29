"use client";

import EmblaCarousel from "@/components/EmblaCarousel";
import LinkedInPreview from "@/components/previews/LinkedInPreview";
import { Post } from "@/components/queue/columns";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardLabel, H1, Large, Muted, Tiny } from "@/components/ui/Typography";
import axios from "axios";
import { ImagePlus, Settings } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const Page = () => {
  const [postCount, setPostCount] = useState();
  const [posts, setPosts] = useState<Post[]>([]);
  const slides = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  ];

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getScheduledPosts");
      const result = response.data.data.length;
      console.log(result);
      setPostCount(result);
      setPosts(response.data.data);
    }

    getData();
  }, []);
  return (
    <div className="flex flex-col min-h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col h-full pt-[32px] px-[32px]">
        <Large>Dashboard</Large>
        <div className="flex flex-row w-full gap-5">
          <Card className="flex flex-col justify-between w-1/3 min-h-[180px] py-[16px] px-[24px] text-center items-center">
            <div className="flex flex-col items-center gap-1">
              <CardLabel className="text-primary">Posts in Queue</CardLabel>
              <H1 className="text-primary">{postCount}</H1>
              <Tiny>View your scheduled posts and calendar.</Tiny>
            </div>
            <Link href="/dashboard/calendar">
              <Button size="sm" className="cursor-pointer">
                View Calendar
              </Button>
            </Link>
          </Card>
          <Card className="flex flex-col justify-between w-1/3 min-h-[146px] py-[16px] px-[24px] gap-2 text-center items-center">
            <ImagePlus className="text-primary" size={40} />
            <div className="flex flex-col items-center gap-1">
              <CardLabel className="text-primary">Upload Images</CardLabel>
              <Tiny>
                Add images so we can create posts with your own media.
              </Tiny>
            </div>
            <Link href="/dashboard/library">
              <Button size="sm" className="cursor-pointer">
                Upload Images
              </Button>
            </Link>
          </Card>
          <Card className="flex flex-col justify-between w-1/3 min-h-[146px] py-[16px] px-[24px] gap-2 text-center items-center">
            <Settings className="text-primary" size={40} />
            <div className="flex flex-col items-center gap-1">
              <CardLabel className="text-primary">Finish your setup</CardLabel>
              <Tiny>
                Set up your account and connect platforms to start posting.
              </Tiny>
            </div>
            <Link href="/dashboard/settings">
              <Button size="sm" className="cursor-pointer">
                Go to Settings
              </Button>
            </Link>
          </Card>
        </div>
        <Card className="flex flex-col px-[24px] w-full">
          <CardLabel className="text-[16px]">Upcoming posts</CardLabel>
          <div className="flex flex-row gap-8 overflow-x-auto">
            {/* {posts &&
              posts.map((post) => (
                <Card
                  className=" flex-shrink-0 w-[400px] h-[420] px-5 py-10 overflow-auto"
                  key={post.id}
                >
                  <LinkedInPreview
                    content={post.content}
                    postImage={post.image_url}
                  />
                </Card>
              ))} */}

            <EmblaCarousel slides={slides} />
          </div>
        </Card>
      </Card>
    </div>
  );
};

export default Page;
