import { MapPin, Star, Clock, Calendar } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DoctorCardProps {
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: number;
  location: string;
  availability: string;
  image: string;
  onBook: () => void;
}

export function DoctorCard({
  name,
  specialty,
  rating,
  reviews,
  experience,
  location,
  availability,
  image,
  onBook
}: DoctorCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-24 h-24 rounded-lg object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h3 className="text-gray-900 mb-1">{name}</h3>
                <Badge variant="secondary" className="mb-2">{specialty}</Badge>
              </div>
              <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-gray-900">{rating}</span>
                <span className="text-gray-500">({reviews})</span>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{experience} years experience</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span className="text-green-600">{availability}</span>
              </div>
            </div>

            <Button onClick={onBook} className="w-full md:w-auto">
              Book Appointment
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
