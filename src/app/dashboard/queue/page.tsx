"use client";

import { Post } from "@/components/queue/columns";
import BigCalendar from "@/components/calendar";
import { Card } from "@/components/ui/card";
import { Large } from "@/components/ui/Typography";
import axios from "axios";
import { useEffect, useState } from "react";

const Page = () => {
  const [data, setData] = useState<Post[]>([]);

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getApprovedPosts");
      const result = response.data.data;
      console.log(result);
      setData(result);
    }

    getData();
  }, []);

  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col h-full pt-[32px] px-[32px]">
        <Large>Queue</Large>
        <BigCalendar />
      </Card>
    </div>
  );
};

export default Page;
