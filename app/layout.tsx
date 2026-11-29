import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";
import { posthogLogger } from "@/instrumentation";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { after } from "next/server";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const schibsted_Grotesk = Schibsted_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const martian_Mono = Martian_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
  description: "The hub for every Event You Mustn't Miss",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  after(() => {
    posthogLogger?.emit({
      body: "Application shell rendered",
      severityNumber: SeverityNumber.INFO,
    });
  });

  return (
    <html
      lang="en"
      className={cn(
        "min-h-screen",
        "antialiased",
        schibsted_Grotesk.variable,
        martian_Mono.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body>
        <Navbar />
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
          <LightRays
            raysOrigin="top-right"
            raysColor="#5dfeca"
            raysSpeed={0.5}
            lightSpread={0.5}
            rayLength={3}
            followMouse
            mouseInfluence={0.1}
            fadeDistance={1}
            saturation={1}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
          />
        </div>
        <main>{children}</main>
      </body>
    </html>
  );
}
