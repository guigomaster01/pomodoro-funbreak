import React from 'react';

interface BreakGameProps {
    isBreak: boolean;
    onEndBreak: () => void;
}

const BreakGame: React.FC<BreakGameProps> = ({ isBreak, onEndBreak }) => {
    if (!isBreak) return null;

    return (
        <div className="w-full flex flex-col items-center justify-center animate-fade-in space-y-4">
            <h2 className="text-2xl font-bold text-green-400">Tic-Tac-Toe Time!</h2>
            <div className="w-full h-[400px] sm:h-[500px] bg-slate-700 rounded-lg overflow-hidden shadow-inner">
                <iframe
                    src="https://tic-tac-toe-infinito.vercel.app/"
                    title="Tic-Tac-Toe Game"
                    className="w-full h-full border-0"
                    sandbox="allow-scripts allow-same-origin"
                />
            </div>
            <button 
                onClick={onEndBreak} 
                className="px-6 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all transform hover:scale-105"
            >
                I'm ready to focus!
            </button>
        </div>
    );
};

export default BreakGame;
