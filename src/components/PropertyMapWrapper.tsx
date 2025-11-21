import { lazy, Suspense } from "react";
import { Property } from "@/data/mockProperties";

const PropertyMap = lazy(() => import("./PropertyMapLazy"));

interface PropertyMapWrapperProps {
  properties: Property[];
  onMarkerClick: (property: Property) => void;
  highlightedProperty?: string;
}

export const PropertyMapWrapper = (props: PropertyMapWrapperProps) => {
  return (
    <Suspense
      fallback={
        <div className="h-full w-full flex items-center justify-center bg-muted rounded-lg">
          <p className="text-muted-foreground">Loading map...</p>
        </div>
      }
    >
      <PropertyMap {...props} />
    </Suspense>
  );
};
