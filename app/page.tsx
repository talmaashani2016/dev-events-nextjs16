import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";
import { posthogLogger } from "@/instrumentation";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { after } from "next/server";
import React from "react";

const page = () => {
  after(() => {
    posthogLogger?.emit({
      body: "Featured event catalogue rendered",
      severityNumber: SeverityNumber.INFO,
      attributes: {
        featured_event_count: events.length,
      },
    });
  });

  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Events You Can't Miss
      </h1>
      <p className="text-center mt-5">
        Hackthones, Meetups, and Conferences, All in one Place
      </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3> Featured Events</h3>
        <ul className="events list-none">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
