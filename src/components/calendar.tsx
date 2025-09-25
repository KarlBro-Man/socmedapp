"use client";

import { useState } from "react";
import {
  Calendar as RBCalendar,
  dateFnsLocalizer,
  Event,
} from "react-big-calendar";
import withDragAndDrop, {
  withDragAndDropProps,
} from "react-big-calendar/lib/addons/dragAndDrop";
import {
  format,
  parse,
  startOfWeek,
  getDay,
  addHours,
  startOfHour,
} from "date-fns";
import { enUS } from "date-fns/locale";

import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
// import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/lib/css/react-big-calendar.css";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const now = new Date();
const start = addHours(startOfHour(now), 1);
const end = addHours(start, 2);

const DnDCalendar = withDragAndDrop(RBCalendar);

const BigCalendar = () => {
  const [events, setEvents] = useState<Event[]>([
    {
      title: "Learn cool stuff",
      start,
      end,
    },
  ]);

  const onEventResize: withDragAndDropProps["onEventResize"] = (data) => {
    const { start, end } = data;

    setEvents((currentEvents) => {
      const updatedEvent = {
        ...currentEvents[0],
        start: new Date(start),
        end: new Date(end),
      };
      return [updatedEvent];
    });
  };

  const onEventDrop: withDragAndDropProps["onEventDrop"] = (data) => {
    const { start, end } = data;

    setEvents((currentEvents) => {
      const updatedEvent = {
        ...currentEvents[0],
        start: new Date(start),
        end: new Date(end),
      };
      return [updatedEvent];
    });
  };

  return (
    <div className="flex-1 overflow-hidden">
      <DnDCalendar
        defaultView="week"
        events={events}
        localizer={localizer}
        onEventDrop={onEventDrop}
        onEventResize={onEventResize}
        resizable
        style={{ height: "100%", width: "100%" }}
      />
    </div>
  );
};

export default BigCalendar;
