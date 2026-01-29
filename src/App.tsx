import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DoctorCard } from './components/DoctorCard';
import { BookingDialog } from './components/BookingDialog';
import { SpecialtyCard } from './components/SpecialtyCard';
import { ChatBot } from './components/ChatBot';
import { PharmacyLocator } from './components/PharmacyLocator';
import { VideoConsultation } from './components/VideoConsultation';
import { Heart, Brain, Stethoscope, Baby, Bone, Activity } from 'lucide-react';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: number;
  location: string;
  availability: string;
  image: string;
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    rating: 4.9,
    reviews: 234,
    experience: 15,
    location: 'City Hospital, Downtown',
    availability: 'Available Tomorrow',
    image: 'https://images.unsplash.com/photo-1719610894782-7b376085e200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjE0Nzk4ODd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Neurology',
    rating: 4.8,
    reviews: 189,
    experience: 12,
    location: 'Memorial Medical Center',
    availability: 'Available Today',
    image: 'https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjE0Mjk3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialty: 'Pediatrics',
    rating: 5.0,
    reviews: 312,
    experience: 10,
    location: "Children's Healthcare Center",
    availability: 'Available Tomorrow',
    image: 'https://images.unsplash.com/photo-1758691463605-f4a3a92d6d37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwbWFsZXxlbnwxfHx8fDE3NjE0OTY0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'Dr. James Williams',
    specialty: 'Orthopedics',
    rating: 4.7,
    reviews: 156,
    experience: 18,
    location: 'Sports Medicine Institute',
    availability: 'Available in 3 days',
    image: 'https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjE0Mjk3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    name: 'Dr. Priya Patel',
    specialty: 'Dermatology',
    rating: 4.9,
    reviews: 278,
    experience: 8,
    location: 'Skin & Wellness Clinic',
    availability: 'Available Today',
    image: 'https://images.unsplash.com/photo-1719610894782-7b376085e200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjE0Nzk4ODd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    name: 'Dr. Robert Martinez',
    specialty: 'General Medicine',
    rating: 4.6,
    reviews: 145,
    experience: 20,
    location: 'Community Health Center',
    availability: 'Available Tomorrow',
    image: 'https://images.unsplash.com/photo-1758691463605-f4a3a92d6d37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwbWFsZXxlbnwxfHx8fDE3NjE0OTY0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const specialties = [
  { icon: Heart, name: 'Cardiology', doctorCount: 24 },
  { icon: Brain, name: 'Neurology', doctorCount: 18 },
  { icon: Stethoscope, name: 'General Medicine', doctorCount: 42 },
  { icon: Baby, name: 'Pediatrics', doctorCount: 31 },
  { icon: Bone, name: 'Orthopedics', doctorCount: 19 },
  { icon: Activity, name: 'Dermatology', doctorCount: 27 }
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [showPharmacies, setShowPharmacies] = useState(false);
  const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = specialtyFilter === 'all' || 
                            doctor.specialty.toLowerCase() === specialtyFilter.toLowerCase();
    return matchesSearch && matchesSpecialty;
  });

  const handleBooking = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsBookingOpen(true);
  };

  const handleSpecialtyClick = (specialty: string) => {
    setSpecialtyFilter(specialty.toLowerCase());
    setShowPharmacies(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePharmacyClick = () => {
    setShowPharmacies(true);
    setTimeout(() => {
      document.getElementById('pharmacies')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleVideoClick = () => {
    if (selectedDoctor) {
      setIsVideoCallOpen(true);
    } else {
      // Select first available doctor for demo
      setSelectedDoctor(doctors[0]);
      setIsVideoCallOpen(true);
    }
  };

  const handleStartVideoFromBooking = () => {
    setIsVideoCallOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onPharmacyClick={handlePharmacyClick}
        onVideoClick={handleVideoClick}
      />
      
      <HeroSection 
        onSearch={setSearchQuery}
        onSpecialtyFilter={setSpecialtyFilter}
      />

      {/* Specialties Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-gray-900 mb-2">Browse by Specialty</h2>
            <p className="text-gray-600">Find the right specialist for your needs</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {specialties.map((specialty) => (
              <SpecialtyCard
                key={specialty.name}
                icon={specialty.icon}
                name={specialty.name}
                doctorCount={specialty.doctorCount}
                onClick={() => handleSpecialtyClick(specialty.name)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Doctors List */}
      {!showPharmacies && (
        <section id="doctors" className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-gray-900 mb-2">
                  {specialtyFilter !== 'all' 
                    ? `${specialtyFilter.charAt(0).toUpperCase() + specialtyFilter.slice(1)} Specialists`
                    : 'Available Doctors'
                  }
                </h2>
                <p className="text-gray-600">{filteredDoctors.length} doctors found</p>
              </div>
            </div>

            <div className="space-y-4">
              {filteredDoctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  name={doctor.name}
                  specialty={doctor.specialty}
                  rating={doctor.rating}
                  reviews={doctor.reviews}
                  experience={doctor.experience}
                  location={doctor.location}
                  availability={doctor.availability}
                  image={doctor.image}
                  onBook={() => handleBooking(doctor)}
                />
              ))}
            </div>

            {filteredDoctors.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No doctors found matching your criteria</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Pharmacy Locator */}
      {showPharmacies && (
        <div id="pharmacies">
          <PharmacyLocator />
        </div>
      )}

      {/* Booking Dialog */}
      {selectedDoctor && (
        <BookingDialog
          open={isBookingOpen}
          onClose={() => {
            setIsBookingOpen(false);
            setSelectedDoctor(null);
          }}
          doctorName={selectedDoctor.name}
          doctorSpecialty={selectedDoctor.specialty}
          doctorImage={selectedDoctor.image}
          onVideoConsult={handleStartVideoFromBooking}
        />
      )}

      {/* Video Consultation */}
      {selectedDoctor && (
        <VideoConsultation
          open={isVideoCallOpen}
          onClose={() => setIsVideoCallOpen(false)}
          doctorName={selectedDoctor.name}
          doctorSpecialty={selectedDoctor.specialty}
          doctorImage={selectedDoctor.image}
          appointmentTime="Today at 2:30 PM"
        />
      )}

      {/* AI Chatbot */}
      <ChatBot />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="mb-4">MediCare Appointments</h3>
              <p className="text-gray-400">
                Your trusted platform for booking healthcare appointments with top medical professionals.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Find Doctors</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Specialties</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">For Patients</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Book Appointment</a></li>
                <li><a href="#" className="hover:text-white transition-colors">My Appointments</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Health Records</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Contact Us</h4>
              <ul className="space-y-2 text-gray-400">
                <li>support@medicare.com</li>
                <li>+1 (555) 123-4567</li>
                <li>24/7 Customer Support</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 MediCare Appointments. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
