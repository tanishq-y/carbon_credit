import { useState } from 'react';
import { Eye, EyeOff, ChevronRight, Mail, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import { GreenLogo } from './GreenLogo';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [aadhaarNo, setAadhaarNo] = useState('');
  const [password, setPassword] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (aadhaarNo && password && agreeToTerms) {
      onLogin();
    }
  };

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

      {/* Main content */}
      <div className="flex-1 flex flex-col px-8 pt-16">
        <GreenLogo />
        
        <h1 className="text-3xl mb-2 text-center text-gray-900">
          Getting Started.!
        </h1>
        
        <p className="text-gray-600 text-center mb-12 leading-relaxed">
          Create an Account to Continue your all Courses
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Aadhaar Number Input */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Aadhar No."
              value={aadhaarNo}
              onChange={(e) => setAadhaarNo(e.target.value)}
              className="pl-12 py-4 bg-white/50 border-0 rounded-xl text-gray-700 placeholder:text-gray-500"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-12 pr-12 py-4 bg-white/50 border-0 rounded-xl text-gray-700 placeholder:text-gray-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-center space-x-3 py-4">
            <Checkbox
              id="terms"
              checked={agreeToTerms}
              onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
              className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
            />
            <label htmlFor="terms" className="text-gray-700 text-sm">
              Agree to Terms & Conditions
            </label>
          </div>
        </form>
      </div>

      {/* Sign Up Button */}
      <div className="px-8 pb-12">
        <Button 
          onClick={handleSubmit}
          disabled={!aadhaarNo || !password || !agreeToTerms}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-full py-4 flex items-center justify-between px-6"
        >
          <span>Sign Up</span>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <ChevronRight className="w-5 h-5" />
          </div>
        </Button>
      </div>
    </div>
  );
}