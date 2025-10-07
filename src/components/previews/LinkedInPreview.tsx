import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tiny } from "../ui/Typography";
import { MessageCircleMore, Repeat2, ThumbsUp } from "lucide-react";

interface LinkedInPreviewProps {
  profileName?: string;
  profileTitle?: string;
  profileImage?: string;
  timestamp?: string;
  content: string;
  postImage?: string;
}

const LinkedInPreview: React.FC<LinkedInPreviewProps> = ({
  profileName = "boopbeepdoobap",
  profileTitle = "Worked at Something Corp.",
  profileImage = "https://github.com/shadcn.png",
  timestamp = "2h",
  content,
  postImage,
}) => {
  return (
    <div className="flex flex-col h-full w-full bg-[#f1f3f4] rounded-md p-4">
      {/* Post Header */}
      <div className="flex flex-col items-start bg-white rounded-md p-4 mb-2 gap-2">
        <div className="flex flex-row items-center">
          <Avatar className="h-[45px] w-[45px]">
            <AvatarImage src={profileImage} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="flex flex-col ml-3">
            <p className="font-medium text-gray-900">{profileName}</p>
            <Tiny className="text-gray-500">{profileTitle}</Tiny>
            <Tiny className="text-gray-400">{timestamp}</Tiny>
          </div>
        </div>
        <div className="flex flex-col">
          <p className="text-gray-900 text-sm whitespace-pre-line">{content}</p>
          {postImage && (
            <img
              src={postImage}
              alt="Post"
              className="mt-2 w-full max-h-64 object-cover rounded-md"
            />
          )}
        </div>
        <hr />
        <div className="flex flex-row text-gray-500 text-sm justify-around w-full border-t border-gray-200 mt-2 pt-2">
          <button className="flex items-center justify-center gap-1 px-2 py-1 rounded-md hover:bg-gray-100 hover:text-blue-600">
            <ThumbsUp className="h-4 w-4" />
            <span>Like</span>
          </button>

          <button className="flex items-center justify-center gap-1 px-2 py-1 rounded-md hover:bg-gray-100 hover:text-blue-600">
            <MessageCircleMore className="h-4 w-4" />
            <span>Comment</span>
          </button>

          <button className="flex items-center justify-center gap-1 px-2 py-1 rounded-md hover:bg-gray-100 hover:text-blue-600">
            <Repeat2 className="h-4 w-4" />
            <span>Repost</span>
          </button>
        </div>
      </div>

      {/* Post Content */}
      {/* <div className="bg-white rounded-md p-4 mb-2">
        <p className="text-gray-900 text-sm whitespace-pre-line">{content}</p>
        {postImage && (
          <img
            src={postImage}
            alt="Post"
            className="mt-2 w-full max-h-64 object-cover rounded-md"
          />
        )}
      </div> */}

      {/* Actions */}
      {/* <div className="flex justify-around bg-white rounded-md p-2 text-gray-500 text-sm">
        <button className="flex items-center space-x-1 hover:text-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 9l-1-4-7 7h8l-1-4z"
            />
          </svg>
          <span>Like</span>
        </button>
        <button className="flex items-center space-x-1 hover:text-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.002 9.002 0 01-7-3c.16-1.19.16-2.28.16-3.5C5.16 8.28 5.16 7.19 5 6a9.002 9.002 0 017-3c4.97 0 9 3.582 9 8z"
            />
          </svg>
          <span>Comment</span>
        </button>
        <button className="flex items-center space-x-1 hover:text-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
          <span>Share</span>
        </button>
      </div> */}
    </div>
  );
};

export default LinkedInPreview;
