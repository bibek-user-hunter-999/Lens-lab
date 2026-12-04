import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function HeartScene({ compact = false }) {
  const mountRef = useRef(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#08152d');
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.1, 7.5);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const key = new THREE.DirectionalLight(0xffffff, 2.5); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.PointLight(0x2c8dff, 22, 12); rim.position.set(-3, 1, 3); scene.add(rim);

    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, 0.35);
    heartShape.bezierCurveTo(-0.15, 0.85, -1.1, 0.9, -1.15, 0.05);
    heartShape.bezierCurveTo(-1.2, -0.65, -0.35, -1.15, 0, -1.5);
    heartShape.bezierCurveTo(0.35, -1.15, 1.2, -0.65, 1.15, 0.05);
    heartShape.bezierCurveTo(1.1, 0.9, 0.15, 0.85, 0, 0.35);
    const geometry = new THREE.ExtrudeGeometry(heartShape, { depth: 0.52, bevelEnabled: true, bevelSegments: 5, steps: 2, bevelSize: 0.13, bevelThickness: 0.13 });
    geometry.center();
    const heart = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xc93655, roughness: 0.35, metalness: 0.08 }));
    heart.scale.set(1.05, 1.05, 0.9);
    scene.add(heart);

    // Simplified vessel shapes are illustrative, not an anatomical medical model.
    const vesselMat = new THREE.MeshStandardMaterial({ color: 0x3e8cff, roughness: 0.3 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xe34a55, roughness: 0.3 });
    const addVessel = (x, y, z, h, mat, lean=0) => {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.19, h, 16), mat);
      mesh.position.set(x,y,z); mesh.rotation.z=lean; scene.add(mesh);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), mat);
      cap.position.set(x+Math.sin(lean)*h/2,y+h/2,z); scene.add(cap);
    };
    addVessel(-0.42, 1.13, 0, 1.15, vesselMat, -0.12);
    addVessel(0.43, 1.2, 0.08, 1.05, redMat, 0.1);
    addVessel(-0.8, 0.62, 0, 0.72, vesselMat, -0.8);
    addVessel(0.82, 0.62, 0.05, 0.7, redMat, 0.8);

    const particles = [];
    for (let i=0;i<18;i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), new THREE.MeshBasicMaterial({color:i%2?0x5faaff:0xff7784}));
      p.position.set((Math.random()-.5)*2.3, (Math.random()-.5)*2.5, 0.5);
      scene.add(p); particles.push(p);
    }
    const resize = () => {
      const w = mount.clientWidth || 400, h = mount.clientHeight || 300;
      camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);
    };
    resize();
    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      heart.rotation.y = Math.sin(Date.now()*0.0005)*0.13;
      heart.scale.set(1.05, 1.05 + Math.sin(Date.now()*0.003)*0.025, 0.9);
      particles.forEach((p,i)=>{p.position.y += 0.003; if(p.position.y>1.6)p.position.y=-1.5;});
      renderer.render(scene,camera);
    };
    animate();
    const observer = new ResizeObserver(resize); observer.observe(mount);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); renderer.dispose(); geometry.dispose(); mount.removeChild(renderer.domElement); };
  }, []);
  return <div className={compact ? 'heart-scene compact' : 'heart-scene'} ref={mountRef} aria-label="Illustrative interactive 3D heart model"/>;
}
export default HeartScene;