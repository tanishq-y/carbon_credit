export function CarbonLogo() {
  return (
    <div className="w-32 h-32 mx-auto mb-8">
      <svg viewBox="0 0 120 120" className="w-full h-full">
        {/* Blue solar panels */}
        <g>
          {/* Top row panels */}
          <path d="M20 30 L35 20 L50 30 L35 40 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1"/>
          <path d="M35 20 L50 10 L65 20 L50 30 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
          <path d="M50 10 L65 0 L80 10 L65 20 Z" fill="#60a5fa" stroke="#3b82f6" strokeWidth="1"/>
          <path d="M65 0 L80 -10 L95 0 L80 10 Z" fill="#93c5fd" stroke="#60a5fa" strokeWidth="1"/>
          
          {/* Middle row panels */}
          <path d="M20 50 L35 40 L50 50 L35 60 Z" fill="#1d4ed8" stroke="#1e40af" strokeWidth="1"/>
          <path d="M35 40 L50 30 L65 40 L50 50 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1"/>
          <path d="M50 30 L65 20 L80 30 L65 40 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
          <path d="M65 20 L80 10 L95 20 L80 30 Z" fill="#60a5fa" stroke="#3b82f6" strokeWidth="1"/>
          
          {/* Bottom row panels */}
          <path d="M20 70 L35 60 L50 70 L35 80 Z" fill="#1e40af" stroke="#1e3a8a" strokeWidth="1"/>
          <path d="M35 60 L50 50 L65 60 L50 70 Z" fill="#1d4ed8" stroke="#1e40af" strokeWidth="1"/>
          <path d="M50 50 L65 40 L80 50 L65 60 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1"/>
          <path d="M65 40 L80 30 L95 40 L80 50 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
        </g>
        
        {/* Green leaf overlay */}
        <g transform="translate(45, 45)">
          <path 
            d="M15 30 C25 25, 35 15, 30 0 C25 5, 15 10, 10 15 C5 20, 0 25, 5 30 C10 35, 15 30, 15 30 Z" 
            fill="#22c55e" 
            stroke="#16a34a" 
            strokeWidth="1"
          />
          <path 
            d="M30 0 C35 10, 40 20, 45 30 C40 25, 35 20, 30 15 L30 0 Z" 
            fill="#16a34a"
          />
          <path 
            d="M15 15 Q20 18, 25 20 Q20 22, 15 25" 
            fill="none" 
            stroke="#15803d" 
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
}