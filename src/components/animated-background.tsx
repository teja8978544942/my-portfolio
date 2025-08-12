"use client";

const AnimatedBackground = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <div className="absolute w-[400px] h-[400px] bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-[float_8s_ease-in-out_infinite]" style={{ top: '20vh', left: '20vw' }}></div>
      <div className="absolute w-[300px] h-[300px] bg-secondary/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-[float_10s_ease-in-out_infinite_2s]" style={{ bottom: '20vh', right: '20vw' }}></div>
       <div className="absolute w-[200px] h-[200px] bg-primary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 animate-[float_12s_ease-in-out_infinite_4s]" style={{ bottom: '10vh', left: '50vw' }}></div>
    </div>
  );
};

export default AnimatedBackground;
