"use client";

import { FULLSTACK_CONCEPTS } from "@/config/concepts";
import ConceptsCards from "./ConceptsCards";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function EngineeringTracks() {
  return (
    <div className="p-2 w-full">
      <div className="flex flex-row justify-between">
        <div className="flex flex-col p-2">
          <p className="text-2xl font-bold">Core engineering tracks</p>
          <p className="text-sm">
            Browse structured technical guides grouped by stack layer.
          </p>
        </div>
        <div>
          <Button type="button" variant="link" className="w-full">
            <Link href="/concepts">
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-4 p-4">
        {FULLSTACK_CONCEPTS.slice(0, 4).map((concept) => (
          <ConceptsCards
            key={concept.title}
            title={concept.title}
            content={concept.content}
          />
        ))}
      </div>
    </div>
  );
}

export default EngineeringTracks;
