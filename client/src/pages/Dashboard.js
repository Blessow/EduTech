import React, { useState, useRef, useEffect } from 'react';
import { analyzeStep, saveSession } from '../services/api';
import { BrainCircuit, Play, Lightbulb, AlertTriangle, ArrowRight, Save, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [reasoning, setReasoning] = useState('');
  const [codeStep, setCodeStep] = useState('');
  
  // Problem Setup State
  const [problem, setProblem] = useState({ title: '', desc: '' });
  const [isSetup, setIsSetup] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [history]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const handleSaveSession = async () => {
    try {
      await saveSession({
        problemTitle: problem.title,
        domain: 'coding',
        steps: history
      });
      alert('Session Saved to Profile!');
    } catch (err) { alert('Failed to save'); }
  };

  const submitStep = async () => {
    if (!codeStep.trim()) return;
    setIsProcessing(true);

    // 1. Add User Step locally first
    const newStep = {
      timestamp: new Date(),
      reasoning: reasoning || "No reasoning captured",
      code: codeStep
    };
    
    // 2. Send to Backend AI
    try {
      const { data: feedback } = await analyzeStep({
        stepCount: history.length,
        reasoning,
        code: codeStep
      });

      setHistory(prev => [...prev, { ...newStep, feedback }]);
      setReasoning('');
      setCodeStep('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  // --- RENDER ---
  return (
    <div className="app-container">
      <header className="header">
        <div style={{display:'flex', gap:10, alignItems:'center', fontWeight:'bold'}}>
          <BrainCircuit color="var(--brand-color)"/> EduTech AI
        </div>
        <div style={{display:'flex', gap:10}}>
          {!isSetup && (
            <button className="btn-primary" onClick={handleSaveSession} style={{padding:'5px 15px', fontSize:'0.8rem'}}>
              <Save size={16}/> Save
            </button>
          )}
          <button onClick={handleLogout} style={{background:'none', border:'none', cursor:'pointer'}}>
            <LogOut size={20}/>
          </button>
        </div>
      </header>

      {isSetup ? (
        <div className="setup-container">
          <h2>Initialize Session</h2>
          <input className="form-input" placeholder="Problem Title" onChange={e => setProblem({...problem, title: e.target.value})} style={{marginBottom:10}}/>
          <textarea className="form-textarea" placeholder="Problem Description" onChange={e => setProblem({...problem, desc: e.target.value})} />
          <button className="btn-primary" onClick={() => setIsSetup(false)} style={{marginTop:20, width:'100%', justifyContent:'center'}}>Start Solving</button>
        </div>
      ) : (
        <div className="workspace">
          {/* Timeline Stream */}
          <div className="solution-stream" style={{overflowY:'auto', paddingBottom:120}}>
            <div className="problem-header-sticky">
              <h3>{problem.title}</h3>
              <p style={{color:'var(--text-secondary)'}}>{problem.desc}</p>
            </div>
            
            <div className="timeline">
              {history.map((step, idx) => (
                <div key={idx} className="step-node">
                  <div className="step-reasoning">"{step.reasoning}"</div>
                  <div className="step-content">{step.code}</div>
                  {step.feedback && (
                    <div className="feedback-box">
                      {step.feedback.type === 'metacognition_alert' ? <AlertTriangle color="orange" size={20}/> : <Lightbulb color="green" size={20}/>}
                      <div>
                        <h4>{step.feedback.title}</h4>
                        <p>{step.feedback.message}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div ref={scrollRef} />
            </div>
          </div>

          {/* Input Dock */}
          <div className="input-dock">
             <input className="form-input" style={{marginBottom:10, border:'none', background:'transparent'}} placeholder="Reasoning (Why?)" value={reasoning} onChange={e => setReasoning(e.target.value)}/>
             <div style={{display:'flex', gap:10}}>
               <textarea className="form-textarea" style={{minHeight:60, flex:1}} placeholder="Enter Code Step..." value={codeStep} onChange={e => setCodeStep(e.target.value)}/>
               <button className="btn-primary" onClick={submitStep} disabled={isProcessing}>{isProcessing ? '...' : <ArrowRight/>}</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;