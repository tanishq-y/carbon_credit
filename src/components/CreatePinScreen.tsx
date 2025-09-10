import { useState } from 'react';
import { ArrowLeft, ChevronRight, Delete } from 'lucide-react';
import { Button } from './ui/button';

interface CreatePinScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

export function CreatePinScreen({ onComplete, onBack }: CreatePinScreenProps) {
  const [pin, setPin] = useState<string[]>(['', '', '', '']);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNumberPress = (number: string) => {
    if (currentIndex < 4) {
      const newPin = [...pin];
      newPin[currentIndex] = number;
      setPin(newPin);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleDelete = () => {
    if (currentIndex > 0) {
      const newPin = [...pin];
      newPin[currentIndex - 1] = '';
      setPin(newPin);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleContinue = () => {
    if (pin.every(digit => digit !== '')) {
      onComplete();
    }
  };

  const isComplete = pin.every(digit => digit !== '');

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
        <h1 className="ml-4 text-xl text-gray-900">Create New Pin</h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-8">
        <p className="text-center text-gray-600 mb-16 max-w-xs mx-auto leading-relaxed">
          Add a Pin Number to Make Your Account more Secure
        </p>

        {/* PIN Display */}
        <div className="flex justify-center gap-4 mb-16">
          {pin.map((digit, index) => (
            <div
              key={index}
              className="w-16 h-16 bg-white/70 rounded-xl flex items-center justify-center border-2 border-gray-300"
            >
              <span className="text-2xl text-gray-700">
                {digit ? '*' : ''}
              </span>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <Button 
          onClick={handleContinue}
          disabled={!isComplete}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-full py-4 flex items-center justify-between px-6 mb-8"
        >
          <span>Continue</span>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <ChevronRight className="w-5 h-5" />
          </div>
        </Button>
      </div>

      {/* Keypad */}
      <div className="px-8 pb-8">
        <div className="grid grid-cols-3 gap-6 mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
            <Button
              key={number}
              variant="ghost"
              onClick={() => handleNumberPress(number.toString())}
              className="h-16 text-2xl text-gray-700 hover:bg-gray-300/50"
            >
              {number}
            </Button>
          ))}
        </div>
        
        <div className="grid grid-cols-3 gap-6">
          <Button
            variant="ghost"
            onClick={() => handleNumberPress('*')}
            className="h-16 text-2xl text-gray-700 hover:bg-gray-300/50"
          >
            *
          </Button>
          <Button
            variant="ghost"
            onClick={() => handleNumberPress('0')}
            className="h-16 text-2xl text-gray-700 hover:bg-gray-300/50"
          >
            0
          </Button>
          <Button
            variant="ghost"
            onClick={handleDelete}
            className="h-16 text-gray-700 hover:bg-gray-300/50 flex items-center justify-center"
          >
            <Delete className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}