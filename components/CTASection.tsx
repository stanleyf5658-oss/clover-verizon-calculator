import React from 'react';
import { LINKS } from '../constants';

const CTASection: React.FC = () => {
  return (
    <section className="py-16 bg-white text-center px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <h2 className="font-header text-3xl md:text-4xl font-bold text-brand-black">
          Ready to start saving?
        </h2>
        <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
          Stop overpaying for your business mobile plans. Lock in these exclusive rates with Clover Growth Partners today.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href={LINKS.SCHEDULE_CALL} 
            className="inline-block px-8 py-4 bg-clover-green text-white font-header font-bold rounded-lg shadow-lg hover:bg-[#006b2d] transition-colors text-lg"
          >
            Schedule a Call
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;