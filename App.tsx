import React from 'react';
import Header from './components/Header';
import Calculator from './components/Calculator';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero / Intro Section */}
        <section className="bg-brand-black text-white pt-12 pb-24 px-4 sm:px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-clover-green opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-header font-bold text-white mb-6 leading-tight">
              See How Much Your Business <br/>
              <span className="text-secondary-green">Could Save on Mobile Costs</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-body">
              Use our calculator to discover your potential savings with the exclusive Clover Growth Partners Verizon Business Plan.
            </p>
          </div>
        </section>

        {/* Calculator Section - Overlapping the Hero */}
        <section className="-mt-16 px-4 sm:px-6 pb-16 relative z-20">
          <Calculator />
        </section>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default App;