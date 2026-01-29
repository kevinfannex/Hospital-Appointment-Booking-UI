import { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Pharmacy {
  id: number;
  name: string;
  address: string;
  phone: string;
  distance: number;
  hours: string;
  rating: number;
  isOpen: boolean;
  services: string[];
  image: string;
}

const pharmacies: Pharmacy[] = [
  {
    id: 1,
    name: 'HealthPlus Pharmacy',
    address: '123 Main Street, Downtown',
    phone: '(555) 123-4567',
    distance: 0.5,
    hours: 'Open 24 Hours',
    rating: 4.8,
    isOpen: true,
    services: ['Prescription', 'OTC Medicines', 'Home Delivery'],
    image: 'https://images.unsplash.com/photo-1603706580932-6befcf7d8521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlfGVufDF8fHx8MTc2MTQzODc1OXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'CareWell Pharmacy',
    address: '456 Oak Avenue, Midtown',
    phone: '(555) 234-5678',
    distance: 1.2,
    hours: '8:00 AM - 10:00 PM',
    rating: 4.6,
    isOpen: true,
    services: ['Prescription', 'Vaccinations', 'Health Screening'],
    image: 'https://images.unsplash.com/photo-1603706580932-6befcf7d8521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlfGVufDF8fHx8MTc2MTQzODc1OXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'MediQuick Pharmacy',
    address: '789 Pine Road, Eastside',
    phone: '(555) 345-6789',
    distance: 2.1,
    hours: '9:00 AM - 9:00 PM',
    rating: 4.9,
    isOpen: true,
    services: ['Prescription', 'OTC Medicines', 'Medical Supplies'],
    image: 'https://images.unsplash.com/photo-1603706580932-6befcf7d8521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlfGVufDF8fHx8MTc2MTQzODc1OXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'Express Pharmacy',
    address: '321 Elm Street, Westside',
    phone: '(555) 456-7890',
    distance: 3.5,
    hours: '7:00 AM - 11:00 PM',
    rating: 4.5,
    isOpen: true,
    services: ['Prescription', 'Drive-Through', 'Online Ordering'],
    image: 'https://images.unsplash.com/photo-1603706580932-6befcf7d8521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlfGVufDF8fHx8MTc2MTQzODc1OXww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function PharmacyLocator() {
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedPharmacy, setSelectedPharmacy] = useState<number | null>(null);

  const handleGetDirections = (address: string) => {
    // In a real app, this would open Google Maps or similar
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-gray-900 mb-2">Find Nearby Pharmacies</h2>
            <p className="text-gray-600">Locate pharmacies near you for quick medication pickup</p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="flex gap-3 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Enter your location or zip code..."
                  className="pl-10"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>
              <Button>
                <Navigation className="w-4 h-4 mr-2" />
                Use My Location
              </Button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mb-8 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative h-64 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-gray-600">Interactive map view</p>
                <p className="text-gray-500">Showing {pharmacies.length} pharmacies near you</p>
              </div>
              {/* Map pins overlay */}
              <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/3 animate-pulse">
                  <MapPin className="w-8 h-8 text-red-600 drop-shadow-lg" />
                </div>
                <div className="absolute top-1/2 left-1/2 animate-pulse" style={{ animationDelay: '0.2s' }}>
                  <MapPin className="w-8 h-8 text-red-600 drop-shadow-lg" />
                </div>
                <div className="absolute top-1/3 right-1/3 animate-pulse" style={{ animationDelay: '0.4s' }}>
                  <MapPin className="w-8 h-8 text-red-600 drop-shadow-lg" />
                </div>
              </div>
            </div>
          </div>

          {/* Pharmacy List */}
          <div className="space-y-4">
            {pharmacies.map((pharmacy) => (
              <Card 
                key={pharmacy.id}
                className={`hover:shadow-lg transition-all cursor-pointer ${
                  selectedPharmacy === pharmacy.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedPharmacy(pharmacy.id)}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <ImageWithFallback
                        src={pharmacy.image}
                        alt={pharmacy.name}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-gray-900">{pharmacy.name}</h3>
                            {pharmacy.isOpen && (
                              <Badge className="bg-green-100 text-green-700">Open Now</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1 mb-2">
                            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                            <span className="text-gray-900">{pharmacy.rating}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-blue-600">
                            <Navigation className="w-4 h-4" />
                            <span>{pharmacy.distance} mi</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span>{pharmacy.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4 flex-shrink-0" />
                          <span>{pharmacy.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-4 h-4 flex-shrink-0" />
                          <span>{pharmacy.hours}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {pharmacy.services.map((service) => (
                          <Badge key={service} variant="secondary">
                            {service}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleGetDirections(pharmacy.address);
                          }}
                        >
                          <Navigation className="w-4 h-4 mr-2" />
                          Get Directions
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.location.href = `tel:${pharmacy.phone}`;
                          }}
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Call
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
