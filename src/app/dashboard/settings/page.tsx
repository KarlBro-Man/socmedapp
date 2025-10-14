"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CardLabel, Large, Muted } from "@/components/ui/Typography";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@radix-ui/react-dialog";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface BrandDetails {
  brandName?: string;
  industry?: string;
  audience?: string;
}

interface Preferences {
  tone?: string;
  length?: string;
  contentFocus?: string[];
}

const Page = () => {
  const [brandDetails, setBrandDetails] = useState<BrandDetails>({});
  const [preferences, setPreferences] = useState<Preferences>({});
  const [postInterval, setPostInterval] = useState<string>();
  const [draftQuantity, setdraftQuantity] = useState<string>();
  const [timeSlot, setTimeSlot] = useState<string>();
  const [smartSchedulingOpt, setSmartSchedulingOpt] = useState<boolean>(false);
  const [notifNewPost, setNotifNewPost] = useState<boolean>(false);
  const [notifFailedPost, setNotifFailedPost] = useState<boolean>(false);
  const [notifNewDraft, setNotifNewDraft] = useState<boolean>(false);
  const [dbBrandDetails, setDbBrandDetails] = useState<BrandDetails>({});
  const [dbPreferences, setDbPreferences] = useState<Preferences>({});
  const [time, setTime] = useState("10:30:00");

  useEffect(() => {
    const setDbData = async () => {
      try {
        console.log("dbdata");
        const getBrandDetailsResponse = (
          await axios.get("/api/getBrandDetails")
        ).data.data;
        const getPreferencesResponse = (await axios.get("/api/getPreferences"))
          .data.data;
        const getGeneralSettingsResponse = (
          await axios.get("/api/getGeneralSettings")
        ).data.data;

        console.log(getBrandDetailsResponse);
        console.log(getPreferencesResponse);
        console.log(getGeneralSettingsResponse);

        setDbBrandDetails({
          brandName: getBrandDetailsResponse?.business_name,
          industry: getBrandDetailsResponse?.industry,
          audience: getBrandDetailsResponse?.audience,
        });
        setDbPreferences({
          tone: getPreferencesResponse?.tone,
          length: getPreferencesResponse?.length,
          contentFocus: getPreferencesResponse?.content_focus
            ? getPreferencesResponse.content_focus.split(",")
            : [],
        });
      } catch (e) {
        console.error(e);
      }
    };
    setDbData();
  }, []);

  // when DB data is ready, prefill preferences content focus
  useEffect(() => {
    if (dbPreferences.contentFocus && preferences.contentFocus === undefined) {
      setPreferences((prev) => ({
        ...prev,
        contentFocus: dbPreferences.contentFocus,
      }));
    }
  }, [dbPreferences]);

  const handleContentFocus = (id) => {
    setPreferences((prev) => {
      const current = prev.contentFocus || [];

      if (current.includes(id)) {
        // Remove the item
        return {
          ...prev,
          contentFocus: current.filter((item) => item !== id),
        };
      } else if (current.length < 2) {
        // Add the item if less than 2
        return {
          ...prev,
          contentFocus: [...current, id],
        };
      } else {
        // Already 2 selected, do nothing
        return prev;
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit");
    console.log(time);
    const brandDetailsData = brandDetails;
    const preferencesData = {
      ...preferences,
      contentFocus: Array.isArray(preferences.contentFocus)
        ? preferences.contentFocus.join(",")
        : preferences.contentFocus || "",
    };

    console.log(brandDetailsData);
    console.log(preferencesData);
    console.log(postInterval);
    console.log(draftQuantity);
    console.log(timeSlot);
    console.log(smartSchedulingOpt);
    console.log(notifNewPost);
    console.log(notifFailedPost);
    console.log(notifNewDraft);

    const brandDetailsResponse = await axios.post(
      "/api/saveBrandDetails",
      brandDetailsData
    );
    const preferencesResponse = await axios.post(
      "/api/savePreferences",
      preferencesData
    );
    const generalSettingsResponse = await axios.post(
      "/api/saveGeneralSettings",
      {
        postInterval: postInterval,
        draftQuantity: draftQuantity,
        timeSlot: timeSlot,
        smartSchedulingOpt: smartSchedulingOpt,
        notifNewPost: notifNewPost,
        notifFailedPost: notifFailedPost,
        notifNewDraft: notifNewDraft,
      }
    );

    console.log(brandDetailsResponse.data);
    console.log(preferencesResponse.data);
    console.log(generalSettingsResponse.data);
    toast("Settings updated", {
      description: "All your changes have been saved successfully.",
      duration: 4000,
    });
  };
  return (
    <div className="flex flex-col min-h-screen px-[24px] py-[32px]">
      <Card className="flex flex-col min-h-full pt-[32px] px-[32px]">
        <div>
          <Large>Settings</Large>
          <Muted>
            Update your business information anytime. This helps us keep your
            posts aligned with your brand
          </Muted>
        </div>
        <form id="settingsForm" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-8">
            {/* Brand Details Section*/}
            <Card className="flex flex-col px-[32px] w-4/7">
              <div>
                <Large className="text-[18px] text-secondary">
                  Brand Details
                </Large>
                <Muted>How often should AI draft posts for you?</Muted>
              </div>
              {/* Brand Name Field*/}
              <div className="flex flex-col gap-2">
                <label htmlFor="brandName">
                  <CardLabel className="text-secondary">
                    Business/Brand Name
                  </CardLabel>
                </label>
                <input
                  onChange={(e) =>
                    setBrandDetails((prev) => ({
                      ...prev,
                      brandName: e.target.value,
                    }))
                  }
                  id="brandName"
                  type="text"
                  placeholder={dbBrandDetails.brandName}
                  className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background 
                           file:border-0 file:bg-transparent file:text-sm file:font-medium 
                           placeholder:text-muted-foreground 
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
              {/* Industry Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="industry">
                  <CardLabel className="text-secondary">
                    What industry are you in?
                  </CardLabel>
                </label>
                <Select
                  value={brandDetails.industry}
                  onValueChange={(value) =>
                    setBrandDetails((prev) => ({ ...prev, industry: value }))
                  }
                >
                  <SelectTrigger id="industry" className="w-[300px]">
                    <SelectValue placeholder={dbBrandDetails.industry} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tech">Technology</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="food">Food & Beverage</SelectItem>
                    <SelectItem value="health">Health & Wellness</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Target Audience Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="targetAudience">
                  <CardLabel className="text-secondary">
                    Who is your target audience?
                  </CardLabel>
                </label>
                <Select
                  value={brandDetails.audience}
                  onValueChange={(value) =>
                    setBrandDetails((prev) => ({ ...prev, audience: value }))
                  }
                >
                  <SelectTrigger id="targetAudience" className="w-[300px]">
                    <SelectValue placeholder={dbBrandDetails.audience} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="genz">Gen Z (18–24)</SelectItem>
                    <SelectItem value="millennials">
                      Millennials (25–40)
                    </SelectItem>
                    <SelectItem value="genx">Gen X (41–56)</SelectItem>
                    <SelectItem value="boomers">Baby Boomers (57+)</SelectItem>
                    <SelectItem value="business">Businesses / B2B</SelectItem>
                    <SelectItem value="all">General Audience</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>

            {/* Preference Section */}
            <Card className="flex flex-col px-[32px] w-4/7">
              <div>
                <Large className="text-[18px] text-secondary">
                  Content Style
                </Large>
                <Muted>
                  Change how your posts sound and what type of content we
                  prioritize for you
                </Muted>
              </div>
              {/* Tone Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="tone">
                  <CardLabel className="text-secondary">
                    What tone do you want your posts to have?
                  </CardLabel>
                </label>
                <input
                  onChange={(e) =>
                    setPreferences((prev) => ({
                      ...prev,
                      tone: e.target.value,
                    }))
                  }
                  id="tone"
                  type="text"
                  placeholder={dbPreferences.tone}
                  className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm 
                             placeholder:text-muted-foreground 
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
              {/* Post Length Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="length">
                  <CardLabel className="text-secondary">
                    How long should your posts usually be?
                  </CardLabel>
                </label>
                <Select
                  value={preferences.length}
                  onValueChange={(value) =>
                    setPreferences((prev) => ({ ...prev, length: value }))
                  }
                >
                  <SelectTrigger id="length" className="w-[300px]">
                    <SelectValue placeholder={dbPreferences.length} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="short">Short (1–2 sentences)</SelectItem>
                    <SelectItem value="medium">
                      Medium (1–2 paragraphs)
                    </SelectItem>
                    <SelectItem value="long">Long-form (blog-style)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {/* Content Focus Field */}
              <div className="flex flex-col gap-2">
                <label>
                  <CardLabel className="text-secondary">
                    What type of content do you want to focus on? (choose up to
                    2)
                  </CardLabel>
                </label>

                <div className="flex flex-col gap-2">
                  {[
                    { id: "educational", label: "Educational / Tips" },
                    { id: "promotional", label: "Promotional / Offers" },
                    {
                      id: "storytelling",
                      label: "Storytelling / Behind-the-scenes",
                    },
                    { id: "industry", label: "Industry News / Trends" },
                    {
                      id: "engagement",
                      label: "Engagement (polls, questions)",
                    },
                  ].map((option) => (
                    <div key={option.id} className="flex items-center gap-2">
                      <input
                        onChange={() => handleContentFocus(option.id)}
                        checked={
                          preferences.contentFocus?.includes(option.id) ?? false
                        }
                        type="checkbox"
                        id={option.id}
                        name="content"
                        value={option.id}
                        className="h-4 w-4 rounded border-gray-300 text-primary 
                                   focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      />
                      <label htmlFor={option.id} className="text-sm">
                        {option.label}
                      </label>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground">
                  You can select up to 2 options.
                </p>
              </div>
            </Card>
            {/* Schedule Settings Section */}
            <Card className="flex flex-col px-[32px] w-4/7">
              <div>
                <Large className="text-[18px] text-secondary">
                  Schedule Settings
                </Large>
                <Muted>Choose how your posts should be scheduled.</Muted>
              </div>

              {/* Scheduling Mode Selector */}
              <div className="mt-4 flex flex-col gap-3">
                <label>
                  <CardLabel className="text-secondary">
                    Scheduling Mode
                  </CardLabel>
                </label>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSmartSchedulingOpt(false)}
                    className={`flex-1 border rounded-xl p-4 text-left transition ${
                      !smartSchedulingOpt
                        ? "border-primary bg-primary/5"
                        : "border-muted hover:border-primary/30"
                    }`}
                  >
                    <div className="font-medium text-secondary">
                      Manual Scheduling
                    </div>
                    <p className="text-sm text-muted-foreground">
                      You’ll select the exact timeslots for each post.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSmartSchedulingOpt(true)}
                    className={`flex-1 border rounded-xl p-4 text-left transition ${
                      smartSchedulingOpt
                        ? "border-primary bg-primary/5"
                        : "border-muted hover:border-primary/30"
                    }`}
                  >
                    <div className="font-medium text-secondary">
                      Automatic Scheduling
                    </div>
                    <p className="text-sm text-muted-foreground">
                      AI will automatically find the best posting times.
                    </p>
                  </button>
                </div>
              </div>

              {/* Manual Mode Fields */}
              {!smartSchedulingOpt && (
                <div className="mt-6 flex flex-col gap-2">
                  <label htmlFor="timeSlots">
                    <CardLabel className="text-secondary">
                      Preferred Time to Post
                    </CardLabel>
                  </label>
                  <Input
                    type="time"
                    id="time-picker"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none w-fit"
                  />
                </div>
              )}

              {/* Automatic Mode Placeholder (disabled) */}
              {smartSchedulingOpt && (
                <div className="mt-6 text-sm text-muted-foreground border rounded-lg border-dashed p-4 bg-muted/20">
                  <p>Automatic scheduling setup is coming soon.</p>
                </div>
              )}
            </Card>

            {/* Danger Zone */}
            <Card className="flex flex-col px-[32px] w-4/7 border-destructive border">
              <div>
                <Large className="text-[18px] text-destructive">
                  Danger Zone
                </Large>
                <Muted>
                  Deleting your account is permanent and cannot be undone.
                </Muted>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <CardLabel className="text-secondary">
                  Permanently delete your account
                </CardLabel>
                <Muted className="text-sm">
                  This will remove all your posts, preferences, and brand data
                  from our servers.
                </Muted>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="destructive" className="w-fit mt-4">
                      Delete Account
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Are you absolutely sure?</DialogTitle>
                      <DialogDescription>
                        This action cannot be undone. This will permanently
                        delete your account and all associated data.
                      </DialogDescription>
                    </DialogHeader>

                    <div className="flex justify-end gap-2 mt-4">
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button
                        variant="destructive"
                        onClick={async () => {
                          try {
                            const res = await axios.delete(
                              "/api/deleteAccount"
                            );
                            toast("Account deleted", {
                              description:
                                "Your account and all related data have been permanently removed.",
                              duration: 4000,
                            });
                            // optionally redirect user to login page
                            window.location.href = "/login";
                          } catch (error) {
                            console.error(error);
                            toast("Error deleting account", {
                              description:
                                "An unexpected error occurred. Please try again later.",
                              duration: 4000,
                            });
                          }
                        }}
                      >
                        Yes, delete my account
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </Card>

            {/* <Card className="flex flex-col px-[32px] w-4/7">
              <div>
                <Large className="text-[18px] text-secondary">
                  Generation Settings
                </Large>
                <Muted>How often should AI draft posts for you?</Muted>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="brandName">
                  <CardLabel className="text-secondary">Interval</CardLabel>
                </label>
                <input
                  onChange={(e) => setPostInterval(e.target.value)}
                  id="brandName"
                  type="text"
                  placeholder="e.g. Acme Co."
                  className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background 
                           file:border-0 file:bg-transparent file:text-sm file:font-medium 
                           placeholder:text-muted-foreground 
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="brandName">
                  <CardLabel className="text-secondary">
                    Draft Quantity
                  </CardLabel>
                </label>
                <input
                  onChange={(e) => setdraftQuantity(e.target.value)}
                  id="brandName"
                  type="text"
                  placeholder="e.g. Acme Co."
                  className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background 
                           file:border-0 file:bg-transparent file:text-sm file:font-medium 
                           placeholder:text-muted-foreground 
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
            </Card>
            <Card className="flex flex-col px-[32px] w-4/7">
              <div>
                <Large className="text-[18px] text-secondary">
                  Notifications
                </Large>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-row gap-2">
                  <input
                    onChange={() =>
                      setNotifNewDraft((prev) =>
                        prev === false ? true : false
                      )
                    }
                    type="checkbox"
                    id="notifDraftPost"
                    name="content"
                    checked={notifNewDraft}
                    className="h-4 w-4 rounded border-gray-300 text-primary 
                                   focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  />
                  <label
                    htmlFor="notifDraftPost "
                    className="text-sm text-secondary"
                  >
                    Notify when a new drafted post has been created
                  </label>
                </div>
                <div className="flex flex-row gap-2">
                  <input
                    onChange={() =>
                      setNotifNewPost((prev) => (prev === false ? true : false))
                    }
                    type="checkbox"
                    id="notifPublished"
                    name="content"
                    checked={notifNewPost}
                    className="h-4 w-4 rounded border-gray-300 text-primary 
                                   focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  />
                  <label
                    htmlFor="notifPublished "
                    className="text-sm text-secondary"
                  >
                    Notify when scheduled post is published
                  </label>
                </div>
                <div className="flex flex-row gap-2">
                  <input
                    onChange={() =>
                      setNotifFailedPost((prev) =>
                        prev === false ? true : false
                      )
                    }
                    type="checkbox"
                    id="notifFailedPublish"
                    name="content"
                    checked={notifFailedPost}
                    className="h-4 w-4 rounded border-gray-300 text-primary 
                                   focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  />
                  <label
                    htmlFor="notifFailedPublish "
                    className="text-sm text-secondary"
                  >
                    Notify on failed publish
                  </label>
                </div>
              </div>
            </Card> */}
          </div>
          <br />
          <Button type="submit">Save</Button>
        </form>
      </Card>
    </div>
  );
};

export default Page;
