"use client";

import { Post } from "@/components/queue/columns";
import BigCalendar from "@/components/calendar";
import { Card } from "@/components/ui/card";
import { Large } from "@/components/ui/Typography";
import axios from "axios";
import { useEffect, useState } from "react";

interface Event {
  id?: number;
  title: string;
  start: Date;
  end: Date;
  status?: "draft" | "post"; // add status
  image_url;
}
const Page = () => {
  const [data, setData] = useState<Post[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [update, setUpdate] = useState(1);

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getScheduledPosts");
      const result = response.data.data;
      console.log("Result: ", result);
      const posts: Event[] = [];
      result.forEach((post) => {
        console.log(post);
        const event: Event = {
          id: post.id,
          title: post.content,
          start: new Date(post.scheduled_at),
          end: new Date(post.scheduled_at),
          status: post.status,
          image_url: post.image_url,
        };
        console.log("event:", event);
        posts.push(event);
      });
      setData(result);

      console.log("Posts: ", posts);
      setEvents(posts);
      console.log("Events: ", events);
    }

    getData();
  }, [update]);

  return (
    <div className="flex flex-col h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col h-full pt-[32px] px-[32px]">
        <Large>Calendar</Large>
        <BigCalendar events={events} setUpdate={setUpdate} />
      </Card>
    </div>
  );
};

export default Page;
