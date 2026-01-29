import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  MessageSquare,
  Monitor,
  Settings,
  Camera,
  Users
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';

interface VideoConsultationProps {
  open: boolean;
  onClose: () => void;
  doctorName: string;
  doctorSpecialty: string;
  doctorImage: string;
  appointmentTime?: string;
}

export function VideoConsultation({
  open,
  onClose,
  doctorName,
  doctorSpecialty,
  doctorImage,
  appointmentTime
}: VideoConsultationProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callStatus, setCallStatus] = useState<'waiting' | 'connecting' | 'connected' | 'ended'>('waiting');
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleJoinCall = () => {
    setCallStatus('connecting');
    setTimeout(() => {
      setCallStatus('connected');
    }, 2000);
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    setTimeout(() => {
      onClose();
      setCallStatus('waiting');
      setCallDuration(0);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] p-0">
        {/* Waiting Room */}
        {callStatus === 'waiting' && (
          <div className="p-8">
            <DialogHeader className="mb-6">
              <DialogTitle>Video Consultation Waiting Room</DialogTitle>
            </DialogHeader>

            <div className="text-center mb-8">
              <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarImage src={doctorImage} />
                <AvatarFallback>{doctorName.charAt(0)}</AvatarFallback>
              </Avatar>
              <h3 className="text-gray-900 mb-1">{doctorName}</h3>
              <p className="text-gray-600 mb-2">{doctorSpecialty}</p>
              {appointmentTime && (
                <Badge>Scheduled: {appointmentTime}</Badge>
              )}
            </div>

            {/* Preview */}
            <div className="mb-6">
              <Card className="bg-gray-900 aspect-video relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  {isVideoOn ? (
                    <div className="text-center text-white">
                      <Camera className="w-16 h-16 mx-auto mb-2 opacity-50" />
                      <p className="text-gray-400">Camera Preview</p>
                      <p className="text-gray-500">Your video is ready</p>
                    </div>
                  ) : (
                    <div className="text-center text-white">
                      <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Users className="w-10 h-10 text-gray-400" />
                      </div>
                      <p className="text-gray-400">Camera is off</p>
                    </div>
                  )}
                </div>

                {/* Controls overlay */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
                  <Button
                    variant={isVideoOn ? 'secondary' : 'destructive'}
                    size="icon"
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className="rounded-full"
                  >
                    {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                  </Button>
                  <Button
                    variant={isAudioOn ? 'secondary' : 'destructive'}
                    size="icon"
                    onClick={() => setIsAudioOn(!isAudioOn)}
                    className="rounded-full"
                  >
                    {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="rounded-full"
                  >
                    <Settings className="w-5 h-5" />
                  </Button>
                </div>
              </Card>
            </div>

            <div className="space-y-3">
              <Button onClick={handleJoinCall} className="w-full">
                <Video className="w-4 h-4 mr-2" />
                Join Video Consultation
              </Button>
              <Button variant="outline" onClick={onClose} className="w-full">
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Connecting */}
        {callStatus === 'connecting' && (
          <div className="p-8 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Video className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-gray-900 mb-2">Connecting...</h3>
              <p className="text-gray-600">Please wait while we connect you to {doctorName}</p>
            </div>
          </div>
        )}

        {/* Active Call */}
        {callStatus === 'connected' && (
          <div className="relative bg-gray-900 h-[600px]">
            {/* Doctor's Video */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-white">
                  <AvatarImage src={doctorImage} />
                  <AvatarFallback className="text-gray-900">{doctorName.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="text-white mb-1">{doctorName}</h3>
                <p className="text-gray-300">{doctorSpecialty}</p>
                <Badge className="mt-2 bg-green-600">Connected</Badge>
              </div>
            </div>

            {/* Your Video (Picture-in-Picture) */}
            <div className="absolute top-4 right-4 w-48 aspect-video bg-gray-800 rounded-lg overflow-hidden border-2 border-white shadow-lg">
              <div className="w-full h-full flex items-center justify-center">
                {isVideoOn ? (
                  <div className="text-center text-white">
                    <Camera className="w-8 h-8 mx-auto opacity-50" />
                    <p className="text-xs text-gray-400 mt-1">You</p>
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </div>
            </div>

            {/* Call Duration */}
            <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded-full">
              <span>{formatDuration(callDuration)}</span>
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
              <div className="flex items-center justify-center gap-3">
                <Button
                  variant={isVideoOn ? 'secondary' : 'destructive'}
                  size="lg"
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className="rounded-full"
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
                
                <Button
                  variant={isAudioOn ? 'secondary' : 'destructive'}
                  size="lg"
                  onClick={() => setIsAudioOn(!isAudioOn)}
                  className="rounded-full"
                >
                  {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </Button>

                <Button
                  variant={isScreenSharing ? 'default' : 'secondary'}
                  size="lg"
                  onClick={() => setIsScreenSharing(!isScreenSharing)}
                  className="rounded-full"
                >
                  <Monitor className="w-5 h-5" />
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  className="rounded-full"
                >
                  <MessageSquare className="w-5 h-5" />
                </Button>

                <Button
                  variant="destructive"
                  size="lg"
                  onClick={handleEndCall}
                  className="rounded-full px-8"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  End Call
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Call Ended */}
        {callStatus === 'ended' && (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Call Ended</h3>
            <p className="text-gray-600 mb-4">
              Your consultation with {doctorName} has ended
            </p>
            <p className="text-gray-500">
              Duration: {formatDuration(callDuration)}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
