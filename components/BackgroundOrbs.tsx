'use client';

export default function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Cyan orb */}
      <div
        className="orb-1 absolute w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)',
          top: '-10%',
          right: '-10%',
          filter: 'blur(80px)',
        }}
      />
      {/* Violet orb */}
      <div
        className="orb-2 absolute w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
          bottom: '10%',
          left: '-5%',
          filter: 'blur(80px)',
        }}
      />
      {/* Green orb */}
      <div
        className="orb-1 absolute w-[400px] h-[400px] rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(0,255,136,0.1) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          filter: 'blur(100px)',
          animationDelay: '-10s',
        }}
      />
    </div>
  );
}
