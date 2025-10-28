"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import axios from "axios";
import { ArrowUpDown } from "lucide-react";
import { toast } from "sonner";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Post = {
  id: string;
  platform: string;
  content: string;
  status: string;
  date: string;
  image_url: string;
};

export const columns: ColumnDef<Post>[] = [
  {
    accessorKey: "content",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="flex gap-0"
        >
          Content
        </Button>
      );
    },
    cell: ({ row }) => {
      const content = row.getValue("content") as string;
      const truncated =
        content.length > 10 ? content.substring(0, 50) + "..." : content;
      return <span>{truncated}</span>;
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="flex gap-0"
        >
          Status
        </Button>
      );
    },
    cell: ({ row }) => {
      const content = row.getValue("status") as string;
      if (content === "draft") {
        return <span>Draft</span>;
      } else if (content === "scheduled") {
        return <span>Scheduled</span>;
      }
    },
  },
  {
    accessorKey: "scheduled_at",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="flex gap-0"
        >
          Scheduled At
        </Button>
      );
    },
    cell: ({ row }) => {
      const dateValue = row.getValue("scheduled_at") as string;
      const date = new Date(dateValue);
      const formatted = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      return <span>{formatted}</span>;
    },
  },
  {
    id: "actions",
    cell: ({ row, column }) => {
      const post = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            {/* <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(post.id)}
            >
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator /> */}
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={async () => {
                //call delete api here
                try {
                  const response = await axios.patch("/api/reschedulePost", {
                    id: post.id,
                  });
                  console.log(response);

                  window.location.reload();
                  // toast("Post drafted", {
                  //   description:
                  //     "The post has been successfully removed from Drafts.",
                  //   duration: 4000,
                  // });
                } catch (e) {
                  console.error(e);
                }
                console.log(post.id);
              }}
            >
              Schedule this post
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={async () => {
                //call delete api here
                try {
                  const response = await axios.patch("/api/returnToDraft", {
                    id: post.id,
                  });
                  console.log(response);

                  window.location.reload();
                  // toast("Post drafted", {
                  //   description:
                  //     "The post has been successfully removed from Drafts.",
                  //   duration: 4000,
                  // });
                } catch (e) {
                  console.error(e);
                }
                console.log(post.id);
              }}
            >
              Return post to draft
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-destructive cursor-pointer"
              onClick={async () => {
                //call delete api here
                try {
                  const response = await axios.delete("/api/deletePost", {
                    data: { id: post.id },
                  });
                  console.log(response);

                  window.location.reload();
                  // toast("Post discarded", {
                  //   description:
                  //     "The post has been successfully removed from Drafts.",
                  //   duration: 4000,
                  // });
                } catch (e) {
                  console.error(e);
                }
                console.log(post.id);
              }}
            >
              Discard Post
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
  {
    accessorKey: "image_url",
    header: "",
    size: 0,
    cell: () => null,
  },
];
