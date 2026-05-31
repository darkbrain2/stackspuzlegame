'use client';

import { useState, useEffect } from 'react';
import { Play, Trophy, Cpu, Hexagon, Code, Shield } from 'lucide-react';
import { AppConfig, UserSession, showConnect } from '@stacks/connect';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState('play');
  const [solution, setSolution] = useState('');
  
  // Mock Stacks configuration
  const appConfig = new AppConfig(['store_write', 'publish_data']);
  const userSession = new UserSession({ appConfig });

  useEffect(() => {
    setMounted(true);
    if (userSession.isUserSignedIn()) {
      setUserData(userSession.loadUserData());
    }
  }, []);

  const authenticate = () => {
    showConnect({
      appDetails: {
        name: 'Stacks Pro Puzzle',
        icon: window.location.origin + '/favicon.ico',
      },
      redirectTo: '/',
      onFinish: () => {
        setUserData(userSession.loadUserData());
      },
      userSession,
    });
  };

  const disconnect = () => {
    userSession.signUserOut('/');
    setUserData(null);
  };

  const handleSubmitSolution = (e) => {
    e.preventDefault();
    alert('Mock contract call: submit solution ' + solution);
    setSolution('');
  };

  if (!mounted) return null;

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo gradient-text">
          STACKS<span style={{color: 'white'}}>PUZZLE</span>
        </div>
        <div>
          {userData ? (
            <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
              <div className="badge badge-success">
                {userData.profile.stxAddress.mainnet.substring(0, 6)}...{userData.profile.stxAddress.mainnet.slice(-4)}
              </div>
              <button className="btn-secondary" onClick={disconnect}>Disconnect</button>
            </div>
          ) : (
            <button className="btn-primary" onClick={authenticate}>Connect Wallet</button>
          )}
        </div>
      </header>

      <main className="main-content">
        <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
          <div>
            <h1 style={{fontSize: '3rem', marginBottom: '16px'}} className="gradient-text">
              DECIPHER THE CHAIN
            </h1>
            <p style={{fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6'}}>
              Welcome to the ultimate on-chain puzzle experience. 
              Solve cryptographic challenges, submit your answers to the Stacks smart contract, 
              and earn unique rewards directly to your wallet.
            </p>
          </div>

          <div className="glass-card">
            <h3 style={{fontSize: '1.5rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px'}}>
              <Trophy size={24} color="var(--primary)" /> Leaderboard Stats
            </h3>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
              <div style={{background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px'}}>
                <div style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Total Solved</div>
                <div style={{fontSize: '2rem', fontWeight: 'bold', fontFamily: 'Orbitron'}}>1,204</div>
              </div>
              <div style={{background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px'}}>
                <div style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Total Rewards (STX)</div>
                <div style={{fontSize: '2rem', fontWeight: 'bold', fontFamily: 'Orbitron'}}>5,420</div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{display: 'flex', flexDirection: 'column'}}>
          <div style={{display: 'flex', gap: '20px', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px'}}>
            <button 
              onClick={() => setActiveTab('play')}
              style={{
                background: 'none', border: 'none', color: activeTab === 'play' ? 'white' : 'var(--text-muted)',
                fontFamily: 'Orbitron', fontSize: '1.2rem', cursor: 'pointer',
                borderBottom: activeTab === 'play' ? '2px solid var(--primary)' : 'none',
                paddingBottom: '8px'
              }}
            >
              Active Puzzles
            </button>
            <button 
              onClick={() => setActiveTab('create')}
              style={{
                background: 'none', border: 'none', color: activeTab === 'create' ? 'white' : 'var(--text-muted)',
                fontFamily: 'Orbitron', fontSize: '1.2rem', cursor: 'pointer',
                borderBottom: activeTab === 'create' ? '2px solid var(--primary)' : 'none',
                paddingBottom: '8px'
              }}
            >
              Create Puzzle
            </button>
          </div>

          {activeTab === 'play' && (
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '20px'}}>
              <div style={{background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', padding: '20px', border: '1px solid var(--glass-border)'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px'}}>
                  <div>
                    <h4 style={{fontSize: '1.2rem', marginBottom: '8px'}}>Genesis Block Enigma</h4>
                    <span className="badge badge-pending">Unsolved</span>
                  </div>
                  <div style={{textAlign: 'right'}}>
                    <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Reward</div>
                    <div style={{fontFamily: 'Orbitron', color: 'var(--secondary)', fontWeight: 'bold'}}>500 PTS</div>
                  </div>
                </div>
                <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px'}}>
                  I speak without a voice, I leave a trail without moving. 
                  My blocks are mined but not of stone. What am I?
                </p>
                <form onSubmit={handleSubmitSolution} style={{display: 'flex', gap: '10px'}}>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="Enter your solution..." 
                    value={solution}
                    onChange={(e) => setSolution(e.target.value)}
                  />
                  <button type="submit" className="btn-primary" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <Play size={18} /> Submit
                  </button>
                </form>
              </div>

              <div style={{background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', padding: '20px', border: '1px solid var(--glass-border)', opacity: 0.7}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px'}}>
                  <div>
                    <h4 style={{fontSize: '1.2rem', marginBottom: '8px'}}>Nakamoto's Echo</h4>
                    <span className="badge badge-success">Solved</span>
                  </div>
                  <div style={{textAlign: 'right'}}>
                    <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Reward</div>
                    <div style={{fontFamily: 'Orbitron', color: 'var(--secondary)', fontWeight: 'bold'}}>250 PTS</div>
                  </div>
                </div>
                <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px'}}>
                  Solved by SP31...XYZ on Block #104,233.
                </p>
                <button className="btn-secondary" disabled style={{width: '100%', opacity: 0.5, cursor: 'not-allowed'}}>
                  Already Solved
                </button>
              </div>
            </div>
          )}

          {activeTab === 'create' && (
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '40px 20px'}}>
              <Hexagon size={48} color="var(--primary)" style={{marginBottom: '20px'}} />
              <h3 style={{fontSize: '1.5rem', marginBottom: '16px'}}>Create New On-Chain Puzzle</h3>
              <p style={{color: 'var(--text-muted)', marginBottom: '24px'}}>
                Only administrators can deploy new puzzles to the contract.
                Connect with the owner wallet to access the creator tools.
              </p>
              <button className="btn-secondary" style={{display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto'}}>
                <Shield size={18} /> Verify Owner Status
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
