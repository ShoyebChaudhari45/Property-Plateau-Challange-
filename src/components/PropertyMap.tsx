// @ts-nocheck
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Property } from "@/data/mockProperties";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in React Leaflet
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import iconRetina from "leaflet/dist/images/marker-icon-2x.png";

const DefaultIcon = L.icon({
  iconUrl: icon,
  iconRetinaUrl: iconRetina,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom highlighted marker
const HighlightedIcon = L.icon({
  iconUrl: icon,
  iconRetinaUrl: iconRetina,
  shadowUrl: iconShadow,
  iconSize: [35, 57],
  iconAnchor: [17, 57],
  popupAnchor: [1, -48],
  shadowSize: [51, 51],
  className: "highlighted-marker",
});

interface PropertyMapProps {
  properties: Property[];
  onMarkerClick: (property: Property) => void;
  highlightedProperty?: string;
}

// Component to fit map bounds
const MapBounds = ({ properties }: { properties: Property[] }) => {
  const map = useMap();

  useEffect(() => {
    if (properties.length > 0) {
      const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [properties, map]);

  return null;
};

// Separate component for markers to ensure proper context
const PropertyMarkers = ({ 
  properties, 
  highlightedProperty, 
  onMarkerClick 
}: {
  properties: Property[];
  highlightedProperty?: string;
  onMarkerClick: (property: Property) => void;
}) => {
  return (
    <>
      {properties.map((property) => (
        <Marker
          key={property.id}
          position={[property.lat, property.lng]}
          icon={highlightedProperty === property.id ? HighlightedIcon : DefaultIcon}
          eventHandlers={{
            click: () => onMarkerClick(property),
          }}
        >
          <Popup>
            <div className="min-w-[200px]">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-32 object-cover rounded mb-2"
              />
              <h3 className="font-semibold text-sm mb-1">{property.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{property.address}</p>
              <p className="font-bold text-primary">
                ₹{property.price.toLocaleString("en-IN")}
                {property.type === "Rent" && <span className="text-xs">/mo</span>}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

export const PropertyMap = ({ properties, onMarkerClick, highlightedProperty }: PropertyMapProps) => {
  // Default center if no properties
  const defaultCenter: [number, number] = [20.5937, 78.9629]; // India center

  if (properties.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-muted rounded-lg">
        <p className="text-muted-foreground">No properties to display on map</p>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={defaultCenter}
        zoom={5}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <MapBounds properties={properties} />
        <PropertyMarkers 
          properties={properties} 
          highlightedProperty={highlightedProperty}
          onMarkerClick={onMarkerClick}
        />
      </MapContainer>
    </div>
  );
};
