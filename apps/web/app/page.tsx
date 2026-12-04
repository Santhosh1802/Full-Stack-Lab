import Hero from "@/components/home/Hero";
import EngineeringTracks from "./components/home/EngineeringTracks";

function page() {
  return (
    <div className="w-full flex flex-col">
      <Hero/>
      <EngineeringTracks/>
    </div>
  );
}

export default page;