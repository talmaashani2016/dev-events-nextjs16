import { IEvent } from "@/app/database/event.model";
import BookEvent from "@/components/BookEvent";
import EventCard from "@/components/EventCard";
import { getSimilarEventsBySlug } from "@/lib/actions/event.actions";
import { cacheLife } from "next/cache";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailItem = ({
  icon,
  alt,
  label,
}: {
  icon: string;
  alt: string;
  label: string;
}) => (
  <div className="flex row gap-2 items-center">
    <Image src={icon} alt={alt} width={17} height={17} />
    <p>{label}</p>
  </div>
);

const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
  <div className="agenda">
    <h2>Agenda</h2>
    <ul>
      {agendaItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-row gap-1.5 flex-wrap">
    {tags.map((tag) => (
      <div className="pill" key={tag}>
        {tag}
      </div>
    ))}
  </div>
);

const EventDetails = async ({ slug }: { slug: string }) => {
  "use cache";
  cacheLife("hours");
  const request = await fetch(`${BASE_URL}/api/events/${slug}`);
  if (!request.ok) return notFound();
  const data = await request.json();
  if (!data?.event?.description) return notFound();

  const {
    description,
    image,
    overview,
    tags,
    date,
    time,
    location,
    mode,
    agenda,
    audience,
    organizer,
  } = data.event;

  const booking = 10;

  const similarEvents: IEvent[] = await getSimilarEventsBySlug(slug);

  return (
    <section id="event">
      <div className="header">
        <h1>Event Description</h1>
        <p>{description}</p>
      </div>
      <div className="details">
        {/* Left Side - Event Content */}
        <div className="content">
          <Image
            src={image}
            alt="Event Baaner"
            width={800}
            height={800}
            className="banner"
          />
          <section className="flex-col gap-2">
            <h2>Overview</h2>
            <p>{overview}</p>
          </section>

          <section className="flex-col gap-2">
            <h2>Event Details</h2>
            <EventDetailItem
              icon="/icons/calendar.svg"
              alt="calendar"
              label={date}
            />
            <EventDetailItem icon="/icons/clock.svg" alt="time" label={time} />{" "}
            <EventDetailItem
              icon="/icons/pin.svg"
              alt="location"
              label={location}
            />{" "}
            <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
            <EventDetailItem
              icon="/icons/audience.svg"
              alt="audeinance"
              label={audience}
            />
            <EventAgenda agendaItems={agenda} />
            <section className="flex-col gap-2">
              <h2>About Organizer</h2>
              <p>{organizer}</p>
            </section>
          </section>
          <EventTags tags={tags} />
        </div>
        {/* Right Side - Form regristration */}
        <aside className="booking">
          <div className="signup-card">
            <h2>Book your Spot</h2>
            {booking > 0 ? (
              <p className="text-sm">
                Joing {booking} people who have already booked thier spot!
              </p>
            ) : (
              <p className="text-sm"> Be the first to bbok your spot</p>
            )}
            <BookEvent />
          </div>
        </aside>
      </div>
      <div className="flex w-full flex-col gap-4 pt-20">
        <h2>Similar Events</h2>
        <div className="events">
          {similarEvents.length > 0 &&
            similarEvents.map((similarEvent: IEvent) => (
              <EventCard key={similarEvent.title} {...similarEvent} />
            ))}
        </div>
      </div>
    </section>
  );
};

const EventDetailsContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  return <EventDetails slug={slug} />;
};

const page = ({ params }: { params: Promise<{ slug: string }> }) => {
  return (
    <Suspense fallback={<p>Loading event...</p>}>
      <EventDetailsContent params={params} />
    </Suspense>
  );
};

export default page;
