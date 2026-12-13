"use client";

import dynamic from "next/dynamic";

const Oneko = dynamic(() => import("@/components/oneko"), { ssr: false });

const portfolioBubbles = [
  "Welcome to Kunal's portfolio!",
  "Full-Stack · Cloud · DevOps",
  "Check out my projects below!",
  "Open to new opportunities!",
  "Say hi in the Contact section!",
  "Try Light / Dark mode up top",
];

export default function CursorCat() {
  return (
    <Oneko
      skin="calico"
      meow={false}
      sleepEnabled
      followCursor
      scale={1.3}
      bubbleText={portfolioBubbles}
    />
  );
}
