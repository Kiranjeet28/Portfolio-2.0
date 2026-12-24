import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import HeroCamera from './HeroCamera';
import { HackerRoom } from './HackerRoom';

export default function DeskScene() {
  const container = useRef(null);
  const [visible, setVisible] = useState(true);
  const mobile = useMediaQuery({ maxWidth: 899 });
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={container} className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 20] }} dpr={[1, 1.5]} frameloop={visible ? 'always' : 'never'}>
        <Suspense fallback={null}>
          <HeroCamera isMobile={mobile}>
            <HackerRoom scale={0.096} position={[0, -3, 0]} rotation={[0.1, -Math.PI, 0]} />
          </HeroCamera>
          <ambientLight intensity={1.6} />
          <directionalLight position={[10, 10, 10]} intensity={1} />
        </Suspense>
      </Canvas>
    </div>
  );
}
