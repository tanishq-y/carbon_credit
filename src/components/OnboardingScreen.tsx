import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { CarbonLogo } from './CarbonLogo';
import { ImageWithFallback } from './figma/ImageWithFallback';
import exampleImage1 from 'figma:asset/7d3415566b231336117df4836d28b7aef1979c4c.png';
import exampleImage2 from 'figma:asset/8544abd43780e8cd03d9a9699527392c38581309.png';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      logo: <CarbonLogo />,
      title: "Carbon Credit",
      description: "A step towards an eco friendly future",
      image: exampleImage1
    },
    {
      logo: (
        <div className="w-32 h-32 mx-auto mb-8">
          <ImageWithFallback 
            src={exampleImage2} 
            alt="Credit Reward Illustration"
            className="w-full h-full object-contain"
          />
        </div>
      ),
      title: "Credit Reward",
      description: "Carbon efficient industries are rewarded with credits as a token of encouragement for being eco friendly",
      image: exampleImage2
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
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

      {/* Skip button */}
      <div className="flex justify-end px-6 py-2">
        <Button 
          variant="ghost" 
          onClick={handleSkip}
          className="text-gray-600 hover:text-gray-800"
        >
          Skip
        </Button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-20">
        {steps[currentStep].logo}
        
        <h1 className="text-3xl mb-4 text-center text-gray-900">
          {steps[currentStep].title}
        </h1>
        
        <p className="text-gray-600 text-center mb-16 max-w-xs leading-relaxed">
          {steps[currentStep].description}
        </p>
      </div>

      {/* Bottom section */}
      <div className="px-8 pb-8">
        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mb-8">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentStep ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Next button */}
        <Button 
          onClick={handleNext}
          className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full py-4 flex items-center justify-between px-6"
        >
          <span></span>
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}