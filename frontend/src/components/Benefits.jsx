import React from 'react';
import { Truck, ShieldCheck, CreditCard, Headphones } from 'lucide-react';
import { BENEFITS } from '../mock';

const ICONS = { Truck, ShieldCheck, CreditCard, Headphones };

const Benefits = () => {
  return (
    <section className="bg-[#f8f5ef] border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {BENEFITS.map((b) => {
          const Icon = ICONS[b.icon];
          return (
            <div key={b.title} className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#0e2a47] text-[#f6c34a] grid place-items-center shrink-0">
                <Icon size={20} />
              </div>
              <div>
                <div className="font-bold text-sm text-[#0e2a47]">{b.title}</div>
                <div className="text-xs text-gray-500">{b.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Benefits;
