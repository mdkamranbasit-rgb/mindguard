import React from 'react';
import { Play, AlignLeft } from 'lucide-react';
import { MOCK_VIDEOS, MOCK_BLOGS } from '../constants';

const MotivationHub: React.FC = () => {
  return (
    <div className="p-6 pb-24 overflow-y-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-2">Motivation Hub</h1>
      <p className="text-slate-500 mb-6">Curated content to lift your spirits.</p>

      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-slate-700 text-lg">Watch & Relax</h2>
            <span className="text-indigo-600 text-sm font-semibold">See All</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {MOCK_VIDEOS.map((video) => (
            <div key={video.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 relative group">
              <div className="relative h-48 bg-slate-200">
                 <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <div className="bg-white/30 backdrop-blur-md p-3 rounded-full">
                         <Play fill="white" className="text-white" />
                     </div>
                 </div>
                 <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">05:00</span>
              </div>
              <div className="p-4">
                <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">{video.category}</span>
                <h3 className="font-bold text-slate-800 mt-1">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-bold text-slate-700 text-lg mb-4">Real Stories & Blogs</h2>
        <div className="space-y-4">
          {MOCK_BLOGS.map((blog) => (
            <div key={blog.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-center">
              <img src={blog.image} alt={blog.title} className="w-20 h-20 rounded-xl object-cover bg-slate-200" />
              <div>
                <h3 className="font-bold text-slate-800">{blog.title}</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-2">{blog.preview}</p>
                <div className="flex items-center gap-1 mt-2 text-indigo-600 text-xs font-medium">
                    <AlignLeft size={12} />
                    <span>Read Article</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MotivationHub;
