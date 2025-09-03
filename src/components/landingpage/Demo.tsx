import React from "react";
import { H2 } from "../ui/Typography";
import { Card, CardContent } from "../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "../ui/carousel";

const Demo = () => {
  return (
    <section className="flex flex-col mt-15 w-full">
      <div className="flex justify-center">
        <H2 className="mb-15">Sample Posts</H2>
      </div>
      <div className="flex justify-center w-full">
        <Carousel className="w-5/7">
          <CarouselContent>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem className="basis-1/3">
              <Card>
                <CardContent>
                  <span className="text-3xl font-semibold">1</span>
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default Demo;
