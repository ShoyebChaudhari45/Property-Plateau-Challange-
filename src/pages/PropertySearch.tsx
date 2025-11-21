import { useState, useEffect, useMemo } from "react";
import { Property, mockProperties } from "@/data/mockProperties";
import { Filters, FilterState } from "@/components/Filters";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyMapWrapper } from "@/components/PropertyMapWrapper";
import { Bookmarks } from "@/components/Bookmarks";
import { PropertyDrawer } from "@/components/PropertyDrawer";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Heart, Map, Grid3x3, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PropertySearch = () => {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    city: "all",
    propertyType: "all",
    bedrooms: "all",
    minPrice: "",
    maxPrice: "",
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("bookmarkedProperties");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [highlightedProperty, setHighlightedProperty] = useState<string | undefined>();
  const [showMap, setShowMap] = useState(true);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Save bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  // Filter properties
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          property.title.toLowerCase().includes(searchLower) ||
          property.description.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // City filter
      if (filters.city !== "all" && property.city !== filters.city) {
        return false;
      }

      // Property type filter
      if (filters.propertyType !== "all" && property.type !== filters.propertyType) {
        return false;
      }

      // Bedrooms filter
      if (filters.bedrooms !== "all" && property.bedrooms.toString() !== filters.bedrooms) {
        return false;
      }

      // Price filter
      if (filters.minPrice && property.price < parseInt(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const bookmarkedProperties = mockProperties.filter((p) => bookmarkedIds.includes(p.id));

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
    setHighlightedProperty(property.id);
  };

  const handleMarkerClick = (property: Property) => {
    setSelectedProperty(property);
    setHighlightedProperty(property.id);
    // Scroll to property in list
    const element = document.getElementById(`property-${property.id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      city: "all",
      propertyType: "all",
      bedrooms: "all",
      minPrice: "",
      maxPrice: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">PropFinder</h1>
              <p className="text-sm text-muted-foreground">Find your dream property</p>
            </div>
            <div className="flex items-center gap-2">
              {/* Mobile filters toggle */}
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                {showFilters ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
              {/* Map/Grid toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMap(!showMap)}
              >
                {showMap ? <Grid3x3 className="h-4 w-4 mr-2" /> : <Map className="h-4 w-4 mr-2" />}
                {showMap ? "List" : "Map"}
              </Button>
              {/* Bookmarks toggle */}
              <Button
                variant={showBookmarks ? "default" : "outline"}
                size="sm"
                onClick={() => setShowBookmarks(!showBookmarks)}
              >
                <Heart className={`h-4 w-4 mr-2 ${showBookmarks ? 'fill-current' : ''}`} />
                Bookmarks {bookmarkedIds.length > 0 && `(${bookmarkedIds.length})`}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Filters Sidebar - Desktop always visible, Mobile toggleable */}
          <aside className={`w-80 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Filters filters={filters} onFilterChange={setFilters} onReset={resetFilters} />
          </aside>

          {/* Property List */}
          <main className="flex-1 min-w-0">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-muted-foreground">
                Found <span className="font-semibold text-foreground">{filteredProperties.length}</span> properties
              </p>
            </div>
            <ScrollArea className="h-[calc(100vh-12rem)]">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 pb-4">
                <AnimatePresence mode="popLayout">
                  {filteredProperties.map((property) => (
                    <div key={property.id} id={`property-${property.id}`}>
                      <PropertyCard
                        property={property}
                        isBookmarked={bookmarkedIds.includes(property.id)}
                        onToggleBookmark={toggleBookmark}
                        onViewDetails={handleViewDetails}
                        isHighlighted={highlightedProperty === property.id}
                      />
                    </div>
                  ))}
                </AnimatePresence>
              </div>
              {filteredProperties.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No properties found matching your criteria</p>
                  <Button onClick={resetFilters}>Clear Filters</Button>
                </div>
              )}
            </ScrollArea>
          </main>

          {/* Map/Bookmarks Sidebar */}
          <aside className="w-96 flex-shrink-0 hidden lg:block">
            <div className="sticky top-24 h-[calc(100vh-8rem)]">
              {showBookmarks ? (
                <Bookmarks
                  bookmarkedProperties={bookmarkedProperties}
                  onToggleBookmark={toggleBookmark}
                  onViewDetails={handleViewDetails}
                />
              ) : showMap ? (
                <PropertyMapWrapper
                  properties={filteredProperties}
                  onMarkerClick={handleMarkerClick}
                  highlightedProperty={highlightedProperty}
                />
              ) : null}
            </div>
          </aside>
        </div>
      </div>

      {/* Property Details Drawer */}
      <PropertyDrawer
        property={selectedProperty}
        isOpen={selectedProperty !== null}
        onClose={() => {
          setSelectedProperty(null);
          setHighlightedProperty(undefined);
        }}
        isBookmarked={selectedProperty ? bookmarkedIds.includes(selectedProperty.id) : false}
        onToggleBookmark={toggleBookmark}
      />
    </div>
  );
};

export default PropertySearch;
