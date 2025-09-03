import React from "react";
import { H1 } from "../ui/Typography";
import { Button } from "../ui/button";

const Hero = () => {
  return (
    <section className="w-full bg-gray-100 py-20">
      <div className="w-5/7 mx-auto flex flex-row items-center justify-between gap-10">
        {/* Left side (text content) */}
        <div className="flex flex-col w-full text-left space-y-6">
          <H1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hero Headline That Grabs Attention
          </H1>
          <p className="text-lg text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam
            tempore velit expedita incidunt molestiae voluptatum ipsa, neque
            dicta iusto porro optio eaque.
          </p>
          <div className="flex gap-3">
            <Button variant="secondary" size="lg">
              Sign up now
            </Button>
            <Button variant="outline" size="lg">
              Learn more
            </Button>
          </div>
        </div>

        {/* Right side (image / illustration placeholder) */}
        <div className="mt-10 w-full flex items-center justify-center">
          <div className="w-full h-64 bg-muted rounded-xl flex items-center justify-center">
            <span className="text-muted-foreground">
              [ Image / Illustration ]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
