"use client";
import { useState, useEffect } from "react";
import { MISSIONS } from "~/constants/data";
import { MissionCard } from "~/components/general/about/missions/misson-card";
import { useMissionStore } from "~/hooks/use-mission";
import { Container } from "~/components/common/container";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "~/components/ui/carousel";
import { cn } from "~/lib/utils";

export const MissionSection = () => {
  const { mission, setMission } = useMissionStore();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  // Initialize with first mission
  useEffect(() => {
    if (MISSIONS[0] && !mission.id) {
      setMission(MISSIONS[0]);
    }
  }, [mission.id, setMission]);

  const [slidesCount, setSlidesCount] = useState(0);

  // Track carousel slide changes and calculate total slides
  useEffect(() => {
    if (!api) {
      return;
    }

    const updateCurrent = () => {
      setCurrent(api.selectedScrollSnap());
      setSlidesCount(api.scrollSnapList().length);
    };

    updateCurrent();
    api.on("select", updateCurrent);
    api.on("reInit", updateCurrent);

    // Handle window resize to recalculate slides
    const handleResize = () => {
      setTimeout(updateCurrent, 100);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      api.off("select", updateCurrent);
      api.off("reInit", updateCurrent);
      window.removeEventListener("resize", handleResize);
    };
  }, [api]);

  return (
    <Container className="col-span-12 mt-8 gap-4 sm:mt-12 md:mt-16 lg:mt-20">
      {/* Mission Cards Carousel */}
      <div className="w-full">
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {MISSIONS.map((missionItem) => (
              <CarouselItem
                key={missionItem.id}
                className="pl-2 basis-full sm:basis-1/2 md:pl-4 lg:basis-1/4"
              >
                <MissionCard
                  className="h-full"
                  title={missionItem.title}
                  id={missionItem.id}
                  description={missionItem.description}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Pagination Dots */}
        {slidesCount > 1 && (
          <div className="mt-6 flex justify-center gap-2 sm:mt-8">
            {Array.from({ length: slidesCount }).map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  current === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-secondary/50 hover:bg-secondary/70"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Mission display - Below the carousel */}
      <Container className="my-8 grid gap-4 sm:my-12 sm:gap-5 md:my-20 md:gap-6 lg:my-32">
        <h2 className="font-montserrat text-2xl leading-tight text-primary sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
          {mission.title}
        </h2>
        <p className="text-lg leading-relaxed sm:text-xl md:text-2xl">
          {mission.description}
        </p>
      </Container>
    </Container>
  );
};
