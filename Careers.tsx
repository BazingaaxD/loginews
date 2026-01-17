import React from 'react';
import { MapPin, Building, Clock, DollarSign } from 'lucide-react';

const jobs = [
    { id: 1, title: "Supply Chain Manager", company: "Global Logistics Ltd", location: "Singapore", type: "Full-time", salary: "$80k - $120k", posted: "2h ago" },
    { id: 2, title: "Freight Broker", company: "FastTrack Cargo", location: "New York, USA", type: "Contract", salary: "Commission Based", posted: "5h ago" },
    { id: 3, title: "Warehouse Operations Lead", company: "Amazon Logistics", location: "Berlin, Germany", type: "Full-time", salary: "€55k - €70k", posted: "1d ago" },
    { id: 4, title: "Marine Traffic Controller", company: "Maersk", location: "Rotterdam, NL", type: "Full-time", salary: "Competitive", posted: "2d ago" },
];

const Careers = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
        <div className="bg-brand-800 py-16 text-center text-white">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-display font-bold mb-4">Find Your Next Role</h1>
                <p className="text-slate-300 max-w-2xl mx-auto mb-8">
                    Connect with top-tier logistics companies seeking competent candidates. From entry-level to executive management.
                </p>
                <div className="max-w-3xl mx-auto bg-white rounded-lg p-2 flex flex-col md:flex-row gap-2 shadow-lg">
                    <input type="text" placeholder="Job title or keyword" className="flex-1 p-3 text-slate-800 focus:outline-none rounded" />
                    <div className="w-px bg-slate-200 hidden md:block"></div>
                    <input type="text" placeholder="Location" className="flex-1 p-3 text-slate-800 focus:outline-none rounded" />
                    <button className="bg-brand-accent text-white px-8 py-3 rounded font-bold hover:bg-orange-600 transition-colors">Search Jobs</button>
                </div>
            </div>
        </div>

        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters Sidebar */}
                <div className="lg:w-1/4">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 sticky top-24">
                        <h3 className="font-bold text-lg mb-4">Filters</h3>
                        
                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Job Type</h4>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="checkbox" className="rounded text-brand-600" checked /> Full-time
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="checkbox" className="rounded text-brand-600" /> Contract
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="checkbox" className="rounded text-brand-600" /> Remote
                                </label>
                            </div>
                        </div>

                         <div className="mb-6">
                            <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Experience Level</h4>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="checkbox" className="rounded text-brand-600" /> Entry Level
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="checkbox" className="rounded text-brand-600" checked /> Senior
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="checkbox" className="rounded text-brand-600" /> Executive
                                </label>
                            </div>
                        </div>

                        <div className="p-4 bg-brand-50 rounded text-center">
                            <p className="text-brand-800 font-bold text-sm mb-2">Hiring?</p>
                            <p className="text-xs text-brand-600 mb-3">Post your job ad for free and reach thousands of logistics pros.</p>
                            <button className="text-xs bg-brand-600 text-white px-4 py-2 rounded font-bold w-full">Post a Job</button>
                        </div>
                    </div>
                </div>

                {/* Job List */}
                <div className="lg:w-3/4 space-y-4">
                    {jobs.map((job) => (
                        <div key={job.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-start md:items-center">
                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 font-bold text-xl">
                                    {job.company.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-brand-900">{job.title}</h3>
                                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                                        <Building size={14} /> <span>{job.company}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                                        <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"><MapPin size={12}/> {job.location}</span>
                                        <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"><Clock size={12}/> {job.type}</span>
                                        <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded border border-slate-100"><DollarSign size={12}/> {job.salary}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0 flex flex-col items-end gap-2">
                                <button className="bg-brand-600 text-white px-6 py-2 rounded font-bold text-sm hover:bg-brand-700">Apply Now</button>
                                <span className="text-xs text-slate-400">{job.posted}</span>
                            </div>
                        </div>
                    ))}
                    
                    <button className="w-full py-4 text-center text-brand-600 font-bold text-sm border border-slate-300 rounded hover:bg-slate-50">
                        Load More Opportunities
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Careers;