import { H1 } from "@/components/ui/Typography";
import PostsListView from "@/components/PostsListView";
import React from "react";

const page = () => {
  return (
    <div className="flex flex-col pt-10 px-10">
      <H1>Scheduled Posts</H1>
      <PostsListView />
    </div>
  );
};

export default page;
