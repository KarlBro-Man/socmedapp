import Link from "next/link";
import { H1, H2, H3 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Airplay } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const page = async () => {
  const session = await getServerSession();

  return (
    <div className="flex flex-col w-screen items-center">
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
      {/* Body Div */}
      <div className="flex flex-col items-center justify-center gap-6 w-6/8">
        <section className="flex flex-col mt-20 w-full justify-between items-center">
          <div>
            <H2>Features</H2>
          </div>
          <div className="flex flex-row w-full gap-10 mt-10 items-stretch">
            <Card className="flex w-full text-center">
              <CardHeader className="flex flex-col items-center justify-center space-y-3">
                <Airplay className="w-12 h-12 text-blue-500" />{" "}
                {/* bigger icon */}
                <CardTitle>
                  <H3>Card 1</H3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Rerum, deserunt accusantium harum voluptatibus animi provident
                  inventore saepe impedit exercitationem.
                </p>
              </CardContent>
            </Card>

            <Card className="flex w-full text-center">
              <CardHeader className="flex flex-col items-center justify-center space-y-3">
                <Airplay className="w-12 h-12 text-blue-500" />
                <CardTitle>
                  <H3>Card 2</H3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                ctetur adipisicing elit. Illum, mollitia corrupti! Aliquam
                facere
                <p>
                  Lorem ipsum dolor sit amet conse doloremque voluptas sint esse
                  magnam nam, itaque tempore.
                </p>
              </CardContent>
            </Card>

            <Card className="flex w-full text-center">
              <CardHeader className="flex flex-col items-center justify-center space-y-3">
                <Airplay className="w-12 h-12 text-blue-500" />
                <CardTitle>
                  <H3>Card 3</H3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. A
                  quae libero quo doloribus nisi dolores aperiam, eveniet
                  corrupti
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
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
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni
                modi quae veritatis fuga, at optio perspiciatis error
                consectetur, obcaecati non doloremque recusandae labore ea porro
                maiores impedit harum ullam odio.
              </p>

              <Button size="sm" variant="outline" className="w-25 mt-5">
                CTA
              </Button>
            </div>
          </section>
          <section className="flex flex-row justify-center w-full">
            <div className="flex flex-col w-full py-16 pl-20">
              <H2>Benefit 2</H2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni
                modi quae veritatis fuga, at optio perspiciatis error
                consectetur, obcaecati non doloremque recusandae labore ea porro
                maiores impedit harum ullam odio.
              </p>

              <Button size="sm" variant="outline" className="w-25 mt-5">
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
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni
                modi quae veritatis fuga, at optio perspiciatis error
                consectetur, obcaecati non doloremque recusandae labore ea porro
                maiores impedit harum ullam odio.
              </p>

              <Button size="sm" variant="outline" className="w-25 mt-5">
                CTA
              </Button>
            </div>
          </section>
        </div>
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
        <section
          className="flex flex-col mt-20 p-15 w-full 
          bg-gradient-to-r from-blue-500 via-indigo-600 to-amber-500
          text-white items-center text-center rounded-2xl shadow-xl"
        >
          <H2 className="text-4xl mb-4">Call to Action</H2>
          <p className="max-w-2xl text-lg">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam
            est illum ex nesciunt deleniti. Voluptates possimus, accusamus
            perspiciatis dolorum suscipit vel excepturi quae. Veritatis
            molestias non ad ipsam consequuntur dolor.
          </p>
          <Button size="lg" variant="secondary" className="mt-6 font-semibold">
            CTA
          </Button>
        </section>
        <section className="flex flex-col my-15 w-full items-center">
          <H2 className="mb-3">Frequently Asked Questions</H2>
          <Accordion type="single" collapsible className="w-5/8">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </div>
  );
};

export default page;
