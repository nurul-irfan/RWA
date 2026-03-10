import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, ArrowUpRight } from 'lucide-react';
import { Property } from '@/data/mockData';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  const getStatusBadge = () => {
    switch (property.investmentStatus) {
      case 'open':
        return <span className="status-badge status-open">Open</span>;
      case 'sold':
        return <span className="status-badge bg-orange-500/20 text-orange-400">Sold Out</span>;
    }
  };

  const getRentedBadge = () => {
    if (property.investmentStatus === 'rented' || property.investmentStatus === 'sold') {
      return <span className="status-badge status-rented">Fully Rented</span>;
    }
    if (property.investmentStatus === 'open') {
      return <span className="status-badge bg-accent/20 text-accent">Rental</span>;
    }
    return null;
  };


  const image =
  property?.property_media
    ?.find((m: any) => m.media_type === "image")
    ?.media_url?.[0] || "/placeholder.png";

  return (
    <Link to={`/property/${property.id}`} className="property-card group block">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
  <img
  src={image}
  alt={property.name || "Property"}
  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
/>
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        
        {/* Status Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {getStatusBadge()}
          {getRentedBadge()}
        </div>

        {/* Amenities */}
        <div className="absolute bottom-3 left-3 flex items-center gap-3">
          <div className="flex items-center gap-1 text-white/80 text-xs bg-black/40 backdrop-blur-sm px-2 py-1 rounded-lg">
            <Bed className="w-3 h-3" />
            <span>{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1 text-white/80 text-xs bg-black/40 backdrop-blur-sm px-2 py-1 rounded-lg">
            <Bath className="w-3 h-3" />
            <span>{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1 text-white/80 text-xs bg-black/40 backdrop-blur-sm px-2 py-1 rounded-lg">
            <Square className="w-3 h-3" />
            <span>{property.area}</span>
          </div>
        </div>

        {/* Arrow Button */}
        <div className="absolute bottom-3 right-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-white mb-1">{property.name}</h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin className="w-3 h-3" />
          <span>{property.location}</span>
        </div>

        {/* APY Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground">APY</span>
            <span className="text-sm font-semibold text-primary">{property.apy}%</span>
          </div>
          <div className="apy-bar">
            <div 
              className="apy-bar-fill"
              style={{ width: `${Math.min(property.apy * 5, 100)}%` }}
            />
          </div>
        </div>

        {/* Token Price */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Token Price</span>
          <span className="font-bold text-white">BNB{parseInt(property?.onchain?.rwaToken?.price)}</span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
