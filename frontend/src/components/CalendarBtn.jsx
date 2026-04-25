import React from 'react';

const CalendarBtn = ({ event }) => {
  const generateGoogleCalendarUrl = () => {
    // Simple URL generation for Google Calendar
    const baseUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE";
    const text = encodeURIComponent(event.title);
    const details = encodeURIComponent(event.description);
    
    // Format date for Google Calendar (YYYYMMDD)
    const dateObj = new Date(event.date);
    const dateStr = dateObj.toISOString().split('T')[0].replace(/-/g, '');
    const dates = `${dateStr}/${dateStr}`; // All day event
    
    return `${baseUrl}&text=${text}&details=${details}&dates=${dates}`;
  };

  return (
    <a 
      href={generateGoogleCalendarUrl()} 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary-700 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors border border-primary-200"
      aria-label={`Add ${event.title} to Google Calendar`}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      Add to Calendar
    </a>
  );
};

export default CalendarBtn;
