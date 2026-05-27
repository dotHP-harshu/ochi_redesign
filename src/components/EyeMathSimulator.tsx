import React, { useState, useEffect, useRef } from 'react';

const EyeMathSimulator = () => {
  const eyeRef = useRef(null);
  const containerRef = useRef(null);
  
  // State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [eyeCenter, setEyeCenter] = useState({ x: 0, y: 0 });
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [demoAngle, setDemoAngle] = useState(0);

  // Constants
  const EYE_RADIUS = 120; 
  const PUPIL_RADIUS = 40; 
  const MOVEMENT_RADIUS = 50; 

  // Initial Setup & Resize Handler
  useEffect(() => {
    const updateCenter = () => {
      if (eyeRef.current) {
        const rect = eyeRef.current.getBoundingClientRect();
        setEyeCenter({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }
    };

    // Small delay to ensure DOM is ready
    setTimeout(updateCenter, 100);
    window.addEventListener('resize', updateCenter);
    return () => window.removeEventListener('resize', updateCenter);
  }, []);

  // Demo Mode Loop (Auto-movement)
  useEffect(() => {
    if (!isDemoMode) return;

    let animationFrameId;
    
    const animate = () => {
      setDemoAngle((prev) => (prev + 0.02) % (Math.PI * 2));
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isDemoMode]);

  // Calculate generic target position (either Mouse or Demo)
  const getTargetPosition = () => {
    if (isDemoMode) {
      // Create a circular path for demo that goes inside and outside the limit
      // Radius oscillates between 20 and 100 to show the clamping effect
      const oscRadius = 60 + Math.sin(demoAngle * 3) * 40; 
      return {
        x: eyeCenter.x + Math.cos(demoAngle) * oscRadius,
        y: eyeCenter.y + Math.sin(demoAngle) * oscRadius
      };
    }
    return mousePos;
  };

  const target = getTargetPosition();

  const handleMouseMove = (e) => {
    if (isDemoMode) setIsDemoMode(false); // Stop demo on first interaction
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  // --- THE MATH CORE ---
  const dx = target.x - eyeCenter.x;
  const dy = target.y - eyeCenter.y;

  // 0. DISTANCE (New Step)
  // We need the raw distance to know if we are "inside" or "outside" the limit
  const rawDistance = Math.sqrt(dx * dx + dy * dy);

  // 1. ANGLE: Math.atan2 handles the full 360 degrees
  const angle = Math.atan2(dy, dx);
  const degrees = (angle * 180) / Math.PI;

  // 2. CONSTRAINT (UPDATED LOGIC)
  // Instead of always using MOVEMENT_RADIUS, we take the smaller of the two.
  // This creates a "Clamping" effect.
  const dynamicRadius = Math.min(rawDistance, MOVEMENT_RADIUS);

  // Math.cos/sin now use this dynamic radius
  const tx = Math.cos(angle) * dynamicRadius;
  const ty = Math.sin(angle) * dynamicRadius;

  // --- SVG VISUALIZATION HELPERS ---
  const arcRadius = 40;
  const endX = Math.cos(angle) * arcRadius;
  const endY = Math.sin(angle) * arcRadius;
  
  // SVG Arc Path Logic
  const largeArcFlag = 0;
  const sweepFlag = angle > 0 ? 1 : 0; 
  const safePath = (Math.abs(dx) > 1 || Math.abs(dy) > 1) 
    ? `M 0 0 L ${arcRadius} 0 A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} ${sweepFlag} ${endX} ${endY} L 0 0`
    : '';

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col md:flex-row overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{ minHeight: '100vh' }}
    >
      {/* LEFT: Visualization Area */}
      <div className="relative flex-1 flex flex-col items-center justify-center bg-slate-900 border-r border-slate-700 min-h-[500px]">
        
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #334155 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
        </div>

        {/* Instructions */}
        <div className="absolute top-6 left-6 z-30 bg-slate-800/80 p-3 rounded backdrop-blur-sm border border-slate-700">
          <div className="text-slate-400 text-sm font-medium">
            {isDemoMode ? (
              <span className="flex items-center gap-2 text-yellow-400 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                Demo: Showing Clamping Effect
              </span>
            ) : (
              <span className="text-green-400">Interactive: Move mouse inside/outside eye</span>
            )}
          </div>
        </div>

        {/* The Eye Container */}
        <div className="relative" ref={eyeRef}>
          
          {/* SVG Overlay (Math Visualization) */}
          <svg 
            className="absolute top-1/2 left-1/2 overflow-visible pointer-events-none z-20"
            style={{ transform: 'translate(-50%, -50%)' }}
            width="600" height="600"
          >
            <defs>
              <marker id="arrow-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
              </marker>
              <marker id="arrow-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
              </marker>
            </defs>

            {/* 1. Target Vector (Eye Center -> Mouse) */}
            <line 
              x1="0" y1="0" 
              x2={dx} y2={dy} 
              stroke="#ef4444" 
              strokeWidth="2" 
              strokeDasharray="5,5"
              markerEnd="url(#arrow-red)"
              opacity="0.6"
            />
            
            {/* Target Dot */}
            <circle cx={dx} cy={dy} r="4" fill="#ef4444" />
            <text x={dx + 10} y={dy} fill="#ef4444" fontSize="12" fontWeight="bold">Target</text>

            {/* 2. Components (dx, dy) */}
            <line x1="0" y1="0" x2={dx} y2="0" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" />
            <line x1={dx} y1="0" x2={dx} y2={dy} stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" />
            
            {/* 3. The Result Vector (Constrained Pupil) */}
            <line 
              x1="0" y1="0" 
              x2={tx} y2={ty} 
              stroke="#3b82f6" 
              strokeWidth="4" 
              markerEnd="url(#arrow-blue)"
            />
            
            {/* Max Radius boundary circle (Visualization only) */}
            <circle cx="0" cy="0" r={MOVEMENT_RADIUS} fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,4" opacity="0.3" />

            {/* 4. Angle Arc */}
            <path d={safePath} fill="rgba(234, 179, 8, 0.2)" stroke="#eab308" strokeWidth="2" />
            <text x={endX + 15} y={endY + 15} fill="#eab308" fontSize="14" fontWeight="bold">θ</text>

          </svg>

          {/* Eye Graphics */}
          <div 
            className="rounded-full bg-slate-100 shadow-[0_0_50px_rgba(255,255,255,0.1)] relative z-10 flex items-center justify-center border-4 border-slate-300"
            style={{ width: EYE_RADIUS * 2, height: EYE_RADIUS * 2 }}
          >
             {/* Pupil */}
            <div 
              className="bg-slate-900 rounded-full relative z-20 flex items-center justify-center"
              style={{ 
                width: PUPIL_RADIUS * 2, 
                height: PUPIL_RADIUS * 2,
                transform: `translate(${tx}px, ${ty}px)`,
                transition: isDemoMode ? 'none' : 'transform 0.05s linear' // Faster transition for tracking
              }}
            >
              <div className="w-4 h-4 bg-white rounded-full opacity-30 absolute top-3 right-4"></div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Math Panel */}
      <div className="w-full md:w-96 bg-slate-800 border-l border-slate-700 p-6 overflow-y-auto h-1/2 md:h-full">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <span>📐</span> Math Engine <span className="text-xs bg-blue-600 px-2 py-1 rounded text-white ml-auto">UPDATED</span>
        </h2>

        {/* Step 1 */}
        <div className="mb-6 p-4 bg-slate-900/50 rounded-lg border-l-4 border-red-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-red-400 font-bold text-sm">1. DISTANCE (Pythagoras)</h3>
          </div>
          <p className="text-xs text-slate-400 mb-2 italic">
            First, calculate the raw distance to the target.
          </p>
          <div className="font-mono text-xs p-2 bg-slate-950 rounded text-slate-300 mb-2">
             dist = Math.sqrt(dx² + dy²)
          </div>
          <div className="font-mono text-sm space-y-1 text-red-300">
            <div className="flex justify-between"><span>Raw Dist:</span> <span>{Math.round(rawDistance)}px</span></div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="mb-6 p-4 bg-slate-900/50 rounded-lg border-l-4 border-yellow-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-yellow-400 font-bold text-sm">2. DIRECTION (Angle)</h3>
          </div>
          <div className="font-mono text-sm space-y-1 text-slate-300">
            <div className="flex justify-between"><span>Angle:</span> <span>{Math.round(degrees)}°</span></div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="mb-6 p-4 bg-slate-900/50 rounded-lg border-l-4 border-blue-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-blue-400 font-bold text-sm">3. CLAMPED POSITION</h3>
            <span className="text-xs text-slate-500 font-mono">Math.min()</span>
          </div>
          <p className="text-xs text-slate-400 mb-2 italic">
            <strong>The Change:</strong> Instead of always using max radius ({MOVEMENT_RADIUS}), we pick whichever is smaller: the actual distance OR the max radius.
          </p>
          
          <div className="font-mono text-xs p-2 bg-slate-950 rounded text-blue-200 mb-2">
             r = Math.min({Math.round(rawDistance)}, {MOVEMENT_RADIUS})
          </div>
          
          <div className="text-center font-bold text-blue-400 mb-2">
             Used Radius: {Math.round(dynamicRadius)}px
          </div>

          <div className="font-mono text-xs p-2 bg-slate-950 rounded text-slate-300">
             x = Math.cos(θ) * {Math.round(dynamicRadius)}<br/>
             y = Math.sin(θ) * {Math.round(dynamicRadius)}
          </div>
        </div>
        
        <div className="p-4 bg-blue-900/20 rounded-lg text-xs text-blue-200">
          <strong>Tip:</strong> Move your mouse slowly from the center outwards. Notice how the blue arrow grows until it hits the dotted blue circle, then stops? That's the <code>Math.min()</code> function in action.
        </div>

      </div>
    </div>
  );
};

export default EyeMathSimulator;