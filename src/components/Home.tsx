"use client";

import axios from "axios";
import { useSession, signIn, signOut } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Post } from "@/app/lib/database/models/Post";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [content, setContent] = useState<string>();
  const [scheduledContent, setScheduledContent] = useState<string>();
  const [date, setDate] = useState<Date>();
  const [posts, setPosts] = useState<Post[]>();

  const fetchPosts = async () => {    
    const response = await axios.post("/api/getPosts", { userId: 8 });
    setPosts(response.data.data);
  };

  const handleLinkedIn = () => {
    const client_id = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID!;
    const state = process.env.NEXT_PUBLIC_LINKEDIN_STATE!;
    const redirect_url = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URL!;
    console.log(client_id);
    console.log(state);
    console.log(redirect_url);
    redirect(
      `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${client_id}&redirect_uri=${redirect_url}&state=${state}&scope=openid%20profile%20w_member_social%20email`
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(content);
    axios
      .post("/api/sharePost", {
        content: content,
        userId: 2,
      })
      .then(function (response) {
        console.log(response.data);
      });
  };

  const handleSavePost = async (event) => {
    event.preventDefault();
    console.log(scheduledContent);
    console.log(date?.toISOString());
    axios
      .post("/api/savePost", {
        content: scheduledContent,
        status: "pending",
        scheduledAt: date,
        socialMediaPlatform: "linkedin",
      })
      .then(function (response) {
        console.log(response.data);
      });

    await fetchPosts();
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/api/auth/signin?callbackUrl=/");
    }

    fetchPosts();
  }, [status, router]);

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div>
      <h1>Hello {session?.user?.email}</h1>
      <button onClick={handleLinkedIn}>Connect LinkedIn account</button>
      <button onClick={() => signOut()}>Sign out</button>
      <div>
        <h2>Create post in linked in</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="content">Post Contents: </label>
          <input
            id="content"
            type="text"
            onChange={(e) => setContent(e.target.value)}
          ></input>
          <button type="submit">Submit</button>
        </form>
        <br />
        <h2>Save a post and schedule posting</h2>
        <form onSubmit={handleSavePost}>
          <label htmlFor="scheduledpost">Scheduled post: </label>
          <input
            id="scheduledpost"
            type="text"
            onChange={(e) => setScheduledContent(e.target.value)}
          ></input>
          <input
            type="date"
            onChange={(e) => setDate(new Date(e.target.value))}
          ></input>
          <button type="submit">Save post</button>
        </form>
        <table>
          <thead>
            <tr>
              <th>Post</th>
              <th>Content</th>
              <th>Scheduled Post Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {posts?.map((post) => (
              <tr key={post.id}>
                <td>{post.id}</td>
                <td>{post.content}</td>
                <td>{new Date(post.scheduled_at!).toLocaleString()}</td>
                <td>{post.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
