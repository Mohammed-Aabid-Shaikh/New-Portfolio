import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CheckCircle2, GraduationCap, Library } from 'lucide-react';

const NebulaEducationCard = ({ 
  title, 
  status, 
  date, 
  university, 
  type = "Degree", 
  index = 0
}) => {
  const wrapperRef = useRef(null);
  const tiltRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const tilt = tiltRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !tilt || !canvas) return;

    // Initial animation
    gsap.to(wrapper, { opacity: 1, y: 0, scale: 1, duration: 1.8, ease: 'expo.out', delay: 0.2 + (index * 0.2) });
    
    // We use a specific class for these elements to animate them per card
    const elementsToAnimate = wrapper.querySelectorAll('.neb-elem');
    gsap.fromTo(elementsToAnimate, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15, delay: 0.8 + (index * 0.2) });

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const VS = 'attribute vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }';
    const FS = `
      precision highp float;
      uniform vec2 u_res; uniform float u_time; uniform vec2 u_ptr; uniform float u_hov;
      float hash(vec2 p){ p=fract(p*vec2(127.1,311.7)); return fract(p.x*p.y); }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
      }
      vec3 pal(float t){ return vec3(0.5)+0.5*cos(6.283*(t+vec3(0,0.1,0.2))); }
      void main(){
        vec2 uv = gl_FragCoord.xy/u_res; vec2 p = uv-0.5; p.x *= u_res.x/u_res.y;
        float n = noise(uv*3.0 + u_time*0.05);
        float ang = uv.x*1.2 - uv.y*1.0 + (u_ptr.x-0.5)*2.0 + n*0.5;
        vec3 irid = pal(ang*0.5 + n*0.2);
        float sweep = exp(-10.0 * abs(dot(p,normalize(vec2(0.7))) - (u_ptr.x-0.5)*1.5));
        float foil = (pow(0.5+0.5*sin(ang*10.0), 2.0)*0.3 + sweep*0.6) * (0.5+0.5*u_hov);
        vec3 col = mix(vec3(0.03), irid, foil) + sweep*0.1*u_hov;
        gl_FragColor = vec4(col, 1.0);
      }`;

    const createShader = (t, s) => { 
      const sh = gl.createShader(t); 
      gl.shaderSource(sh, s); 
      gl.compileShader(sh); 
      return sh; 
    };
    
    const pr = gl.createProgram();
    gl.attachShader(pr, createShader(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, createShader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr); 
    gl.useProgram(pr);

    const buf = gl.createBuffer(); 
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); 
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(pr, 'u_res');
    const uTime = gl.getUniformLocation(pr, 'u_time');
    const uPtr = gl.getUniformLocation(pr, 'u_ptr');
    const uHov = gl.getUniformLocation(pr, 'u_hov');

    const fit = () => { 
      const d = Math.min(window.devicePixelRatio, 2); 
      canvas.width = canvas.clientWidth * d; 
      canvas.height = canvas.clientHeight * d; 
      gl.viewport(0, 0, canvas.width, canvas.height); 
    };
    window.addEventListener('resize', fit); 
    fit();

    let px = 0.5, py = 0.5, tx = 0.5, ty = 0.5, hov = 0, th = 0, rx = 0, ry = 0;
    
    const onPointerMove = (e) => { 
      // Parallax mapped to viewport globally
      tx = e.clientX / window.innerWidth; 
      ty = e.clientY / window.innerHeight; 
      th = 1; 
    };
    const onPointerLeave = () => { th = 0; };

    // For better 3D tilt, let's track hover over the specific card instead of global
    const onCardMove = (e) => {
      const rect = tilt.getBoundingClientRect();
      const cardX = (e.clientX - rect.left) / rect.width;
      const cardY = (e.clientY - rect.top) / rect.height;
      
      // Update rotation targets based on local card hover
      rx += ((0.5 - cardY) * 20 - rx) * 0.2;
      ry += ((cardX - 0.5) * 20 - ry) * 0.2;
      tilt.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const onCardLeave = () => {
      // Reset tilt smoothly
      gsap.to(tilt, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power2.out" });
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerleave', onPointerLeave);
    tilt.addEventListener('mousemove', onCardMove);
    tilt.addEventListener('mouseleave', onCardLeave);

    let animationId;
    const loop = (t) => {
      px += (tx-px)*0.1; 
      py += (ty-py)*0.1; 
      hov += (th-hov)*0.05;
      
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t/1000);
      gl.uniform2f(uPtr, px, 1-py);
      gl.uniform1f(uHov, hov);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      
      animationId = requestAnimationFrame(loop);
    };
    animationId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', fit);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      tilt.removeEventListener('mousemove', onCardMove);
      tilt.removeEventListener('mouseleave', onCardLeave);
      cancelAnimationFrame(animationId);
    };
  }, [index]);

  return (
    <div className="relative group w-full flex justify-center" style={{ perspective: '1200px' }}>
      <div 
        ref={tiltRef} 
        className="w-full max-w-[380px] aspect-[1/1.4] relative transform-gpu"
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        <div 
          ref={wrapperRef}
          className="absolute inset-0 p-[1px] rounded-[24px] bg-gradient-to-br from-neutral-500/40 via-neutral-800/20 to-neutral-600/20 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] opacity-0 transform-gpu translate-y-12 scale-95 transition-shadow duration-500 hover:shadow-[0_40px_100px_-20px_rgba(255,255,255,0.1)]"
        >
          <div className="relative w-full h-full rounded-[23px] overflow-hidden bg-[#070707] transform-gpu">
            {/* WebGL Holographic Surface */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0"></canvas>

            {/* Aesthetic Overlays */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/10 to-black/40 pointer-events-none mix-blend-multiply"></div>
            <div 
              className="absolute inset-0 z-10 opacity-20 pointer-events-none"
              style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')", filter: "contrast(150%) brightness(100%)" }}
            ></div>

            {/* Interface Layer */}
            <div className="absolute inset-0 z-20 p-8 flex flex-col justify-between pointer-events-none text-white">
              
              {/* Header */}
              <div className="flex justify-between items-baseline text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-400 neb-elem">
                <span className="flex items-center gap-1.5 text-green-400">
                  <CheckCircle2 size={12} /> {status}
                </span>
                <span>EDU / {String(index + 1).padStart(2, '0')}</span>
              </div>

              {/* Main Content */}
              <div className="w-full neb-elem">
                <div className="flex justify-between items-end mb-2">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-white drop-shadow-lg pr-4">
                    {title}
                  </h2>
                  <GraduationCap className="text-neutral-300 shrink-0 mb-1" size={28} />
                </div>
                <div className="h-[1px] w-full bg-gradient-to-r from-neutral-500/50 to-transparent my-3"></div>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-400">
                  Type: {type}
                </p>
              </div>

              {/* Footer Stats / Info */}
              <div className="flex gap-4 neb-elem items-center">
                <div className="flex-1">
                  <span className="block text-lg font-semibold text-white whitespace-nowrap">{date}</span>
                  <span className="text-[9px] font-medium tracking-[0.2em] text-neutral-500 uppercase mt-0.5 block">Timeline</span>
                </div>
                <div className="flex-1 border-l border-white/10 pl-4">
                  <span className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Library size={16} className="text-neutral-400" />
                    {university}
                  </span>
                  <span className="text-[9px] font-medium tracking-[0.2em] text-neutral-500 uppercase mt-1 block">Institution</span>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NebulaEducationCard;
