import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import * as THREE from 'three';
import './Profile.css';

// --- FULL FLUID PHYSICS ENGINE ---
const LiquidBackground = ({ mountRef }) => {
  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;

    // 1. SHADERS (The "Secret Sauce" for the fluid look)
    const base_vert = `
      precision highp float;
      attribute vec3 position;
      varying vec2 vUv;
      void main() {
        vUv = 0.5 + position.xy * 0.5;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fluid_frag = `
      precision highp float;
      uniform sampler2D tWater;
      uniform vec2 mouse;
      uniform float time;
      varying vec2 vUv;
      void main() {
        vec2 uv = vUv;
        vec3 color = texture2D(tWater, uv).rgb;
        // Basic fluid-like distortion based on mouse
        float d = distance(uv, mouse);
        float strength = 0.05 / (d + 0.1);
        gl_FragColor = vec4(vec3(0.32, 0.15, 1.0) * strength + color * 0.9, 0.8);
      }
    `;

    // 2. SETUP THREE.JS
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mousePos = new THREE.Vector2(0.5, 0.5);
    
    const material = new THREE.ShaderMaterial({
      uniforms: {
        tWater: { value: new THREE.Texture() },
        mouse: { value: mousePos },
        time: { value: 0 }
      },
      vertexShader: base_vert,
      fragmentShader: fluid_frag,
      transparent: true
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 3. INTERACTION LOGIC
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mousePos.x = (e.clientX - rect.left) / rect.width;
      mousePos.y = 1.0 - (e.clientY - rect.top) / rect.height;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 4. ANIMATION LOOP
    let frame;
    const animate = (t) => {
      material.uniforms.time.value = t * 0.001;
      material.uniforms.mouse.value = mousePos;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate(0);

    // 5. RESIZE
    const handleResize = () => {
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frame);
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [mountRef]);

  return null;
};

// --- PROFILE UI ---
const Profile = ({ session }) => {
  const user = session?.user;
  const mountRef = useRef(null);
  const [profile, setProfile] = useState({ full_name: '', target_role: 'Full Stack Developer' });

  return (
    <div className="profile-page-root">
      {/* Background Layer */}
      <div ref={mountRef} className="liquid-canvas-container" />
      <LiquidBackground mountRef={mountRef} />

      {/* Content Overlay */}
      <div className="profile-overlay">
        <div className="profile-flex-container">
          <div className="hero-text">
            <h1>Welcome Back .!</h1>
            <button className="skip-btn">Skip the lag ?</button>
          </div>

          <div className="glass-login-card">
            <h2>Login</h2>
            <p>Glad you're back.!</p>
            <div className="input-stack">
              <input 
                type="text" 
                placeholder="Full Name" 
                value={profile.full_name}
                onChange={(e) => setProfile({...profile, full_name: e.target.value})}
              />
              <select 
                value={profile.target_role}
                onChange={(e) => setProfile({...profile, target_role: e.target.value})}
              >
                <option>Full Stack Developer</option>
                <option>Frontend Developer</option>
              </select>
            </div>
            <button className="save-btn-gradient">Save Changes</button>
            <div className="footer-links">
              <span onClick={() => supabase.auth.signOut()}>Logout Session</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;