import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <Logo variant="inline" theme="dark" />
          <div className="text-gray-400 font-body text-sm">
            © {new Date().getFullYear()} Clover Growth Partners. All rights reserved.
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <p className="font-body text-brand-gray text-xs leading-relaxed max-w-4xl mx-auto text-center">
            Saving estimates might vary depending on the ownership or device credits, for a more accurate calculation please communicate with us.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;