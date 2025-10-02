import * as React from "react";
import { FC } from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { P } from "./ui/Typography";

interface Post {
  content: string;

  id: number;
}
interface ResultsProps {
  items: Post[];
}

export const Results: FC<ResultsProps> = ({ items }) => {
  return (
    <Carousel className="flex flex-col w-full  ">
      <CarouselContent className="-ml-1">
        <CarouselItem className="pl-1 md:basis-1/2 lg:basis-1/2">
          <div className="p-1">
            <Card className="flex flex-col">
              <CardContent className="flex aspect-square items-center justify-center p-6">
                <P>1</P>
              </CardContent>
            </Card>
          </div>
        </CarouselItem>
        {items.map((item) => (
          <CarouselItem
            className="pl-1 md:basis-1/2 lg:basis-1/2"
            key={item.id}
          >
            <div className="p-1">
              <Card className="flex flex-col h-full">
                <CardContent className="flex aspect-square p-6">
                  <P className="text-[10px]">{item.content}</P>
                </CardContent>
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
