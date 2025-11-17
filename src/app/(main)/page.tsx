import Link from "next/link";
import { H1, H2, H3 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Airplay } from "lucide-react";
import { UploadCloud, Sparkles, Clock } from "lucide-react";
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
import Image from "next/image";
import BenefitsCarousel from "@/components/BenefitsCarousel";

const page = async () => {
  const session = await getServerSession();

  return (
    <div className="flex flex-col w-screen items-center bg-white">
      <section className="w-full bg-gray-100 py-20 items-center text-center">
        <div className="w-5/7 mx-auto flex flex-row items-center justify-between gap-10 items-center">
          {/* Left side (text content) */}
          <div className="flex flex-col w-full text-left space-y-6 items-center">
            <H1 className="text-4xl md:text-5xl font-bold leading-tight">
              Let Your Social Media Run Itself — Beautifully.
            </H1>
            <p className="text-lg text-muted-foreground text-center">
              Upload your marketing photos once — and let Photomata turn them
              into endless, ready-to-post social media content. Fresh captions.
              Automated rotation. Zero effort.
            </p>
            <div className="flex gap-3">
              <Link href="/login">
                <Button variant="default" size="lg" className="cursor-pointer">
                  Get Started for Free
                </Button>
              </Link>
              <Link href="#howitworks">
                <Button variant="outline" size="lg" className="cursor-pointer">
                  Learn more
                </Button>
              </Link>
            </div>
          </div>

          {/* Right side (image / illustration placeholder) */}
          {/* <div className="mt-10 w-full flex items-center justify-center">
            <div className="w-full h-64 rounded-xl overflow-hidden relative">
              <Image
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                alt="Team collaboration"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div> */}
        </div>
      </section>
      {/* Body Div */}
      <div className="flex flex-col items-center justify-center gap-6 w-6/8">
        <section
          className="flex flex-col mt-20 mb-20 w-full justify-between items-center"
          id="howitworks"
        >
          <div>
            <H2>How It Works</H2>
          </div>
          <div className="flex flex-row w-full gap-10 mt-10 items-stretch">
            {/* Step 1 */}
            <Card className="flex w-full text-center">
              <CardHeader className="flex flex-col items-center justify-center space-y-3">
                <UploadCloud className="w-12 h-12 text-blue-500" />
                <CardTitle>
                  <H3>Upload Your Marketing Photos</H3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Add your product images, event shots, or brand visuals to your
                  personal image library. The more you upload, the smarter and
                  more dynamic your content becomes.
                </p>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="flex w-full text-center">
              <CardHeader className="flex flex-col items-center justify-center space-y-3">
                <Sparkles className="w-12 h-12 text-blue-500" />
                <CardTitle>
                  <H3>AI Generates Captions for You</H3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Photomata writes engaging captions, complete with hashtags and
                  brand-aligned tone — tailored for each photo in your
                  collection.
                </p>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="flex w-full text-center">
              <CardHeader className="flex flex-col items-center justify-center space-y-3">
                <Clock className="w-12 h-12 text-blue-500" />
                <CardTitle>
                  <H3>Your Feed Stays Active — Automatically</H3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Our smart rotation system keeps your feed alive. Photomata
                  schedules and refreshes your posts, so your social media stays
                  consistent even when you’re not online.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* <div className="flex flex-col mt-20 w-full">
          <section className="bg-gray-100 flex flex-row justify-center w-full">
            <div className="flex w-full justify-center p-16">
              <div className="w-full h-64 rounded-xl overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                  alt="Analytics dashboard illustration"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col w-full py-16 pr-16">
              <H2>Your Photo Library Becomes a Content Powerhouse</H2>
              <p>
                Photomata transforms your existing marketing photos into a
                steady stream of posts. Upload once, and let the app keep your
                social pages alive with fresh, relevant content.
              </p>

              <Button size="sm" variant="outline" className="w-25 mt-5">
                CTA
              </Button>
            </div>
          </section>
          <section className="flex flex-row justify-center w-full">
            <div className="flex flex-col w-full py-16 pl-20">
              <H2>Automation That Feels Personal</H2>
              <p>
                Every post sounds like you. Our AI adapts to your brand voice —
                whether friendly, playful, or professional — ensuring your
                captions connect authentically with your audience.
              </p>

              <Button size="sm" variant="outline" className="w-25 mt-5">
                CTA
              </Button>
            </div>
            <div className="flex w-full justify-center p-16">
              <div className="w-full h-64 rounded-xl overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
                  alt="Teamwork concept"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </section>
          <section className="bg-gray-100 flex flex-row justify-center w-full">
            <div className="flex w-full justify-center p-16">
              <div className="w-full h-64 rounded-xl overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                  alt="Technology concept"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col w-full py-16 pr-16">
              <H2>Save Hours While Growing Your Brand</H2>
              <p>
                Photomata takes the hardest parts of social media — writing,
                planning, and scheduling — and automates them with care. You’ll
                spend less time worrying about content and more time growing
                your business.
              </p>

              <Button size="sm" variant="outline" className="w-25 mt-5">
                CTA
              </Button>
            </div>
          </section>
          <section className="flex flex-row justify-center w-full">
            <div className="flex flex-col w-full py-16 pl-20">
              <H2>Consistency Without the Stress</H2>
              <p>
                You don’t need to think about “what to post next.” Photomata
                rotates your content automatically, helping you stay visible and
                active — even on your busiest weeks.
              </p>

              <Button size="sm" variant="outline" className="w-25 mt-5">
                CTA
              </Button>
            </div>
            <div className="flex w-full justify-center p-16">
              <div className="w-full h-64 rounded-xl overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
                  alt="Teamwork concept"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </section>
        </div> */}
        <BenefitsCarousel />

        <section
          className="flex flex-col mt-20 p-15 w-full 
          bg-secondary
          text-white items-center text-center rounded-2xl shadow-xl"
        >
          <H2 className="text-4xl mb-4">
            Turn Your Photos Into a Consistent Social Media Presence.
          </H2>
          <p className="max-w-2xl text-lg">
            Photomata keeps your brand visible, relevant, and effortless —
            powered by your own content library. Upload once, and we’ll handle
            the rest.
          </p>
          <Link href="/login">
            <Button
              size="lg"
              className="mt-6 font-semibold bg-accent cursor-pointer"
            >
              Start Free Now
            </Button>
          </Link>
        </section>
        <section className="flex flex-col my-15 w-full items-center">
          <H2 className="mb-3">Frequently Asked Questions</H2>
          <Accordion type="single" collapsible className="w-5/8">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                Does Photomata automatically post for me?
              </AccordionTrigger>
              <AccordionContent>
                Yes! Once you connect your LinkedIn account, Photomata will
                automatically generate and post content for you based on your
                uploaded images — so your page stays active without you having
                to lift a finger.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>
                Is my data and LinkedIn account safe?
              </AccordionTrigger>
              <AccordionContent>
                Absolutely. Your photos, post data, and LinkedIn credentials are
                protected with secure encryption. We connect using LinkedIn’s
                official authentication system (OAuth), so Photomata never sees
                or stores your password.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>
                Can I review posts before they go live?
              </AccordionTrigger>
              <AccordionContent>
                For now, Photomata posts automatically to make your workflow
                hands-free — but manual review and approval features are coming
                soon! You’ll always stay in control of what’s shared.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>
                What happens to my data if I stop using Photomata?
              </AccordionTrigger>
              <AccordionContent>
                If you cancel your account, your images and post data are
                securely stored for 30 days in case you want to come back. After
                that, everything is permanently deleted from our system to
                protect your privacy.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>
                What if I don’t have a lot of images to upload yet?
              </AccordionTrigger>
              <AccordionContent>
                That’s totally fine! You can start with just a few marketing
                photos. Photomata will rotate and reuse them intelligently until
                you upload more. The goal is to keep your page active, even when
                you’re short on new content.
              </AccordionContent>
            </AccordionItem>{" "}
            <AccordionItem value="item-6">
              <AccordionTrigger>
                Which social platforms do you support?
              </AccordionTrigger>
              <AccordionContent>
                Right now, Photomata works exclusively with LinkedIn — perfect
                for professionals and small businesses building their brand. But
                we’re already working on expanding to Facebook, Instagram, and X
                (Twitter) soon!
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>
                Will the AI post anything random or off-brand?
              </AccordionTrigger>
              <AccordionContent>
                Never. Photomata only uses your uploaded photos and brand
                preferences to craft posts. The AI focuses on consistent,
                on-brand messaging that feels natural and relevant to your
                audience.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>
                How much does it cost to use Photomata?
              </AccordionTrigger>
              <AccordionContent>
                Photomata is currently in its early phase, and we’re offering it
                completely free to our first users. This helps us gather
                feedback and improve the app before launching paid plans in the
                future. You can start using it now at no cost!
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </div>
  );
};

export default page;
