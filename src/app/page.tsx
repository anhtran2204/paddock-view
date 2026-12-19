"use client";

import { Button } from "@/components/ui/button";

function onClick() {
  alert("Button was clicked!");
}

export default function Home() {
  return (
    <div className="block w-full mx-12 md:mx-8 lg:mx-6">
      <div className="flex flex-1 flex-col py-4 px-4 md:py-6 md:px-6 gap-4 md:gap-6 relative z-20 overflow-auto">
        <div className="grid grid-cols-5 gap-4 p-4 outline outline-primary">
          <div className="h-30 flex flex-col p-4 outline outline-white">
            <div className="flex flex-col">
              <h1 className="text-xl font-bold">News</h1>
            </div>
          </div>
          <div className="col-span-3 flex flex-col p-4 outline outline-white">
            <div className="flex flex-col">
              <h1 className="text-xl font-bold">Schedule</h1>
            </div>
          </div>
          <div className="h-30 flex flex-col p-4 outline outline-white">
            <div className="flex flex-col">
              <h1 className="text-xl font-bold">Standings</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
