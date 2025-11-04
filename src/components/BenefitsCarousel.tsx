"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "./ui/card";
import Image from "next/image";
import { H2 } from "./ui/Typography";
import { Button } from "./ui/button";

const benefits = [
  {
    title: "Your Photo Library Becomes a Content Powerhouse",
    description:
      "Photomata transforms your existing marketing photos into a steady stream of posts. Upload once, and let the app keep your social pages alive with fresh, relevant content.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80",
    alt: "Analytics dashboard illustration",
    bg: "bg-gray-50",
  },
  {
    title: "Automation That Feels Personal",
    description:
      "Every post sounds like you. Our AI adapts to your brand voice — whether friendly, playful, or professional — ensuring your captions connect authentically with your audience.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&q=80",
    alt: "Teamwork concept",
  },
  {
    title: "Save Hours While Growing Your Brand",
    description:
      "Photomata takes the hardest parts of social media — writing, planning, and scheduling — and automates them with care. You’ll spend less time worrying about content and more time growing your business.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80",
    alt: "Technology concept",
    bg: "bg-gray-50",
  },
  {
    title: "Consistency Without the Stress",
    description:
      "You don’t need to think about “what to post next.” Photomata rotates your content automatically, helping you stay visible and active — even on your busiest weeks.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&q=80",
    alt: "Teamwork concept",
  },
];

const BenefitsCarousel: React.FC = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "center",
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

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

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {benefits.map((item, index) => (
            <Card
              key={index}
              className={`flex-[0_0_100%] ${
                item.bg || "bg-white"
              } border-0 shadow-none`}
            >
              <div className="flex flex-col items-center text-center space-y-6 px-6 py-10 md:py-16">
                <div className="max-w-2xl">
                  <H2>{item.title}</H2>
                  <p className="text-muted-foreground text-lg mt-4">
                    {item.description}
                  </p>
                </div>

                <div className="w-full mt-8">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1200}
                    height={500}
                    className="rounded-2xl shadow-md mx-auto w-full max-w-4xl object-cover h-[400px]"
                  />
                </div>
                <Button size="lg" className="mt-10">
                  Start Automating Today
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Left navigation button */}
      {canScrollPrev && (
        <button
          onClick={scrollPrev}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 shadow-md transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Right navigation button */}
      {canScrollNext && (
        <button
          onClick={scrollNext}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 shadow-md transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Dots */}
      <div className="flex justify-center mt-8 space-x-2">
        {benefits.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === selectedIndex ? "bg-blue-500 w-5" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BenefitsCarousel;
