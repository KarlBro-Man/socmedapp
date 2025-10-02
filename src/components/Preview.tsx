import React from "react";
import { Card } from "./ui/card";

interface PreviewProps {
  children: React.ReactNode;
}

const Preview: React.FC<PreviewProps> = ({ children }) => {
  return <Card className="flex flex-col w-[400px] h-full">{children}</Card>;
};

export default Preview;
