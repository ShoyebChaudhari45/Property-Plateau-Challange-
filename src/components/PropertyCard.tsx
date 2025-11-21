import { Property } from "@/data/mockProperties";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Home, MapPin, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface PropertyCardProps {
  property: Property;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onViewDetails: (property: Property) => void;
  isHighlighted?: boolean;
}

export const PropertyCard = ({ 
  property, 
  isBookmarked, 
  onToggleBookmark, 
  onViewDetails,
  isHighlighted = false 
}: PropertyCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card 
        className={`overflow-hidden cursor-pointer transition-all ${
          isHighlighted ? 'ring-2 ring-primary shadow-lg' : 'hover:shadow-lg'
        }`}
        onClick={() => onViewDetails(property)}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-transform hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant={property.type === "Rent" ? "default" : "secondary"}>
              {property.type}
            </Badge>
            <Badge variant="outline" className="bg-card/90 backdrop-blur">
              {property.bedrooms} BHK
            </Badge>
          </div>
          <Button
            size="icon"
            variant={isBookmarked ? "default" : "secondary"}
            className="absolute top-3 right-3 bg-card/90 backdrop-blur hover:bg-card"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(property.id);
            }}
          >
            <Heart className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </Button>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{property.title}</h3>
          <div className="flex items-center text-muted-foreground text-sm mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="line-clamp-1">{property.address}</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Home className="h-4 w-4" />
              <span>{property.area} sqft</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-primary">
                ₹{property.price.toLocaleString("en-IN")}
                {property.type === "Rent" && <span className="text-sm text-muted-foreground">/mo</span>}
              </p>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(property);
              }}
            >
              Details
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
