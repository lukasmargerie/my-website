import React from 'react';
import { MapPin } from 'lucide-react';
interface LocationCardProps {
  type: string;
  hours: string;
  address: string;
  city: string;
}
const LocationCard: React.FC<LocationCardProps> = ({
  type,
  hours,
  address,
  city
}) => <div className="flex flex-col items-center text-center space-y-4 p-6" data-magicpath-id="0" data-magicpath-path="LocationsSection.tsx">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center" data-magicpath-id="1" data-magicpath-path="LocationsSection.tsx">
      <MapPin className="w-6 h-6 text-primary" data-magicpath-id="2" data-magicpath-path="LocationsSection.tsx" />
    </div>
    <div className="space-y-2" data-magicpath-id="3" data-magicpath-path="LocationsSection.tsx">
      <h3 className="text-lg font-semibold text-foreground" data-magicpath-id="4" data-magicpath-path="LocationsSection.tsx">{type}</h3>
      <p className="text-sm text-muted-foreground" data-magicpath-id="5" data-magicpath-path="LocationsSection.tsx">{hours}</p>
      <div className="space-y-1" data-magicpath-id="6" data-magicpath-path="LocationsSection.tsx">
        <p className="text-sm text-primary font-medium" data-magicpath-id="7" data-magicpath-path="LocationsSection.tsx">{address}</p>
        <p className="text-sm text-primary font-medium" data-magicpath-id="8" data-magicpath-path="LocationsSection.tsx">{city}</p>
      </div>
    </div>
  </div>;
const LocationsSection: React.FC = () => {
  const locations = [{
    type: "Retail store",
    hours: "Mon-Sat 9am to 5pm.",
    address: "150 Brunswick Street",
    city: "Fitzroy VIC 3065 AU"
  }, {
    type: "Showroom",
    hours: "Mon-Fri 9am to 5pm.",
    address: "50 Flinders Street",
    city: "Melbourne VIC 3000 AU"
  }, {
    type: "Head office",
    hours: "Mon-Fri 9am to 5pm.",
    address: "100 Smith Street",
    city: "Collingwood VIC 3066 AU"
  }] as any[];
  return <section className="w-full py-16 px-4 bg-background" data-magicpath-id="9" data-magicpath-path="LocationsSection.tsx">
      <div className="max-w-6xl mx-auto" data-magicpath-id="10" data-magicpath-path="LocationsSection.tsx">
        {/* Header Section */}
        <div className="text-center mb-12 space-y-4" data-magicpath-id="11" data-magicpath-path="LocationsSection.tsx">
          <p className="text-sm font-medium text-primary uppercase tracking-wide" data-magicpath-id="12" data-magicpath-path="LocationsSection.tsx">
            Contact us
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-magicpath-id="13" data-magicpath-path="LocationsSection.tsx">
            Our locations
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-magicpath-id="14" data-magicpath-path="LocationsSection.tsx">
            Come visit our friendly team at one of our offices.
          </p>
        </div>

        {/* Map Container */}
        <div className="mb-16 rounded-lg overflow-hidden shadow-lg" data-magicpath-id="15" data-magicpath-path="LocationsSection.tsx">
          <div className="relative w-full h-96 md:h-[500px]" data-magicpath-id="16" data-magicpath-path="LocationsSection.tsx">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d201879.04352709655!2d144.7645!3d-37.8136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce7e33!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus" width="100%" height="100%" style={{
            border: 0
          }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Nice UI Locations Map" className="w-full h-full" data-magicpath-id="17" data-magicpath-path="LocationsSection.tsx" />
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12" data-magicpath-id="18" data-magicpath-path="LocationsSection.tsx">
          {locations.map((location, index) => <LocationCard key={index} type={location.type} hours={location.hours} address={location.address} city={location.city} data-magicpath-id="19" data-magicpath-path="LocationsSection.tsx" />)}
        </div>
      </div>
    </section>;
};
export default LocationsSection;