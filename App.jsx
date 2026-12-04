import React, { useState } from 'react';
import { BookOpen, Camera, FlaskConical, Atom, HeartPulse, Sparkles, Play, Volume2, Languages, RotateCcw, ChevronRight, Upload, Menu } from 'lucide-react';
import HeartScene from './HeartScene.jsx';

const topics = [
  { id:'heart', title:'Human Heart', subject:'Biology', icon:HeartPulse, color:'pink', detail:'Explore chambers, valves and the path of blood through the heart.' },
  { id:'motion', title:'Laws of Motion', subject:'Physics', icon:Atom, color:'blue', detail:'Understand force, inertia and motion with visual examples.' },
  { id:'reaction', title:'Chemical Reactions', subject:'Chemistry', icon:FlaskConical, color:'green', detail:'See how reactants transform into products.' }
];

function App() {
  const [active, setActive] = useState('heart');
  const [panel, setPanel] = useState('overview');
  const [language, setLanguage] = useState('English');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [fileName, setFileName] = useState('');
  const selected = topics.find(t => t.id === active);

  const explain = (q = question) => {
    const prompts = {
      heart: 'The human heart is a muscular organ with four chambers. The right side sends deoxygenated blood to the lungs. The left side receives oxygen-rich blood from the lungs and pumps it around the body. Valves keep blood moving in one direction.',
      motion: 'Newton’s laws describe how forces affect motion. An object remains at rest or in uniform motion unless acted on by a net external force. Greater net force produces greater acceleration, while greater mass produces less acceleration for the same force.',
      reaction: 'A chemical reaction rearranges atoms to form new substances. Reactants are changed into products. Atoms are conserved, so a balanced chemical equation has the same number of each type of atom on both sides.'
    };
    const base = prompts[active];
    setAnswer(q.trim() ? `Question: ${q}\n\n${base}\n\nTry observing the model and connect each part to the explanation.` : base);
    setPanel('explain');
  };

  const handleUpload = (e) => {
    const f = e.target.files?.[0];
    if (f) { setFileName(f.name); setAnswer(`Selected "${f.name}". Image recognition is a planned integration point in this starter project. For now, choose a topic below to explore its learning model.`); setPanel('explain'); }
  };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><Atom size={25}/></span><span>Lab<span>Lens</span><small>THE CLASSROOM THAT FITS IN YOUR PHONE</small></span></a>
      <nav><a className="active" href="#learn">Learn</a><a href="#how">How it works</a><a href="#about">About</a></nav>
      <button className="language" onClick={() => setLanguage(language === 'English' ? 'नेपाली' : 'English')}><Languages size={16}/>{language}</button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> CLASS 12 SCIENCE • VISUAL LEARNING</div>
          <h1>Don't just read science.<br/><em>See it. Explore it.</em></h1>
          <p>Turn difficult textbook concepts into interactive 3D learning experiences, with simple explanations designed for students.</p>
          <div className="hero-actions"><a className="primary-btn" href="#learn">Start exploring <ChevronRight size={18}/></a><a className="secondary-btn" href="#how"><Play size={16}/> How it works</a></div>
          <div className="hero-note"><span>✦</span> Learn visually, one concept at a time.</div>
        </div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-card"><div className="mini-label">INTERACTIVE MODEL</div><HeartScene compact/><div className="hero-card-bottom"><span>Human heart</span><span className="live-dot">● LIVE MODEL</span></div></div><div className="float-tag tag-top"><Sparkles size={15}/> 3D learning</div><div className="float-tag tag-bottom"><BookOpen size={15}/> Class 12 topics</div></div>
      </section>

      <section className="learning" id="learn">
        <div className="section-heading"><div><div className="eyebrow">YOUR LEARNING SPACE</div><h2>Explore a concept</h2><p>Select a topic to open its interactive learning model.</p></div><div className="class-pill">CLASS 12 <span>•</span> SCIENCE</div></div>
        <div className="topic-grid">{topics.map(t => {const Icon=t.icon; return <button key={t.id} className={`topic-card ${active===t.id?'selected':''}`} onClick={()=>{setActive(t.id);setPanel('overview');setAnswer('');}}><span className={`topic-icon ${t.color}`}><Icon size={23}/></span><span className="topic-meta">{t.subject}</span><strong>{t.title}</strong><small>{t.detail}</small><span className="topic-open">Explore model <ChevronRight size={15}/></span></button>})}</div>

        <div className="workspace">
          <div className="model-panel">
            <div className="panel-top"><div><span className="eyebrow">3D LEARNING MODEL</span><h3>{selected.title}</h3></div><span className="model-status"><i/> Interactive preview</span></div>
            <div className="scene-wrap">{active==='heart' ? <HeartScene/> : <div className="placeholder-model"><div className={`placeholder-symbol ${active}`}>{active==='motion'?'F = ma':'A + B → C'}</div><p>{active==='motion'?'Force • Mass • Acceleration':'Reactants • Products • Conservation'}</p><span>Concept visual preview</span></div>}</div>
            <div className="model-controls"><button onClick={()=>setPanel('overview')}><RotateCcw size={15}/> Reset view</button><span>Drag to explore • Scroll to zoom</span><button onClick={()=>explain('') }><Sparkles size={15}/> Explain model</button></div>
          </div>
          <aside className="info-panel">
            <div className="tabs"><button className={panel==='overview'?'on':''} onClick={()=>setPanel('overview')}>Overview</button><button className={panel==='explain'?'on':''} onClick={()=>setPanel('explain')}>AI Explain</button></div>
            {panel==='overview' ? <div className="info-content"><div className="info-icon"><BookOpen size={20}/></div><h3>Understand the basics</h3><p>{selected.detail}</p><div className="fact-box"><strong>Learning tip</strong><p>Rotate the model, notice its main parts, then use the explanation panel to connect what you see with the science behind it.</p></div><button className="wide-btn" onClick={()=>explain('')}>Get simple explanation <ChevronRight size={16}/></button></div> :
            <div className="info-content"><div className="info-icon sparkle"><Sparkles size={20}/></div><h3>Ask LabLens</h3><p>Ask a question about {selected.title.toLowerCase()}.</p><textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="e.g. What is the function of the valves?"/><button className="wide-btn" onClick={()=>explain()}>Generate explanation <Sparkles size={16}/></button>{answer && <div className="answer-box"><div className="answer-title"><Sparkles size={14}/> Learning explanation</div><p>{answer}</p><div className="answer-actions"><button onClick={()=>setLanguage(language==='English'?'नेपाली':'English')}><Languages size={14}/> {language}</button><button onClick={()=>{if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(answer);window.speechSynthesis.speak(u);}}}><Volume2 size={14}/> Read aloud</button></div></div>}</div>}
          </aside>
        </div>
      </section>

      <section className="scan-section" id="how"><div className="scan-copy"><div className="eyebrow">SCAN & LEARN</div><h2>Bring your textbook<br/><em>to life.</em></h2><p>Choose a diagram or capture a page from your science book. Image recognition can be connected here to identify a topic and open its learning model.</p><label className="upload-btn"><Camera size={18}/> Choose an image <input type="file" accept="image/*" onChange={handleUpload}/></label>{fileName&&<span className="file-name"><Upload size={13}/>{fileName}</span>}</div><div className="scan-steps"><div className="scan-step"><span>01</span><div><strong>Scan a diagram</strong><small>Use your phone camera or upload an image.</small></div></div><div className="scan-step"><span>02</span><div><strong>Explore the model</strong><small>View a visual explanation of the selected concept.</small></div></div><div className="scan-step"><span>03</span><div><strong>Ask and understand</strong><small>Get clear explanations and test your understanding.</small></div></div></div></section>

      <section className="features" id="about"><div className="eyebrow">MADE FOR CURIOUS MINDS</div><h2>Science should feel <em>understandable.</em></h2><div className="feature-grid"><div><span>✦</span><strong>Interactive 3D</strong><p>Explore concepts visually instead of memorising diagrams.</p></div><div><span>◉</span><strong>Simple explanations</strong><p>Break complex ideas into student-friendly language.</p></div><div><span>⌁</span><strong>Learn anywhere</strong><p>A responsive interface designed for phones and laptops.</p></div></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Atom size={21}/></span><span>Lab<span>Lens</span><small>LEARN SMART, LIVE BETTER</small></span></a><p>Class 12 science learning concept • Student project prototype</p><span>© 2026 LabLens</span></footer>
  </div>;
}
export default App;