import { Property } from "@/data/mockProperties";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Home, MapPin, Heart, CheckCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PropertyDrawerProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export const PropertyDrawer = ({ 
  property, 
  isOpen, 
  onClose, 
  isBookmarked, 
  onToggleBookmark 
}: PropertyDrawerProps) => {
  if (!property) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh]">
        <SheetHeader className="pb-4">
          <SheetTitle className="text-2xl">{property.title}</SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(100%-5rem)]">
          <div className="space-y-6">
            {/* Image */}
            <div className="relative h-64 rounded-lg overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <Badge variant={property.type === "Rent" ? "default" : "secondary"}>
                  {property.type}
                </Badge>
                <Badge variant="outline" className="bg-card/90 backdrop-blur">
                  {property.bedrooms} BHK
                </Badge>
              </div>
            </div>

            {/* Price and Bookmark */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-primary">
                  ₹{property.price.toLocaleString("en-IN")}
                  {property.type === "Rent" && <span className="text-lg text-muted-foreground">/month</span>}
                </p>
              </div>
              <Button
                size="lg"
                variant={isBookmarked ? "default" : "outline"}
                onClick={() => onToggleBookmark(property.id)}
              >
                <Heart className={`h-5 w-5 mr-2 ${isBookmarked ? 'fill-current' : ''}`} />
                {isBookmarked ? "Bookmarked" : "Bookmark"}
              </Button>
            </div>

            {/* Location */}
            <div className="flex items-center text-muted-foreground">
              <MapPin className="h-5 w-5 mr-2" />
              <span className="text-lg">{property.address}</span>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Bed className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                  <p className="text-xl font-semibold">{property.bedrooms}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Bath className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Bathrooms</p>
                  <p className="text-xl font-semibold">{property.bathrooms}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                <Home className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Area</p>
                  <p className="text-xl font-semibold">{property.area} sqft</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Features & Amenities</h3>
              <div className="grid grid-cols-2 gap-3">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button className="flex-1" size="lg">
                Contact Owner
              </Button>
              <Button className="flex-1" size="lg" variant="outline">
                Schedule Visit
              </Button>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
