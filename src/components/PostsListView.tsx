"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { useSession } from "next-auth/react";
import axios from "axios";
const PostsListView = () => {
  const { data: session, status } = useSession();
  const [userPosts, setUserPosts] = useState<any[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      if (status === "authenticated" && session.id) {
        console.log("authenticated and may id");
        try {
          const response = await axios.post("/api/getPosts", {
            userId: session?.id,
          });
          console.log("response: ", response.data.data);
          setUserPosts(response.data.data);
        } catch (e) {
          console.error(e);
        }
      } else {
        console.log("wala");
      }
    };

    fetchPosts();
  }, [session, status]);

  return (
    <div>
      <Card className="mt-10">
        <CardHeader>
          <CardTitle>List View</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Platform</TableHead>
                <TableHead>Content Preview</TableHead>
                <TableHead>Scheduled Date</TableHead>
                <TableHead>Post at</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userPosts &&
                userPosts?.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell>{post.social_media_platform}</TableCell>
                    <TableCell>{post.content}</TableCell>
                    <TableCell>{post.created_at}</TableCell>
                    <TableCell>{post.scheduled_at}</TableCell>
                    <TableCell>{post.status}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default PostsListView;
