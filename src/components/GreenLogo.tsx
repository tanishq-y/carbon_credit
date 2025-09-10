export function GreenLogo() {
  return (
    <div className="w-24 h-24 mx-auto mb-8">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Circular background */}
        <circle cx="50" cy="50" r="48" fill="#22c55e" stroke="#16a34a" strokeWidth="2"/>
        
        {/* Grid pattern */}
        <g stroke="#15803d" strokeWidth="1.5" fill="none">
          {/* Vertical lines */}
          <line x1="30" y1="25" x2="30" y2="75"/>
          <line x1="40" y1="25" x2="40" y2="75"/>
          <line x1="50" y1="25" x2="50" y2="75"/>
          <line x1="60" y1="25" x2="60" y2="75"/>
          <line x1="70" y1="25" x2="70" y2="75"/>
          
          {/* Horizontal lines */}
          <line x1="25" y1="35" x2="75" y2="35"/>
          <line x1="25" y1="45" x2="75" y2="45"/>
          <line x1="25" y1="55" x2="75" y2="55"/>
          <line x1="25" y1="65" x2="75" y2="65"/>
        </g>
        
        {/* Leaf decorations around the circle */}
        <g fill="#16a34a">
          {/* Top leaves */}
          <path d="M45 15 Q50 10, 55 15 Q50 20, 45 15" transform="rotate(-45 50 15)"/>
          <path d="M50 12 Q55 7, 60 12 Q55 17, 50 12" transform="rotate(-30 55 12)"/>
          <path d="M40 12 Q45 7, 50 12 Q45 17, 40 12" transform="rotate(-60 45 12)"/>
          
          {/* Right leaves */}
          <path d="M85 45 Q90 50, 85 55 Q80 50, 85 45" transform="rotate(45 85 50)"/>
          <path d="M88 50 Q93 55, 88 60 Q83 55, 88 50" transform="rotate(30 88 55)"/>
          <path d="M88 40 Q93 45, 88 50 Q83 45, 88 40" transform="rotate(60 88 45)"/>
          
          {/* Bottom leaves */}
          <path d="M45 85 Q50 90, 55 85 Q50 80, 45 85" transform="rotate(135 50 85)"/>
          <path d="M50 88 Q55 93, 60 88 Q55 83, 50 88" transform="rotate(150 55 88)"/>
          <path d="M40 88 Q45 93, 50 88 Q45 83, 40 88" transform="rotate(120 45 88)"/>
          
          {/* Left leaves */}
          <path d="M15 45 Q10 50, 15 55 Q20 50, 15 45" transform="rotate(-135 15 50)"/>
          <path d="M12 50 Q7 55, 12 60 Q17 55, 12 50" transform="rotate(-150 12 55)"/>
          <path d="M12 40 Q7 45, 12 50 Q17 45, 12 40" transform="rotate(-120 12 45)"/>
        </g>
      </svg>
    </div>
  );
}