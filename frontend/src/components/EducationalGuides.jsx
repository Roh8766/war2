import React, { useState } from 'react';

const EducationalGuides = () => {
  const [activeTab, setActiveTab] = useState('voter');

  const guides = {
    voter: {
      title: "How to Register as a Voter",
      icon: "👤",
      color: "from-blue-500 to-indigo-600",
      steps: [
        {
          title: "Check Eligibility",
          description: "You must be a U.S. citizen, at least 18 years old on Election Day, and meet your state's residency requirements."
        },
        {
          title: "Choose Your Method",
          description: "Register online (in 42 states + DC), by mail using the National Mail Voter Registration Form, or in person at your local election office."
        },
        {
          title: "Submit Application",
          description: "Ensure your application is submitted before your state's deadline (often 15-30 days before the election)."
        },
        {
          title: "Verify Registration",
          description: "Check your voter registration status a few weeks after submitting to ensure everything was processed correctly."
        }
      ]
    },
    candidate: {
      title: "How to Run as a Candidate",
      icon: "🏛️",
      color: "from-amber-500 to-orange-600",
      steps: [
        {
          title: "Determine Eligibility",
          description: "Check age, citizenship, and residency requirements for the specific office you wish to hold (Local, State, or Federal)."
        },
        {
          title: "File Paperwork",
          description: "Submit a Declaration of Candidacy or Statement of Organization with your local board of elections or Secretary of State."
        },
        {
          title: "Campaign Finance",
          description: "Register a candidate committee and understand the reporting requirements for donations and expenditures."
        },
        {
          title: "Ballot Access",
          description: "Many offices require you to collect a minimum number of signatures from registered voters in your district to qualify."
        }
      ]
    },
    process: {
      title: "The Voting Process",
      icon: "🗳️",
      color: "from-emerald-500 to-teal-600",
      steps: [
        {
          title: "Research Your Ballot",
          description: "Look up your sample ballot ahead of time to research candidates and ballot measures."
        },
        {
          title: "Choose How to Vote",
          description: "Decide between early voting, mail-in/absentee ballot, or voting in person on Election Day."
        },
        {
          title: "Cast Your Vote",
          description: "Follow the instructions on your ballot carefully. If voting in person, ensure you have any required identification."
        },
        {
          title: "Track Your Ballot",
          description: "If voting by mail, many states allow you to track your ballot online to ensure it was received and counted."
        }
      ]
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-16 mb-20 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Election Information Hub</h2>
        <p className="text-slate-600">Everything you need to know about participating in the democratic process.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {Object.entries(guides).map(([key, guide]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-sm ${
              activeTab === key 
                ? `bg-slate-900 text-white scale-105 shadow-md` 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <span>{guide.icon}</span>
            {guide.title.split(' ').slice(-2).join(' ')}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 transition-all duration-500">
        <div className={`p-8 bg-gradient-to-r ${guides[activeTab].color} text-white`}>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-4xl">{guides[activeTab].icon}</span>
            <h3 className="text-2xl font-bold">{guides[activeTab].title}</h3>
          </div>
          <p className="text-white/80">Step-by-step guide to help you navigate the process.</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {guides[activeTab].steps.map((step, index) => (
              <div key={index} className="relative pl-12 group">
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                  {index + 1}
                </div>
                <h4 className="font-bold text-slate-800 mb-2">{step.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 p-6 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-500">
            For more specific details, please visit your local <strong>Secretary of State</strong> website or <strong>Vote.gov</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EducationalGuides;
