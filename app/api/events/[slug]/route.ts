import Event from "@/app/database/event.model";
import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";

type RouteParams = {
  params: Promise<{
    slug: string;
  }>;
};
//route that aaccept a slug as input -> return the event details
export async function GET(
  req: NextRequest,
  { params }: RouteParams,
): Promise<NextResponse> {
  try {
    await connectDB();
    const { slug } = await params;
    if (!slug || typeof slug !== "string" || slug.trim() == "") {
      return NextResponse.json(
        { messgae: "Invalid or missing slug parameter" },
        { status: 400 },
      );
    }
    const sanitizedSlug = slug.trim().toLocaleLowerCase();
    const event = await Event.findOne({ slug: sanitizedSlug }).lean();

    if (!event) {
      return NextResponse.json(
        { messgae: `Event with Slug '${sanitizedSlug}' not found` },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { message: "Event Fetched Successfully", event },
      { status: 200 },
    );
  } catch (error) {
    if (process.env.NODE_ENV == "development") {
      console.error("Error fetching event by slug", error);
    }
    if (error instanceof Error) {
      if (error.message.includes("MONGODB_URI")) {
        return NextResponse.json(
          { message: "Database Configuration Error" },
          { status: 500 },
        );
      }
      return NextResponse.json(
        { message: "Failed to fetch event", error: error.message },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { message: "An unexptected error occured" },
      { status: 500 },
    );
  }
}
