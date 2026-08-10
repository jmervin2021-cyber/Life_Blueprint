import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [goals, setGoals] = useState({ duty: '', fortitude: '', reflection: '' });
  const [completed, setCompleted] = useState(false);
  const [essay, setEssay] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ backgroundColor: '#FAF8F5', color: '#2B2623', minHeight: '100vh' }}>
      
      {/* Editorial Header */}
      <header style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E8E2D9', padding: '28px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="text-3xl md:text-4xl font-serif italic" style={{ color: '#2B2623', margin: 0, fontWeight: 300 }}>Pathway & Principle</h1>
          <p className="text-xs uppercase tracking-widest mt-1" style={{ color: '#766B63', letterSpacing: '0.15em' }}>A sanctuary for purpose & daily growth</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-light" style={{ backgroundColor: '#F3EFEA', border: '1px solid #E8E2D9', color: '#6E7E6E' }}>
          <span>🌿</span> Welcome to your daily space
        </div>
      </header>

      {/* Terracotta Accent Banner */}
      <div style={{ backgroundColor: '#C47C66', color: '#FFFFFF', padding: '14px 40px', textAlign: 'center' }}>
        <p className="text-xs uppercase tracking-widest font-light" style={{ letterSpacing: '0.2em', margin: 0 }}>
          Grounded in Faith · Built on Accountability · Rooted in Strength
        </p>
      </div>

      {/* Clean Navigation Tabs */}
      <nav style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E8E2D9', padding: '16px 40px', display: 'flex', justifyContent: 'center', gap: '32px', overflowX: 'auto' }}>
        {[
          { id: 'dashboard', label: 'Daily Focus' },
          { id: 'affirmations', label: 'Daily Wisdom' },
          { id: 'curriculum', label: 'Growth Path' },
          { id: 'support', label: 'Community & Support' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="text-sm tracking-wider uppercase transition-all whitespace-nowrap pb-1"
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid #C47C66' : '2px solid transparent',
              color: activeTab === tab.id ? '#C47C66' : '#766B63',
              fontWeight: activeTab === tab.id ? 500 : 300,
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Faded Pampas Banner Underlay Section */}
      <div className="faded-pampas-bg py-10 border-b border-[#E8E2D9]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-serif italic text-2xl md:text-3xl text-[#2B2623] font-light">
            "Every step taken in intentional discipline brings clarity to the soul."
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        
        {/* DAILY FOCUS TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="faded-botanical-card rounded-2xl p-8 md:p-10 shadow-xs">
              <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full" style={{ backgroundColor: '#FAF8F5', color: '#6E7E6E', border: '1px solid #E8E2D9' }}>
                Daily Intention
              </span>
              
              <h2 className="text-4xl md:text-5xl font-serif font-light mt-4 mb-3" style={{ color: '#2B2623' }}>
                The Daily Three Commitment
              </h2>
              <p className="text-lg font-serif italic mb-8" style={{ color: '#766B63' }}>
                Anchor your day with clear purpose. Honesty with yourself builds true character.
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: '#766B63', letterSpacing: '0.1em' }}>
                    1. Duty (Work, Provision, Family)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., Complete project milestone & care for family"
                    className="w-full rounded-lg p-4 text-sm font-light"
                    value={goals.duty}
                    onChange={(e) => setGoals({...goals, duty: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: '#766B63', letterSpacing: '0.1em' }}>
                    2. Fortitude (Discipline & Restraint)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., Physical training session & clear focus"
                    className="w-full rounded-lg p-4 text-sm font-light"
                    value={goals.fortitude}
                    onChange={(e) => setGoals({...goals, fortitude: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: '#766B63', letterSpacing: '0.1em' }}>
                    3. Reflection (Spiritual & Grounding)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g., Morning prayer & quiet contemplation"
                    className="w-full rounded-lg p-4 text-sm font-light"
                    value={goals.reflection}
                    onChange={(e) => setGoals({...goals, reflection: e.target.value})}
                  />
                </div>

                <button 
                  onClick={() => setCompleted(true)}
                  className="w-full p-4 rounded-lg transition-all tracking-widest text-xs uppercase font-medium mt-4 shadow-xs"
                  style={{
                    backgroundColor: completed ? '#6E7E6E' : '#C47C66',
                    color: '#FFFFFF',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  {completed ? '✓ Today’s Commitment Sealed' : 'Seal Today’s Commitment'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AFFIRMATIONS TAB */}
        {activeTab === 'affirmations' && (
          <div className="space-y-6">
            <div className="mb-8 text-center">
              <h2 className="text-4xl md:text-5xl font-serif font-light mb-2" style={{ color: '#2B2623' }}>Daily Wisdom & Mindset</h2>
              <p className="text-base font-serif italic" style={{ color: '#766B63' }}>Timeless truths to center your thoughts and strengthen your resolve.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Personal Responsibility", text: "I carry the weight of my own choices, building strength through direct accountability and steady effort." },
                { title: "Spiritual Grounding", text: "With God as my anchor, I have the spiritual calm and protection needed to navigate life's trials." },
                { title: "Civic Heritage", text: "I honor the legacy of those who built our freedoms through quiet dedication, integrity, and hard work." },
                { title: "Natural Order", text: "I find deep peace and stability in objective truth, enduring principles, and the harmony of the natural world." }
              ].map((item, idx) => (
                <div key={idx} className="faded-botanical-card rounded-2xl p-8 flex flex-col justify-between shadow-xs">
                  <span className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C47C66', letterSpacing: '0.15em' }}>{item.title}</span>
                  <p className="font-serif text-2xl leading-relaxed italic font-light" style={{ color: '#2B2623' }}>"{item.text}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CURRICULUM TAB */}
        {activeTab === 'curriculum' && (
          <div className="faded-botanical-card rounded-2xl p-8 md:p-10 space-y-6 shadow-xs">
            <div>
              <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full" style={{ backgroundColor: '#FAF8F5', color: '#6E7E6E', border: '1px solid #E8E2D9' }}>
                Growth Module 1
              </span>
              <h2 className="text-4xl font-serif font-light mt-4" style={{ color: '#2B2623' }}>Foundations of Fortitude</h2>
              <p className="text-base font-serif italic mt-1" style={{ color: '#766B63' }}>Watch the teaching below, reflect quietly for 48 hours, and submit your insights.</p>
            </div>

            <div className="aspect-video rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F3EFEA', border: '1px solid #E8E2D9' }}>
              <span className="text-xs font-light tracking-widest uppercase flex items-center gap-2" style={{ color: '#766B63' }}>▶ Play Video Module</span>
            </div>
            
            <div className="pt-6 space-y-5" style={{ borderTop: '1px solid #E8E2D9' }}>
              <div className="flex justify-between items-center text-xs p-4 rounded-lg font-light" style={{ backgroundColor: '#FAF8F5', border: '1px solid #E8E2D9', color: '#766B63' }}>
                <span className="uppercase tracking-wider">Digest Window Status</span>
                <span className="font-mono font-medium" style={{ color: '#C47C66' }}>48:00:00 Remaining</span>
              </div>
              
              <div>
                <label className="block text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: '#766B63', letterSpacing: '0.1em' }}>Reflection Essay:</label>
                <textarea 
                  rows="4"
                  placeholder="Express what you gained from this module and how you plan to apply it..."
                  className="w-full rounded-lg p-4 text-sm font-light"
                  value={essay}
                  onChange={(e) => setEssay(e.target.value)}
                />
              </div>

              <button 
                onClick={() => setSubmitted(true)}
                className="w-full p-4 rounded-lg transition-all tracking-widest text-xs uppercase font-medium shadow-xs"
                style={{
                  backgroundColor: submitted ? '#6E7E6E' : '#C47C66',
                  color: '#FFFFFF',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {submitted ? '✓ Reflection Successfully Recorded' : 'Submit Reflection'}
              </button>
            </div>
          </div>
        )}

        {/* SUPPORT HUB TAB */}
        {activeTab === 'support' && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif font-light mb-2" style={{ color: '#2B2623' }}>Community & Support Directory</h2>
              <p className="text-base font-serif italic" style={{ color: '#766B63' }}>
                Immediate crisis intervention, traditional 12-step fellowships, and faith-centered recovery networks.
              </p>
            </div>

            {/* Immediate Crisis Lifelines */}
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest font-semibold block" style={{ color: '#C47C66', letterSpacing: '0.15em' }}>
                Crisis Lifelines (24/7)
              </span>

              <div className="faded-botanical-card rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
                <div>
                  <h3 className="font-serif font-light text-2xl" style={{ color: '#2B2623' }}>988 Suicide & Crisis Lifeline</h3>
                  <p className="text-xs mt-1 font-light" style={{ color: '#766B63' }}>Free, confidential 24/7 support for emotional distress or mental health crisis.</p>
                </div>
                <a href="tel:988" className="px-5 py-3 rounded-lg text-xs uppercase tracking-widest font-medium transition-colors whitespace-nowrap shadow-xs" style={{ backgroundColor: '#FADBD8', color: '#78281F', textDecoration: 'none' }}>
                  Call 988
                </a>
              </div>

              <div className="faded-botanical-card rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
                <div>
                  <h3 className="font-serif font-light text-2xl" style={{ color: '#2B2623' }}>SAMHSA National Helpline</h3>
                  <p className="text-xs mt-1 font-light" style={{ color: '#766B63' }}>Confidential, 24/7 treatment referral and information service for substance use.</p>
                </div>
                <a href="tel:18006624357" className="px-5 py-3 rounded-lg text-xs uppercase tracking-widest font-medium transition-colors whitespace-nowrap shadow-xs" style={{ backgroundColor: '#F3EFEA', color: '#2B2623', border: '1px solid #E8E2D9', textDecoration: 'none' }}>
                  1-800-662-4357
                </a>
              </div>
            </div>

            {/* 12-Step & Peer Recovery Fellowships */}
            <div className="space-y-4 pt-4">
              <span className="text-xs uppercase tracking-widest font-semibold block" style={{ color: '#6E7E6E', letterSpacing: '0.15em' }}>
                12-Step & Peer Support Fellowships
              </span>

              {/* Alcoholics Anonymous */}
              <div className="faded-botanical-card rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
                <div>
                  <h3 className="font-serif font-light text-2xl" style={{ color: '#2B2623' }}>Alcoholics Anonymous (AA)</h3>
                  <p className="text-xs mt-1 font-light" style={{ color: '#766B63' }}>
                    Traditional peer fellowship centered on personal recovery, accountability, and spiritual growth.
                  </p>
                </div>
                <a href="https://www.aa.org" target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-lg text-xs uppercase tracking-widest font-medium transition-colors whitespace-nowrap shadow-xs" style={{ backgroundColor: '#6E7E6E', color: '#FFFFFF', textDecoration: 'none' }}>
                  Find a Meeting
                </a>
              </div>

              {/* Narcotics Anonymous */}
              <div className="faded-botanical-card rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
                <div>
                  <h3 className="font-serif font-light text-2xl" style={{ color: '#2B2623' }}>Narcotics Anonymous (NA)</h3>
                  <p className="text-xs mt-1 font-light" style={{ color: '#766B63' }}>
                    Global community-based fellowship for individuals recovering from substance dependence.
                  </p>
                </div>
                <a href="https://www.na.org" target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-lg text-xs uppercase tracking-widest font-medium transition-colors whitespace-nowrap shadow-xs" style={{ backgroundColor: '#6E7E6E', color: '#FFFFFF', textDecoration: 'none' }}>
                  Find a Meeting
                </a>
              </div>

              {/* Gamblers Anonymous */}
              <div className="faded-botanical-card rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
                <div>
                  <h3 className="font-serif font-light text-2xl" style={{ color: '#2B2623' }}>Gamblers Anonymous (GA)</h3>
                  <p className="text-xs mt-1 font-light" style={{ color: '#766B63' }}>
                    Fellowship sharing strength and experience to recover from compulsive gambling.
                  </p>
                </div>
                <a href="https://www.gamblersanonymous.org" target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-lg text-xs uppercase tracking-widest font-medium transition-colors whitespace-nowrap shadow-xs" style={{ backgroundColor: '#6E7E6E', color: '#FFFFFF', textDecoration: 'none' }}>
                  Find a Meeting
                </a>
              </div>

              {/* Celebrate Recovery / Faith-Based */}
              <div className="faded-botanical-card rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
                <div>
                  <h3 className="font-serif font-light text-2xl" style={{ color: '#2B2623' }}>Celebrate Recovery (Faith-Centered)</h3>
                  <p className="text-xs mt-1 font-light" style={{ color: '#766B63' }}>
                    Christ-centered 12-step program addressing hurts, habits, and compulsive behaviors.
                  </p>
                </div>
                <a href="https://www.celebraterecovery.com" target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-lg text-xs uppercase tracking-widest font-medium transition-colors whitespace-nowrap shadow-xs" style={{ backgroundColor: '#C47C66', color: '#FFFFFF', textDecoration: 'none' }}>
                  Browse Directory
                </a>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}