"use client";

import { useEffect, useState } from "react";
import {
  Calendar as RBCalendar,
  dateFnsLocalizer,
  Event,
} from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "@/lib/css/react-big-calendar.css";
import { FaLinkedin } from "react-icons/fa";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "./ui/card";
import Preview from "./Preview";
import LinkedInPreview from "./previews/LinkedInPreview";
import axios from "axios";
import { toast } from "sonner";

const locales = { "en-US": enUS };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface BigCalendarProps {
  events: Event[];
  setUpdate: any;
}

const BigCalendar = ({ events, setUpdate }: BigCalendarProps) => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const onSelectEvent = (event: Event) => {
    setSelectedEvent(event);
    setIsOpen(true);
  };

  const handleReturnToDrafts = async (post) => {
    console.log("postdata", post.id);
    try {
      const response = await axios.patch("/api/returnToDraft", { id: post.id });

      console.log(response.data);

      setIsOpen(false);
      toast("Post moved to draft", {
        description:
          "The post has been successfully moved Scheduled to Draft and will not be published at the given date.",
        duration: 4000,
      });
      setUpdate((prev) => (prev += 1));
    } catch (e) {
      console.error(e);
    }
  };

  const handleReschedule = async (post) => {
    console.log("postdata", post.id);
    try {
      const response = await axios.patch("/api/reschedulePost", {
        id: post.id,
      });

      console.log(response.data);

      setIsOpen(false);
      toast("Post moved to scheduled", {
        description:
          "The post has been successfully moved Draft to Scheduled and will be scheduled at the given date.",
        duration: 4000,
      });
      setUpdate((prev) => (prev += 1));
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <div className="flex-1 overflow-hidden">
      <RBCalendar
        defaultView="month"
        views={["month"]}
        localizer={localizer}
        events={events}
        onSelectEvent={onSelectEvent}
        popup
        resizable
        style={{ height: "100%", width: "100%" }}
        components={{
          event: ({ event }) => (
            <span>
              {event.title.length > 10
                ? event.title.substring(0, 10) + "..."
                : event.title}
            </span>
          ),
        }}
        eventPropGetter={(event) => {
          let backgroundColor = "#4682b4"; // default blue
          if (event.status === "draft") {
            backgroundColor = "gray";
          }
          return { style: { backgroundColor, color: "white" } };
        }}
      />

      {/* Dialog for selected event */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-white max-h-[650px] overflow-auto">
          <DialogHeader className="flex flex-row items-center">
            <DialogTitle>Post Preview</DialogTitle>
            <span>
              <FaLinkedin size={25} className="text-primary" />
            </span>
          </DialogHeader>
          <LinkedInPreview
            content={selectedEvent?.title}
            postImage={selectedEvent?.image_url}
          />
          <div className="flex justify-between ">
            {selectedEvent?.status === "scheduled" ? (
              <Button
                variant="outline"
                onClick={() => handleReturnToDrafts(selectedEvent)}
              >
                Return post to draft
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => handleReschedule(selectedEvent)}
              >
                Schedule post again
              </Button>
            )}

            <Button variant="default" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BigCalendar;
