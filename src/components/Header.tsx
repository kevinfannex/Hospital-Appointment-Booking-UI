import { Calendar, Menu, User, Video, MapPin } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onPharmacyClick: () => void;
  onVideoClick: () => void;
}

export function Header({ onPharmacyClick, onVideoClick }: HeaderProps) {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <span className="text-blue-600">MediCare Appointments</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#doctors" className="text-gray-700 hover:text-blue-600 transition-colors">Find Doctors</a>
          <button onClick={onVideoClick} className="text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-1">
            <Video className="w-4 h-4" />
            Video Consult
          </button>
          <button onClick={onPharmacyClick} className="text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            Pharmacies
          </button>
          <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2">
            <User className="w-4 h-4" />
            Sign In
          </Button>
          <Button size="sm" className="hidden md:inline-flex">Book Appointment</Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
