"use client";
import { useMediaQuery } from "@mantine/hooks";
import { Button } from "../ui/button";
import { Beam } from "./Beam";
import { ArrowRight } from "lucide-react";

function Hero() {
  const isDesktop = useMediaQuery("(min-width:768px", false, {
    getInitialValueInEffect: true,
  });
  return (
    <div
      className={
        "flex flex-col md:flex-row w-full p-2 border-b-2 " +
        (isDesktop ? "flex-row" : "flex-col")
      }
    >
      <div className="md:w-[50%]">
        <div className="w-fit p-2 text-xs m-2 min-w-fit font-medium relative">
        
          Software Engineering Concepts
        </div>
        <div className="w-fit p-2 text-4xl font-bold m-2">
          Full-stack engineering,
          <br /> understood from first principles.
        </div>
        <div className="w-fit p-2 text-sm m-2 min-w-fit font-medium">
          Structured technical documentation, runnable code sandboxes, and
          production-grade
          <br /> architecture patterns. Learn how browsers, APIs, databases, and
          distributed systems
          <br /> actually work under load.
        </div>
        <div className="w-fit p-2 m-2 min-w-fit flex flex-row gap-2">
          <Button type="button" variant="default">
            Explore Concepts <ArrowRight />
          </Button>
          <Button type="button" variant="secondary">
            View Roadmap
          </Button>
        </div>
      </div>
      <div className="md:w-[50%]">
        <Beam />
      </div>
      <div></div>
    </div>
  );
}

export default Hero;
