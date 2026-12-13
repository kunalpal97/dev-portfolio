"use client";

import dynamic from "next/dynamic";

const Oneko = dynamic(() => import("@/components/oneko"), { ssr: false });

export default function CursorCat() {
  return (
    <Oneko
      skin="calico"
      meow={false}
      sleepEnabled
      followCursor
      bubbleEnabled={false}
      scale={1.3}
    />
  );
}
