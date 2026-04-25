import React from 'react';
import CalendarBtn from './CalendarBtn';

const Timeline = ({ events }) => {
  if (!events || events.length === 0) return <p>No events found.</p>;

  return (
    <div className="relative border-l-2 border-primary-200 ml-4 md:ml-6 mt-4">
      {events.map((event, index) => {
        const isPast = new Date(event.date) < new Date();
        const dateObj = new Date(event.date);
        const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        return (
          <div key={event.id} className="mb-10 ml-8 animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
            <span className={`absolute flex items-center justify-center w-8 h-8 rounded-full -left-4 ring-4 ring-white ${isPast ? 'bg-slate-300' : 'bg-primary-500'}`}>
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {event.type === 'registration' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />}
                {event.type === 'research' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />}
                {event.type === 'polling' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />}
              </svg>
            </span>
            <div className={`p-5 rounded-xl border shadow-sm ${isPast ? 'bg-slate-50 border-slate-200' : 'bg-white border-primary-100'}`}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h4 className={`text-lg font-bold ${isPast ? 'text-slate-500' : 'text-slate-800'}`}>{event.title}</h4>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full w-max mt-2 md:mt-0 ${isPast ? 'bg-slate-200 text-slate-600' : 'bg-primary-100 text-primary-700'}`}>
                  {formattedDate}
                </span>
              </div>
              <p className="text-slate-600 mb-4">{event.description}</p>
              
              {!isPast && (
                <div className="flex justify-end">
                  <CalendarBtn event={event} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
