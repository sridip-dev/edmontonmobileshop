import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import { PhoneModel } from './PhoneModel';
import { PhoneFallback } from './PhoneFallback';
import { GalaxyWatchLoader } from './GalaxyWatchLoader';
import { RotateCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn("3D WebGL / R3F Canvas caught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function PhoneCanvas() {
  const [isMobile, setIsMobile] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  if (!hasWebGL) {
    return <PhoneFallback />;
  }

  return (
    <div className="phone-canvas-mobile w-[280px] h-[300px] sm:w-[380px] sm:h-[420px] md:w-full md:h-[540px] mx-auto relative flex items-center justify-center">
      {/* Neumorphic Elevated Pedestal behind 3D Phone */}
      <div className="absolute w-[216px] h-[216px] sm:w-[310px] sm:h-[310px] md:w-[400px] md:h-[400px] rounded-full neu-raised-lg flex items-center justify-center pointer-events-none">
        <div className="w-[152px] h-[152px] sm:w-[220px] sm:h-[220px] md:w-[280px] md:h-[280px] rounded-full neu-pressed flex items-center justify-center opacity-70">
          <div className="w-[90px] h-[90px] sm:w-[130px] sm:h-[130px] md:w-[160px] md:h-[160px] rounded-full bg-gradient-to-tr from-[#064789]/20 via-[#427AA1]/10 to-[#A5BE00]/30 blur-2xl animate-pulse" />
        </div>
      </div>

      {/* Decorative Brand Accent Ring */}
      <div className="absolute w-[254px] h-[254px] sm:w-[360px] sm:h-[360px] md:w-[480px] md:h-[480px] rounded-full border border-[#064789]/10 pointer-events-none" />

      {/* Interactive Helper Indicator */}
      <div className="absolute bottom-1 sm:bottom-2 md:bottom-4 z-20 pointer-events-none flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full neu-pressed bg-[#EBF2FA]/95 text-[10px] sm:text-[11px] font-extrabold text-[#064789] border border-white/60 shadow-sm whitespace-nowrap">
        <RotateCw className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#679436] animate-spin" style={{ animationDuration: '6s' }} />
        <span>Drag to rotate 3D Phone</span>
      </div>

      {!isLoaded && <GalaxyWatchLoader />}

      <ThreeErrorBoundary fallback={<PhoneFallback />}>
        <div className="absolute inset-0 z-10">
          <Canvas
            camera={{ position: [0, 0, 5.2], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <ambientLight intensity={1.2} />
            <hemisphereLight intensity={0.8} groundColor="#EBF2FA" />
            <directionalLight position={[10, 10, 5]} intensity={1.8} />
            <directionalLight position={[-10, -10, -5]} intensity={0.7} color="#427AA1" />

            <Suspense fallback={null}>
              <PhoneModel isMobile={isMobile} onLoaded={() => setIsLoaded(true)} />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={2.5}
                maxPolarAngle={Math.PI / 1.6}
                minPolarAngle={Math.PI / 3}
                makeDefault
              />
              <Environment preset="city" />
              <ContactShadows
                position={[0, -1.35, 0]}
                opacity={0.32}
                scale={5}
                blur={2}
                far={4}
              />
            </Suspense>
          </Canvas>
        </div>
      </ThreeErrorBoundary>
    </div>
  );
}
