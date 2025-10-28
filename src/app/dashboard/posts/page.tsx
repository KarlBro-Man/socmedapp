"use client";

import React, { useEffect, useState } from "react";
import { Post, columns } from "@/components/queue/columns";
import { DataTable } from "@/components/queue/data-table";
import { Card } from "@/components/ui/card";
import { CardLabel, H2, H3, Large } from "@/components/ui/Typography";
import axios from "axios";
import LinkedInPreview from "@/components/previews/LinkedInPreview";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, ChevronDownIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [data, setData] = useState<Post[]>([]);
  const [preview, setPreview] = useState<string>("");
  const [selectedPost, setSelectedPost] = useState<Post>();
  const [refresh, setRefresh] = useState<boolean>(false);
  const [date, setDate] = React.useState<Date>();
  const [postImage, setPostImage] = React.useState<string>("");
  const [open, setOpen] = React.useState(false);
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getScheduledPosts");
      const result = response.data.data;
      console.log(result);
      setData(result);
    }

    getData();
  }, [refresh]);

  useEffect(() => {
    setDate(new Date());
  }, [selectedPost]);

  const handleApprove = async (id) => {
    try {
      const response = await axios.patch("/api/approvePost", {
        postId: id,
        scheduledAt: date,
      });
      const result = response.data;
      console.log(result);
      if (response.status === 200) {
        toast("Post approved", {
          description:
            "The post has been successfully moved from Draft to Approved.",
          duration: 4000,
        });
        setPreview("");
        setRefresh((prev) => !prev);
      }
    } catch (e) {
      console.log("Error in approving post");
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col pt-[32px] px-[32px] ">
        <Large>Queue</Large>
        <div className="flex flex-row w-full gap-4 items-start">
          <div className="flex flex-col w-11/20">
            <DataTable
              columns={columns}
              data={data}
              setPreview={setPreview}
              setSelectedPost={setSelectedPost}
              setPostImage={setPostImage}
            />
          </div>
          <div className="flex min-h-[600px] h-auto w-9/20">
            <Card className="flex flex-col px-[24px] w-full">
              <CardLabel className="text-[16px]">Post Preview</CardLabel>
              {preview === "" ? (
                <div className="flex h-full items-center justify-center border bg-gray-50">
                  {" "}
                  <H3 className="text-gray-500">Select a post to preview</H3>
                </div>
              ) : (
                <LinkedInPreview content={preview} postImage={postImage} />
              )}
              {/* {preview === "" ? (
                <div></div>
              ) : (
                <div className="flex flex-row w-full items-center justify-between">
                  <div className="flex gap-4">
                    <div className="flex flex-col gap-3">
                      <Label htmlFor="date-picker" className="px-1">
                        Schedule post on:
                      </Label>
                      <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            id="date-picker"
                            className="w-32 justify-between font-normal bg-white"
                          >
                            {date ? date.toLocaleDateString() : "Select date"}
                            <ChevronDownIcon />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          className="flex flex-col items-center w-auto overflow-hidden p-2 gap-1"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={date}
                            captionLayout="dropdown"
                            onSelect={(date) => {
                              setDate(date);
                              setOpen(false);
                              console.log(date);
                            }}
                            disabled={(date) => {
                              const today = new Date();
                              today.setHours(0, 0, 0, 0); // remove time part
                              const d = new Date(date);
                              d.setHours(0, 0, 0, 0);
                              return d < today; // disables only past days, not today
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleApprove(selectedPost?.id)}
                    className="cursor-pointer"
                  >
                    Approve Post
                  </Button>
                </div>
              )} */}
            </Card>
          </div>
        </div>
      </Card>
    </div>
  );
}
