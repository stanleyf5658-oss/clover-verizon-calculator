import React from 'react';
import Logo from './Logo';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-black py-6 shadow-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-center items-center">
        <Logo variant="stacked" theme="dark" />
      </div>
    </header>
  );
};

export default Header;