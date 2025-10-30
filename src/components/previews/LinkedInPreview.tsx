import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tiny } from "../ui/Typography";
import { MessageCircleMore, Repeat2, ThumbsUp } from "lucide-react";

interface LinkedInPreviewProps {
  profileName?: string;
  profileTitle?: string;
  profileImage?: string;
  timestamp?: string;
  content: string | undefined;
  postImage?: string;
}

const LinkedInPreview: React.FC<LinkedInPreviewProps> = ({
  profileName = "John Smith",
  profileTitle = "Software Engineer at Acme Inc.",
  profileImage = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
  timestamp = "1h ago",
  content,
  postImage,
}) => {
  return (
    <div className="flex flex-col h-full w-full bg-[#f1f3f4] rounded-md p-4">
      {/* Post Card */}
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
    </div>
  );
};

export default LinkedInPreview;
