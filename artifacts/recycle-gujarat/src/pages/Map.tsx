import React, { useState } from 'react';
import { FadeIn } from '@/components/FadeIn';
import { MapPin, Search, Filter } from 'lucide-react';

export default function GujaratMap() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'E-Waste', 'Plastic', 'Paper', 'Hazardous', 'GIDC Estates'];

  return (
    <div className="bg-background min-h-screen pt-24 pb-0 flex flex-col h-screen">
      <div className="container mx-auto px-4 md:px-8 mt-6 mb-6 shrink-0">
        <FadeIn>
          <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold font-heading text-foreground mb-2">Recycling Infrastructure Map</h1>
              <p className="text-muted-foreground">Locate GIDC estates and certified recycling centers across Gujarat.</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {filters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeFilter === filter 
                      ? 'bg-accent text-white shadow-md' 
                      : 'bg-white border border-border text-foreground/70 hover:border-accent hover:text-accent'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Map and Form Split */}
      <div className="flex-1 w-full flex flex-col lg:flex-row overflow-hidden border-t border-border">
        
        {/* Left Panel: Info & Form */}
        <div className="w-full lg:w-[400px] xl:w-[500px] bg-white border-r border-border overflow-y-auto shrink-0 p-6 lg:p-8">
          <FadeIn delay={0.2}>
            <div className="relative mb-8">
              <Search className="absolute left-3 top-3 text-muted-foreground w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search city or center..." 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
              />
            </div>

            <div className="space-y-4 mb-10">
              <h3 className="font-bold text-foreground uppercase tracking-wide text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" /> Featured Locations
              </h3>
              
              <div className="p-4 border border-border rounded-xl hover:border-accent cursor-pointer transition-colors bg-gray-50">
                <h4 className="font-bold text-foreground mb-1">Ahmedabad Solid Waste Mgmt</h4>
                <p className="text-sm text-muted-foreground mb-2">Pirana Landfill Site</p>
                <div className="flex gap-2">
                  <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded">C&D Debris</span>
                  <span className="text-[10px] bg-green-500/10 text-green-700 px-2 py-1 rounded">Organic</span>
                </div>
              </div>

              <div className="p-4 border border-border rounded-xl hover:border-accent cursor-pointer transition-colors bg-gray-50">
                <h4 className="font-bold text-foreground mb-1">GIDC Sachin, Surat</h4>
                <p className="text-sm text-muted-foreground mb-2">Industrial Estate Road</p>
                <div className="flex gap-2">
                  <span className="text-[10px] bg-blue-500/10 text-blue-700 px-2 py-1 rounded">Plastic</span>
                  <span className="text-[10px] bg-yellow-500/10 text-yellow-700 px-2 py-1 rounded">E-Waste</span>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
              <h3 className="font-bold text-primary font-heading text-lg mb-2">Suggest a Center</h3>
              <p className="text-sm text-primary/80 mb-6">Know a recycling center that isn't on the map? Add it to our directory.</p>
              
              <form className="space-y-4">
                <input type="text" placeholder="Center Name" className="w-full px-4 py-2 rounded-lg border border-border text-sm" />
                <select className="w-full px-4 py-2 rounded-lg border border-border text-sm text-foreground/80 bg-white">
                  <option value="">Select City...</option>
                  <option value="ahmedabad">Ahmedabad</option>
                  <option value="surat">Surat</option>
                  <option value="vadodara">Vadodara</option>
                  <option value="rajkot">Rajkot</option>
                  <option value="gandhinagar">Gandhinagar</option>
                  <option value="other">Other</option>
                </select>
                <input type="text" placeholder="Waste Type (e.g., Plastic)" className="w-full px-4 py-2 rounded-lg border border-border text-sm" />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded-lg border border-border text-sm" />
                <button type="button" className="w-full bg-accent text-white py-2.5 rounded-lg font-bold hover:bg-primary transition-colors">
                  Submit Center
                </button>
              </form>
            </div>
          </FadeIn>
        </div>

        {/* Right Panel: Map iframe */}
        <div className="flex-1 bg-gray-200 min-h-[500px] lg:min-h-0 relative">
          {/* Using a static embed for Gujarat focused map */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1832888.2305261638!2d72.5!3d22.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1234567890" 
            width="100%" 
            height="100%" 
            style={{ border: 0, position: 'absolute', inset: 0 }} 
            allowFullScreen={false} 
            loading="lazy"
            title="Gujarat Recycling Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
