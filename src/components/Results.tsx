import * as React from "react";
import { FC } from "react";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { P } from "./ui/Typography";
import { Button } from "./ui/button";
import axios from "axios";

interface Post {
  content: string;

  id: number;
}
interface ResultsProps {
  items: Post[];
}

export const Results: FC<ResultsProps> = ({ items }) => {
  const handleSaveDraftPost = async (content) => {
    console.log("Hello world");
    try {
      const response = await axios.post("/api/saveDraftPost", {
        content: content,
      });

      console.log("Response: ", response.data);
    } catch (e) {
      console.log("Error :", e);
    }
  };
  return (
    <Carousel className="flex flex-col w-full  ">
      <CarouselContent className="-ml-1">
        {items.map((item) => (
          <CarouselItem
            className="pl-1 md:basis-1/2 lg:basis-1/2"
            key={item.id}
          >
            <div className="p-1">
              <Card className="flex flex-col h-[400px] pb-0 select-none">
                <CardContent className="flex-1 p-3 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
                  <P className="text-[12px] leading-tight whitespace-pre-wrap">
                    {item.content}
                  </P>
                </CardContent>
                <CardFooter className="flex flex-row border py-2 items-center justify-center gap-2">
                  <Button className="bg-white text-destructive border border-destructive hover:bg-destructive hover:text-white">
                    Discard
                  </Button>
                  <Button onClick={() => handleSaveDraftPost(item.content)}>
                    Save Draft
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex justify-center gap-4 mt-4 relative">
        <CarouselPrevious className="static translate-y-0 translate-x-0" />
        <CarouselNext className="static translate-y-0 translate-x-0" />
      </div>
    </Carousel>
  );
};
