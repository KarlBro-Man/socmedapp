"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "./ui/card";
import LinkedInPreview from "./previews/LinkedInPreview";
import { Tiny } from "./ui/Typography";
import { FaLinkedin } from "react-icons/fa";
import axios from "axios";
import { Post } from "@/app/lib/database/models/Post";

const EmblaCarousel: React.FC = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [posts, setPosts] = useState<Post[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Update button visibility and dots
  const updateControls = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateControls();
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);
    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi, updateControls]);

  useEffect(() => {
    async function getData() {
      // Fetch data from your API or server here
      const response = await axios.get("/api/getScheduledPosts");
      const result = response.data.data.length;
      console.log(result);
      setPosts(response.data.data);
    }

    getData();
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Flex container: stretch all flex items */}
        <div className="flex gap-4 items-stretch">
          {posts.map((post) => (
            <Card key={post.id} className="flex-[0_0_40%] px-5 py-7">
              {/* Inner wrapper with min height */}
              <div className="flex flex-row w-full items-center justify-between">
                <Tiny>
                  Scheduled at: <b>10/29/2025</b>
                </Tiny>

                <FaLinkedin size={25} className="text-primary" />
              </div>
              <div className="min-h-[450px] flex flex-col">
                <LinkedInPreview
                  content={post.content}
                  postImage={post.image_url}
                />
                {/* Additional elements here will expand the card */}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Left navigation button */}
      {canScrollPrev && (
        <button
          onClick={scrollPrev}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-md transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Right navigation button */}
      {canScrollNext && (
        <button
          onClick={scrollNext}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-md transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Dots indicator */}
      {/* <div className="flex justify-center mt-4 space-x-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === selectedIndex ? "bg-blue-500 w-5" : "bg-gray-300"
            }`}
          />
        ))}
      </div> */}
    </div>
  );
};

export default EmblaCarousel;
