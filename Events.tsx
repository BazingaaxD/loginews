import React from 'react';
import { Calendar as CalendarIcon, MapPin, ExternalLink } from 'lucide-react';

const events = [
  { id: 1, day: '15', month: 'OCT', title: "Global Supply Chain Summit", location: "Dubai, UAE", type: "Conference", description: "The premier gathering of logistics leaders discussing the future of AI in transport." },
  { id: 2, day: '22', month: 'OCT', title: "Marine Tech Expo 2024", location: "Hamburg, Germany", type: "Exhibition", description: "Showcasing the latest innovations in sustainable shipping and port automation." },
  { id: 3, day: '05', month: 'NOV', title: "Air Cargo Forum", location: "Miami, USA", type: "Seminar", description: "Strategies for optimizing air freight routes in a volatile market." },
  { id: 4, day: '12', month: 'NOV', title: "Intermodal Europe", location: "Rotterdam, NL", type: "Trade Fair", description: "Connecting the container shipping and intermodal transport industry." },
];

const Events = () => {
  return (
    <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-display font-bold text-brand-900 mb-4">Logistics Events Calendar</h1>
            <p className="text-slate-600 max-w-2xl mx-auto">
                Your business diary. Keep track of upcoming seminars, fairs, and exhibitions to network and stay ahead of the curve.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {events.map((event) => (
                <div key={event.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex gap-6 hover:shadow-md transition-all group">
                    <div className="flex flex-col items-center justify-center bg-brand-50 w-24 h-24 rounded-lg text-brand-900 shrink-0 group-hover:bg-brand-900 group-hover:text-white transition-colors">
                        <span className="text-2xl font-bold">{event.day}</span>
                        <span className="text-sm font-bold uppercase tracking-wider">{event.month}</span>
                    </div>
                    
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold text-brand-500 uppercase tracking-wide bg-blue-50 px-2 py-1 rounded">{event.type}</span>
                            <ExternalLink size={16} className="text-slate-300 hover:text-brand-600 cursor-pointer" />
                        </div>
                        <h3 className="text-xl font-bold text-brand-900 mb-2">{event.title}</h3>
                        <p className="text-sm text-slate-500 mb-3 line-clamp-2">{event.description}</p>
                        <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                            <MapPin size={16} className="text-brand-accent" />
                            {event.location}
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-brand-900 to-brand-800 rounded-2xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Organizing an Event?</h2>
            <p className="mb-6 text-brand-100">List your seminar or exhibition on LogiNews Global and reach thousands of industry professionals.</p>
            <button className="bg-white text-brand-900 px-8 py-3 rounded font-bold hover:bg-slate-100 transition-colors">Submit Event Details</button>
        </div>
    </div>
  );
};

export default Events;