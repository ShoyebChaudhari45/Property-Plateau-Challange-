import { Property } from "@/data/mockProperties";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BookmarksProps {
  bookmarkedProperties: Property[];
  onToggleBookmark: (id: string) => void;
  onViewDetails: (property: Property) => void;
}

export const Bookmarks = ({ bookmarkedProperties, onToggleBookmark, onViewDetails }: BookmarksProps) => {
  if (bookmarkedProperties.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Bookmarks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Heart className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No bookmarked properties yet</p>
            <p className="text-sm mt-1">Click the heart icon on properties to bookmark them</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 fill-current" />
          Bookmarks ({bookmarkedProperties.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="space-y-3">
            {bookmarkedProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                <div className="flex gap-3 p-3">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-24 h-24 object-cover rounded"
                    onClick={() => onViewDetails(property)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 
                        className="font-semibold text-sm line-clamp-1 cursor-pointer hover:text-primary"
                        onClick={() => onViewDetails(property)}
                      >
                        {property.title}
                      </h4>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 flex-shrink-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(property.id);
                        }}
                      >
                        <Heart className="h-4 w-4 fill-current text-primary" />
                      </Button>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3 mr-1" />
                      <span className="line-clamp-1">{property.city}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant={property.type === "Rent" ? "default" : "secondary"} className="text-xs">
                        {property.type}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {property.bedrooms} BHK
                      </Badge>
                    </div>
                    <p className="font-bold text-primary mt-2">
                      ₹{property.price.toLocaleString("en-IN")}
                      {property.type === "Rent" && <span className="text-xs text-muted-foreground">/mo</span>}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
