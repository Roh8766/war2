import React from 'react';
import Wizard from './components/Wizard';
import EducationalGuides from './components/EducationalGuides';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Ready to Vote?
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Navigate your local election process with confidence. Find your deadlines, research your ballot, and locate your polling place.
        </p>
      </header>

      <main>
        <Wizard />
        <EducationalGuides />
      </main>

      <footer className="mt-20 text-center text-slate-500 text-sm">
        <p>Built with ❤️ for informed voters.</p>
        <p className="mt-2">Disclaimer: This is an educational tool. Always verify information with your local election office.</p>
      </footer>
    </div>
  );
}

export default App;
