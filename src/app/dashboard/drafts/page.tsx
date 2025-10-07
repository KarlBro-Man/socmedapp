"use client";

import React, { useEffect, useState } from "react";
import { Post, columns } from "@/components/queue/columns";
import { DataTable } from "@/components/queue/data-table";
import { Card } from "@/components/ui/card";
import { CardLabel, Large } from "@/components/ui/Typography";
import axios from "axios";
import LinkedInPreview from "@/components/previews/LinkedInPreview";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Page() {
  const [data, setData] = useState<Post[]>([]);
  const [preview, setPreview] = useState<string>(
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
  );
  const [selectedPost, setSelectedPost] = useState<Post>();
  const [refresh, setRefresh] = useState<boolean>(false);

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getDraftPosts");
      const result = response.data.data;
      console.log(result);
      setData(result);
    }

    getData();
  }, [refresh]);

  const handleApprove = async (id) => {
    try {
      const response = await axios.patch("/api/approvePost", { postId: id });
      const result = response.data;
      console.log(result);
      toast("Post approved", {
        description:
          "The post has been successfully moved from Draft to Approved.",
        duration: 4000,
      });
      setRefresh((prev) => !prev);
    } catch (e) {
      console.log("Error in approving post");
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col pt-[32px] px-[32px] ">
        <Large>Saved Drafts</Large>
        <div className="flex flex-row w-full gap-4 items-start">
          <div className="flex flex-col w-11/20">
            <DataTable
              columns={columns}
              data={data}
              setPreview={setPreview}
              setSelectedPost={setSelectedPost}
            />
          </div>
          <div className="flex min-h-[600px] h-auto w-9/20">
            <Card className="flex flex-col px-[24px] w-full">
              <CardLabel className="text-[16px]">Post Preview</CardLabel>
              <LinkedInPreview content={preview} />
              <div className="flex flex-row w-full items-end justify-end">
                <Button
                  onClick={() => handleApprove(selectedPost?.id)}
                  className="cursor-pointer"
                >
                  Approve Post
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </Card>
    </div>
  );
}
