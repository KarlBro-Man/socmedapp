"use client";

import React, { useEffect, useState } from "react";
import { Post, columns } from "@/components/queue/columns";
import { DataTable } from "@/components/queue/data-table";
import { Card } from "@/components/ui/card";
import { CardLabel, Large } from "@/components/ui/Typography";
import axios from "axios";

export default function Page() {
  const [data, setData] = useState<Post[]>([]);

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getDraftPosts");
      const result = response.data.data;
      console.log(result);
      setData(result);
    }

    getData();
  }, []);

  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col pt-[32px] px-[32px] h-full">
        <Large>Saved Drafts</Large>
        <div className="flex flex-row w-full gap-4 min-h-full items-start">
          <div className="flex flex-col h-auto w-11/20">
            <DataTable columns={columns} data={data} />
          </div>
          <div className="flex h-full w-9/20 pb-20">
            <Card className="flex flex-col px-[24px] w-full">
              <CardLabel className="text-[16px]">Top posts this week</CardLabel>
            </Card>
          </div>
        </div>
      </Card>
    </div>
  );
}
