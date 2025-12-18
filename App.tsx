import React, { useState } from 'react';
import Experience from './components/Experience';
import { TreeMorphState, THEME } from './types';

const App: React.FC = () => {
  const [treeState, setTreeState] = useState<TreeMorphState>(TreeMorphState.TREE_SHAPE);

  const toggleState = () => {
    setTreeState((prev) => 
      prev === TreeMorphState.TREE_SHAPE 
        ? TreeMorphState.SCATTERED 
        : TreeMorphState.TREE_SHAPE
    );
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none font-serif">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Experience state={treeState} />
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-8 md:p-12">
        
        {/* Header */}
        <header className="flex flex-col items-start gap-2 animate-fade-in-down">
          <h1 className="text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 font-bold tracking-tighter drop-shadow-lg filter">
            ARIX SIGNATURE
          </h1>
          <h2 className="text-xl md:text-2xl text-emerald-100/80 tracking-widest uppercase font-light border-b border-emerald-500/30 pb-2">
            Interactive Holiday Experience
          </h2>
        </header>

        {/* Controls */}
        <footer className="flex flex-col md:flex-row items-end md:items-center justify-between gap-6 pointer-events-auto">
          
          <div className="max-w-md text-emerald-100/60 text-sm md:text-base hidden md:block backdrop-blur-sm bg-black/20 p-4 rounded-lg border border-white/5">
            <p>
              "Experience the magic of convergence. Chaos finds order in the spirit of the season."
            </p>
          </div>

          <button
            onClick={toggleState}
            className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-none border border-amber-400/50 transition-all duration-500 hover:border-amber-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.4)]"
          >
            {/* Button Background Gradient */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-900/80 to-black/80 transition-all duration-300 group-hover:opacity-90 opacity-100"></div>
            
            {/* Shine Effect */}
            <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 transition-all duration-1000 group-hover:left-[100%]"></div>

            <span className="relative z-10 text-amber-100 font-bold tracking-[0.2em] text-sm md:text-lg uppercase group-hover:text-white transition-colors">
              {treeState === TreeMorphState.TREE_SHAPE ? 'Release Magic' : 'Gather Spirit'}
            </span>
          </button>
        </footer>
      </div>

      {/* Decorative Corners */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-emerald-500/10 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default App;
