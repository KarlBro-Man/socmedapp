"use client";

import LinkedInPreview from "@/components/previews/LinkedInPreview";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardLabel, H1, Large, Muted, Tiny } from "@/components/ui/Typography";
import axios from "axios";
import { CalendarDays, CirclePlus, ImagePlus, Settings } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MdAddBox } from "react-icons/md";

const Page = () => {
  const [postCount, setPostCount] = useState();

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getScheduledPosts");
      const result = response.data.data.length;
      console.log(result);
      setPostCount(result);
    }

    getData();
  }, []);
  return (
    <div className="flex flex-col min-h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col h-full pt-[32px] px-[32px]">
        <Large>Dashboard</Large>
        <div className="flex flex-row w-full gap-5">
          {/* <Card className="flex w-1/3 min-h-[146px] py-[16px] px-[24px] gap-2">
            <CardLabel>Drafted posts:</CardLabel>
            <H1 className="text-primary">12</H1>
            <Tiny>Review them now</Tiny>
          </Card> */}
          <Card className="flex flex-col justify-between w-1/3 min-h-[180px] py-[16px] px-[24px] text-center items-center">
            {/* <CalendarDays className="text-primary" size={40} /> */}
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

          {/* <Card className="flex flex-col w-1/3 min-h-[146px] items-center justify-center gap-0">
            <Link
              href="/dashboard/new"
              className="flex flex-col items-center justify-center gap-0"
            >
              <CardLabel className="text-primary">Create Manual Post</CardLabel>
              <MdAddBox className="text-primary" size={54} />
            </Link>
          </Card> */}
        </div>
        <Card className="flex flex-col px-[24px]">
          <CardLabel className="text-[16px]">Upcoming posts</CardLabel>
          <div className="flex flex-row gap-8">
            <Card className="w-[400px] min-h-[420] px-5 py-10">
              <LinkedInPreview
                content="PS C:\Users\karlm\Documents\pracfol\socmedapp> git push origin main
Enumerating objects: 11, done.
Counting objects: 100% (11/11), done.
Delta compression using up to 12 threads
Compressing objects: 100% (6/6), done.
Writing objects: 100% (6/6), 567 bytes | 283.00 KiB/s, done.
Total 6 (delta 4), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas: 100% (4/4), completed with 4 local objects 
To github.com:KarlBro-Man/socmedapp.git
   0ad86bb..f6a8d10  main -> main
PS C:\Users\karlm\Documents\pracfol\socmedapp> "
              ></LinkedInPreview>
            </Card>
            <Card className="w-[400px] min-h-[420]">Hello</Card>
          </div>
        </Card>
        {/* <Card className="flex flex-col pl-[24px] pr-[445px]">
          <CardLabel className="text-[16px]">
            Improve Your Post Quality
          </CardLabel>
          <div className="flex flex-col gap-3">
            <div>
              <b>💡 Define Your Brand Voice</b>
            </div>
            <div>
              Tell the AI how you want your brand to sound (professional,
              casual, witty, etc.). This helps generate captions that truly
              match your identity and resonate with your audience.
            </div>
            <div>
              <Button>Add Brand Voice</Button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <b>💡 Link More Social Accounts</b>
            </div>
            <div>
              Connect additional platforms (Twitter, Instagram, LinkedIn, etc.)
              to publish simultaneously. This maximizes reach and ensures
              consistent messaging across all your channels.
            </div>
            <div>
              <Button>Link Accounts</Button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              {" "}
              <b>💡Optimize Your Schedule</b>
            </div>
            <div>
              Fine-tune your posting times based on when your audience is most
              active. Better timing increases visibility and drives higher
              engagement for your content.
            </div>
            <div>
              <Button>Change Schedule</Button>
            </div>
          </div>
        </Card> */}
      </Card>
    </div>
  );
};

export default Page;
