import React, { useState } from 'react';
import Timeline from './Timeline';
import MapLocator from './MapLocator';

const Wizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    state: '',
    city: '',
    voterStatus: 'unsure'
  });
  const [timelineData, setTimelineData] = useState([]);
  const [pollingPlace, setPollingPlace] = useState(null);
  const [loading, setLoading] = useState(false);

  const states = ["California", "New York", "Texas", "Florida", "Illinois", "Pennsylvania", "Ohio", "Georgia", "North Carolina", "Michigan"]; 
  
  const cityMapping = {
    "California": ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
    "New York": ["New York City", "Buffalo", "Rochester", "Albany"],
    "Texas": ["Houston", "Austin", "Dallas", "San Antonio"],
    "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville"],
    "Illinois": ["Chicago", "Springfield", "Peoria", "Rockford"],
    "Pennsylvania": ["Philadelphia", "Pittsburgh", "Harrisburg", "Allentown"],
    "Ohio": ["Columbus", "Cleveland", "Cincinnati", "Dayton"],
    "Georgia": ["Atlanta", "Savannah", "Augusta", "Columbus"],
    "North Carolina": ["Charlotte", "Raleigh", "Greensboro", "Durham"],
    "Michigan": ["Detroit", "Grand Rapids", "Lansing", "Ann Arbor"]
  };

  const handleNext = async () => {
    if (step === 1 && formData.state && formData.city) {
      setLoading(true);
      try {
        const res = await fetch('http://localhost:8000/api/timeline', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        setTimelineData(data);
        
        const pollRes = await fetch('http://localhost:8000/api/polling_place', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ state: formData.state, city: formData.city })
        });
        const pollData = await pollRes.json();
        setPollingPlace(pollData);
        
        setStep(2);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
      setLoading(false);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      <div className="bg-linear-to-r from-primary-600 to-secondary-600 p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Smart Election Assistant</h2>
        <p className="text-primary-100 opacity-90">Your personalized guide to the upcoming election.</p>
        
        {/* Progress Bar */}
        <div className="mt-8 flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/20 rounded-full"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-white rounded-full transition-all duration-500 ease-in-out" 
            style={{ width: `${((step - 1) / 2) * 100}%` }}>
          </div>
          
          {[1, 2, 3].map(num => (
            <div key={num} className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full font-bold transition-colors ${step >= num ? 'bg-white text-primary-600 shadow-md' : 'bg-white/20 text-white'}`}>
              {num}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-sm font-medium text-white/80">
          <span>Registration</span>
          <span>Timeline</span>
          <span>Polling Place</span>
        </div>
      </div>

      <div className="p-8 min-h-[400px]">
        {step === 1 && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold mb-6 text-slate-800">Where are you voting?</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="state">
                  State <span className="text-red-500">*</span>
                </label>
                <select 
                  id="state"
                  required
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow"
                  value={formData.state}
                  onChange={e => setFormData({...formData, state: e.target.value, city: ''})}
                  aria-label="Select your state (Required)"
                >
                  <option value="">Select a state...</option>
                  {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="city">
                  City <span className="text-red-500">*</span>
                </label>
                <select 
                  id="city"
                  required
                  disabled={!formData.state}
                  className={`w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow ${!formData.state ? 'bg-slate-50 cursor-not-allowed opacity-60' : ''}`}
                  value={formData.city}
                  onChange={e => setFormData({...formData, city: e.target.value})}
                  aria-label="Select your city (Required)"
                >
                  <option value="">{formData.state ? 'Select a city...' : 'Please select a state first'}</option>
                  {formData.state && cityMapping[formData.state]?.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {!formData.city && <p className="mt-1 text-xs text-red-500">City is required to see your polling place.</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">What is your voter status?</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['unregistered', 'registered', 'unsure'].map(status => (
                    <button
                      key={status}
                      className={`p-4 rounded-xl border-2 text-center capitalize transition-all ${formData.voterStatus === status ? 'border-primary-500 bg-primary-50 text-primary-700 font-semibold' : 'border-slate-200 hover:border-primary-300 text-slate-600'}`}
                      onClick={() => setFormData({...formData, voterStatus: status})}
                      aria-pressed={formData.voterStatus === status}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold mb-6 text-slate-800">Your Election Timeline</h3>
            {loading ? (
              <div className="flex justify-center items-center h-48">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <Timeline events={timelineData} />
            )}
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold mb-6 text-slate-800">Your Polling Place</h3>
            {pollingPlace ? (
              <MapLocator pollingPlace={pollingPlace} />
            ) : (
              <p className="text-slate-500">Loading your polling location...</p>
            )}
          </div>
        )}
      </div>

      <div className="bg-slate-50 p-6 flex justify-between border-t border-slate-100">
        <button 
          onClick={handlePrev}
          disabled={step === 1}
          className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${step === 1 ? 'text-slate-400 cursor-not-allowed' : 'text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 shadow-sm'}`}
          aria-label="Go to previous step"
        >
          Back
        </button>
        {step < 3 ? (
          <button 
            onClick={handleNext}
            disabled={step === 1 && (!formData.state || !formData.city)}
            className={`px-8 py-2.5 rounded-lg font-semibold text-white shadow-md transition-all ${(step === 1 && (!formData.state || !formData.city)) ? 'bg-slate-300 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-700 hover:shadow-lg transform hover:-translate-y-0.5'}`}
            aria-label="Go to next step"
          >
            {loading ? 'Loading...' : 'Continue'}
          </button>
        ) : (
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-2.5 rounded-lg font-semibold text-white bg-secondary-600 hover:bg-secondary-700 shadow-md transition-all hover:shadow-lg transform hover:-translate-y-0.5"
            aria-label="Start over"
          >
            Finish & Restart
          </button>
        )}
      </div>
    </div>
  );
};

export default Wizard;
