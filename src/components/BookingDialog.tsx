import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Clock, User, Phone, Mail, FileText, Check, Video, Building } from 'lucide-react';
import { Badge } from './ui/badge';

interface BookingDialogProps {
  open: boolean;
  onClose: () => void;
  doctorName: string;
  doctorSpecialty: string;
  doctorImage?: string;
  onVideoConsult?: () => void;
}

export function BookingDialog({ open, onClose, doctorName, doctorSpecialty, doctorImage, onVideoConsult }: BookingDialogProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [consultType, setConsultType] = useState<'in-person' | 'video'>('in-person');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    reason: ''
  });

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  const handleSubmit = () => {
    setStep(4);
  };

  const handleClose = () => {
    setStep(1);
    setSelectedTime('');
    setFormData({ name: '', email: '', phone: '', reason: '' });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book Appointment</DialogTitle>
          <DialogDescription>
            Booking with {doctorName} - {doctorSpecialty}
          </DialogDescription>
        </DialogHeader>

        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 3 && <div className={`flex-1 h-1 mx-2 ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Date & Consultation Type Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-gray-900 mb-4">Select Consultation Type</h3>
              <RadioGroup value={consultType} onValueChange={(value: string) => setConsultType(value as 'in-person' | 'video')} className="grid grid-cols-2 gap-4 mb-6">
                <Label
                  htmlFor="in-person"
                  className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    consultType === 'in-person' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <RadioGroupItem value="in-person" id="in-person" className="sr-only" />
                  <Building className="w-8 h-8 text-blue-600" />
                  <span className="text-gray-900">In-Person Visit</span>
                  <span className="text-gray-500">Visit clinic</span>
                </Label>
                
                <Label
                  htmlFor="video"
                  className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    consultType === 'video' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <RadioGroupItem value="video" id="video" className="sr-only" />
                  <Video className="w-8 h-8 text-blue-600" />
                  <span className="text-gray-900">Video Consultation</span>
                  <span className="text-gray-500">Online meeting</span>
                </Label>
              </RadioGroup>

              <h3 className="text-gray-900 mb-4">Select Date</h3>
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date.getDay() === 0}
                  className="rounded-md border"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={handleClose}>Cancel</Button>
              <Button onClick={() => setStep(2)} disabled={!selectedDate}>
                Next: Select Time
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Time Selection */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-gray-900 mb-2">Select Time Slot</h3>
              <p className="text-gray-600 mb-4">
                {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedTime === time
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <Clock className="w-4 h-4 mx-auto mb-1" />
                    <span>{time}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)} disabled={!selectedTime}>
                Next: Your Details
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Patient Details */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-gray-900 mb-4">Your Details</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="pl-10"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="pl-10"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="reason">Reason for Visit</Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                  <Textarea
                    id="reason"
                    placeholder="Brief description of your symptoms or reason for appointment..."
                    className="pl-10 min-h-24"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <Button 
                onClick={handleSubmit}
                disabled={!formData.name || !formData.email || !formData.phone}
              >
                Confirm Booking
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Appointment Confirmed!</h3>
            <p className="text-gray-600 mb-6">
              Your appointment has been successfully booked
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 text-left mb-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Doctor:</span>
                  <span className="text-gray-900">{doctorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Specialty:</span>
                  <span className="text-gray-900">{doctorSpecialty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="text-gray-900 flex items-center gap-1">
                    {consultType === 'video' ? (
                      <>
                        <Video className="w-4 h-4" />
                        Video Consultation
                      </>
                    ) : (
                      <>
                        <Building className="w-4 h-4" />
                        In-Person Visit
                      </>
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-900">
                    {selectedDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="text-gray-900">{selectedTime}</span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-6">
              A confirmation email has been sent to {formData.email}
              {consultType === 'video' && <><br />You will receive a video call link before your appointment</>}
            </p>

            {consultType === 'video' && onVideoConsult && (
              <Button onClick={() => { handleClose(); onVideoConsult(); }} className="w-full mb-3">
                <Video className="w-4 h-4 mr-2" />
                Start Video Consultation Now (Demo)
              </Button>
            )}

            <Button onClick={handleClose} className="w-full" variant={consultType === 'video' ? 'outline' : 'default'}>Done</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
