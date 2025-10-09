"use client";

import { useState } from "react";
import {
  Calendar as RBCalendar,
  dateFnsLocalizer,
  Event,
} from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "@/lib/css/react-big-calendar.css";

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
}

const BigCalendar = ({ events }: BigCalendarProps) => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const onSelectEvent = (event: Event) => {
    setSelectedEvent(event);
    setIsOpen(true);
  };

  return (
    <div className="flex-1 overflow-hidden">
      <RBCalendar
        defaultView="month"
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
      />

      {/* Dialog for selected event */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-white">
          <DialogHeader className="flex flex-row items-center">
            <DialogTitle>Post Preview</DialogTitle>
            <span>LinkedIn</span>
          </DialogHeader>
          <LinkedInPreview content={selectedEvent?.title} />
          <div className="flex justify-end">
            <Button variant="secondary" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BigCalendar;
