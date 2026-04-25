import React from 'react';

const MapLocator = ({ pollingPlace }) => {
  if (!pollingPlace) return null;

  // For demonstration, we use a mock embedded Google Map via iframe, searching the query.
  // In production with an API key, use the official Maps JavaScript API or Embed API.
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(pollingPlace.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 bg-slate-50">
        <div className="flex items-start gap-4">
          <div className="bg-primary-100 p-3 rounded-full text-primary-600 mt-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-800">{pollingPlace.locationName}</h4>
            <p className="text-slate-600 mt-1">{pollingPlace.address}</p>
            <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Hours: {pollingPlace.pollingHours}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-80 relative bg-slate-100">
        <iframe 
          title="Polling Place Map"
          width="100%" 
          height="100%" 
          frameBorder="0" 
          scrolling="no" 
          marginHeight="0" 
          marginWidth="0" 
          src={mapUrl}
          className="absolute inset-0"
          aria-label={`Map showing location of ${pollingPlace.locationName}`}
        ></iframe>
      </div>
    </div>
  );
};

export default MapLocator;
