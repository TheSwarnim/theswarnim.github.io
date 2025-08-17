import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';

export default function About({ data }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-1 flex md:block justify-center">
          <div className="w-full max-w-[18rem] sm:max-w-[20rem] md:max-w-[16rem] lg:max-w-[20rem] xl:max-w-[22rem] rounded-2xl overflow-hidden shadow-2xl mx-auto md:mx-0 bg-gray-50">
            {imgOk && data.avatar ? (
              <img src={data.avatar} alt={data.name || 'avatar'} onError={() => setImgOk(false)} className="block w-full h-auto object-cover" />
            ) : (
              <img src="https://avatars.githubusercontent.com/u/583231?v=4" alt={data.name || 'avatar'} className="block w-full h-auto object-cover opacity-90" />
            )}
          </div>
        </div>
        <div className="md:col-span-2 min-w-0">
          <h2 className="text-3xl font-semibold">{data.name}</h2>
          <p className="mt-2 text-gray-600">{data.headline}</p>
          <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
            {data.socials?.email && (
              <a href={`mailto:${data.socials.email}`} className="inline-flex items-center gap-2 hover:text-black"><Mail size={16}/> {data.socials.email}</a>
            )}
            {data.location && (
              <span className="inline-flex items-center gap-2"><MapPin size={16}/> {data.location}</span>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            {(data.skills?.languages || []).slice(0,6).map((t,i)=> <span key={i} className="px-3 py-1 rounded-full bg-gray-100">{t}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
