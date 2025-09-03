import React from "react";
import { H2 } from "../ui/Typography";
import { Button } from "../ui/button";

const Benefits = () => {
  return (
    <div className="flex flex-col mt-20 w-full">
      <section className="bg-gray-100 flex flex-row justify-center w-full">
        <div className="flex w-full justify-center p-16">
          <div className="w-full h-64 bg-muted rounded-xl flex items-center justify-center">
            <span className="text-muted-foreground">
              [ Image / Illustration ]
            </span>
          </div>
        </div>
        <div className="flex flex-col w-full py-16 pr-16">
          <H2>Benefit 1</H2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni modi
            quae veritatis fuga, at optio perspiciatis error consectetur,
            obcaecati non doloremque recusandae labore ea porro maiores impedit
            harum ullam odio.
          </p>

          <Button size="sm" variant="blueoutline" className="w-25 mt-5">
            CTA
          </Button>
        </div>
      </section>
      <section className="flex flex-row justify-center w-full">
        <div className="flex flex-col w-full py-16 pl-20">
          <H2>Benefit 2</H2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni modi
            quae veritatis fuga, at optio perspiciatis error consectetur,
            obcaecati non doloremque recusandae labore ea porro maiores impedit
            harum ullam odio.
          </p>

          <Button size="sm" variant="blueoutline" className="w-25 mt-5">
            CTA
          </Button>
        </div>
        <div className="flex w-full justify-center p-16">
          <div className="w-full h-64 bg-muted rounded-xl flex items-center justify-center">
            <span className="text-muted-foreground">
              [ Image / Illustration ]
            </span>
          </div>
        </div>
      </section>
      <section className="bg-gray-100 flex flex-row justify-center w-full">
        <div className="flex w-full justify-center p-16">
          <div className="w-full h-64 bg-muted rounded-xl flex items-center justify-center">
            <span className="text-muted-foreground">
              [ Image / Illustration ]
            </span>
          </div>
        </div>
        <div className="flex flex-col w-full py-16 pr-16">
          <H2>Benefit 3</H2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni modi
            quae veritatis fuga, at optio perspiciatis error consectetur,
            obcaecati non doloremque recusandae labore ea porro maiores impedit
            harum ullam odio.
          </p>

          <Button size="sm" variant="blueoutline" className="w-25 mt-5">
            CTA
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Benefits;
