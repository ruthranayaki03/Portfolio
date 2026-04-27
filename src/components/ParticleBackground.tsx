import { useEffect, useRef, memo } from 'react';

const ParticleBackground = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number>();
  
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    
    // Use device pixel ratio capped at 1.5 for performance
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    
    // Particle counts - Maxed out for an ultra-immersive look
    const particleCount = Math.min(150, Math.floor(window.innerWidth / 10));
    const starCount = Math.min(600, Math.floor(window.innerWidth / 3));
    const glitterCount = Math.min(350, Math.floor(window.innerWidth / 4));
    
    const particles: Particle[] = [];
    const stars: Star[] = [];
    const glitters: Glitter[] = [];
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    
    // Create background stars
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.4 + 0.1,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }

    // Create emerald glitters
    for (let i = 0; i < glitterCount; i++) {
      glitters.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2.5 + 1.2, // Slightly larger glitters
        opacity: Math.random() * 0.9 + 0.3,
        twinkleSpeed: Math.random() * 0.05 + 0.02,
        phase: Math.random() * Math.PI * 2
      });
    }
    
    let lastTime = 0;
    const targetFPS = 60; // Upgraded to 60 FPS for smoother glitters
    const frameInterval = 1000 / targetFPS;
    
    function animate(currentTime: number) {
      const deltaTime = currentTime - lastTime;
      
      if (deltaTime >= frameInterval) {
        lastTime = currentTime - (deltaTime % frameInterval);
        
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        
        const time = currentTime * 0.001;

        // Draw stars
        for (let i = 0; i < stars.length; i++) {
          const star = stars[i];
          const twinkle = Math.sin(time * 1.5 + star.twinklePhase) * 0.3 + 0.7;
          ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw glitters (Sparkling Emeralds)
        for (let i = 0; i < glitters.length; i++) {
          const g = glitters[i];
          const sparkle = Math.abs(Math.sin(time * 5 + g.phase));
          ctx.fillStyle = `rgba(16, 255, 129, ${g.opacity * sparkle})`;
          ctx.shadowBlur = 10 * sparkle;
          ctx.shadowColor = '#10ff81';
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.size * sparkle, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          
          // Slow drift
          g.y -= 0.2;
          if (g.y < 0) g.y = window.innerHeight;
        }
        
        // Update and draw particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.speedX;
          p.y += p.speedY;
          
          if (p.x > window.innerWidth) p.x = 0;
          if (p.x < 0) p.x = window.innerWidth;
          if (p.y > window.innerHeight) p.y = 0;
          if (p.y < 0) p.y = window.innerHeight;
          
          ctx.fillStyle = `rgba(16, 185, 129, ${p.opacity})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // Connect nearby particles
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
        ctx.lineWidth = 0.5;
        const maxDistSq = 100 * 100;
        
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < Math.min(i + 15, particles.length); j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distSq = dx * dx + dy * dy;
            
            if (distSq < maxDistSq) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }
      
      animationRef.current = requestAnimationFrame(animate);
    }
    
    animationRef.current = requestAnimationFrame(animate);
    window.addEventListener('resize', resize, { passive: true });
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
});

ParticleBackground.displayName = 'ParticleBackground';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinklePhase: number;
}

interface Glitter {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  phase: number;
}

export default ParticleBackground;
