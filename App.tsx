
import React from 'react';
import ChatWindow from './components/ChatWindow';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans flex flex-col items-center justify-center p-4">
      <div 
        className="w-full max-w-4xl h-[90vh] flex flex-col border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-500/10 bg-slate-800/50 backdrop-blur-sm"
      >
        <header className="p-4 border-b border-slate-700 text-center">
          <h1 className="text-2xl font-bold text-cyan-400 tracking-wider">
            Gamer's Chat AI
          </h1>
          <p className="text-sm text-slate-400">Your AI companion for all things gaming</p>
        </header>
        <ChatWindow />
      </div>
    </div>
  );
};

export default App;
