import { useState } from 'react';
import { ArrowLeft, ChevronRight, Edit, Calendar, Mail, ChevronDown, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface CreateProfileScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

export function CreateProfileScreen({ onComplete, onBack }: CreateProfileScreenProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    cryptoWallet: '',
    dateOfBirth: '',
    email: '',
    phone: '724-848-1225',
    gender: '',
    panNo: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Basic validation
    if (formData.fullName && formData.email) {
      onComplete();
    }
  };

  const isFormValid = formData.fullName && formData.email;

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col">
      {/* Status bar mockup */}
      <div className="flex justify-between items-center px-6 py-3 bg-transparent">
        <span className="text-sm">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
          </div>
          <div className="ml-2 w-6 h-3 border border-black rounded-sm">
            <div className="w-full h-full bg-black rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center px-6 py-4">
        <Button variant="ghost" size="sm" onClick={onBack} className="p-2">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="ml-4 text-xl text-gray-900">Fill Your Profile</h1>
      </div>

      {/* Content */}
      <div className="flex-1 px-8 pt-8">
        {/* Profile Photo */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <div className="w-24 h-24 bg-gray-300/50 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-gray-400" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <Edit className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-6">
          {/* Full Name */}
          <div>
            <Input
              placeholder="Full Name"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="bg-white/50 border-0 rounded-xl py-4 text-gray-700 placeholder:text-gray-500"
            />
          </div>

          {/* Crypto Wallet Address */}
          <div>
            <Input
              placeholder="Crypto Wallet Address"
              value={formData.cryptoWallet}
              onChange={(e) => handleInputChange('cryptoWallet', e.target.value)}
              className="bg-white/50 border-0 rounded-xl py-4 text-gray-700 placeholder:text-gray-500"
            />
          </div>

          {/* Date of Birth */}
          <div className="relative">
            <Input
              placeholder="Date of Birth"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              className="bg-white/50 border-0 rounded-xl py-4 pl-12 text-gray-700 placeholder:text-gray-500"
            />
            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          {/* Email */}
          <div className="relative">
            <Input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="bg-white/50 border-0 rounded-xl py-4 pl-12 text-gray-700 placeholder:text-gray-500"
            />
            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          {/* Phone */}
          <div className="flex gap-3">
            <div className="flex items-center bg-white/50 rounded-xl px-4 py-4 gap-2">
              <div className="w-6 h-4 bg-gradient-to-b from-orange-400 via-white to-green-500 rounded-sm"></div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
            <Input
              value={`(+91) ${formData.phone}`}
              onChange={(e) => handleInputChange('phone', e.target.value.replace('(+91) ', ''))}
              className="flex-1 bg-white/50 border-0 rounded-xl py-4 text-gray-700"
            />
          </div>

          {/* Gender */}
          <div className="relative">
            <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
              <SelectTrigger className="bg-white/50 border-0 rounded-xl py-4 text-gray-700">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Pan No */}
          <div>
            <Input
              placeholder="Pan No."
              value={formData.panNo}
              onChange={(e) => handleInputChange('panNo', e.target.value)}
              className="bg-white/50 border-0 rounded-xl py-4 text-gray-700 placeholder:text-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="px-8 pb-8 pt-8">
        <Button 
          onClick={handleSubmit}
          disabled={!isFormValid}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-full py-4 flex items-center justify-between px-6"
        >
          <span>Continue</span>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <ChevronRight className="w-5 h-5" />
          </div>
        </Button>
      </div>
    </div>
  );
}