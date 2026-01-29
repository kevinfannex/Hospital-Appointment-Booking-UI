import { Card, CardContent } from './ui/card';
import { LucideIcon } from 'lucide-react';

interface SpecialtyCardProps {
  icon: LucideIcon;
  name: string;
  doctorCount: number;
  onClick: () => void;
}

export function SpecialtyCard({ icon: Icon, name, doctorCount, onClick }: SpecialtyCardProps) {
  return (
    <Card 
      className="hover:shadow-md transition-all cursor-pointer hover:border-blue-300"
      onClick={onClick}
    >
      <CardContent className="p-6 text-center">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
        <h4 className="text-gray-900 mb-1">{name}</h4>
        <p className="text-gray-500">{doctorCount} doctors</p>
      </CardContent>
    </Card>
  );
}
