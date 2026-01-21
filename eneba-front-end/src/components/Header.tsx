import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import enebaLogo from '../assets/enebalogo.svg';
import lithuaniaFlag from '../assets/flag-lithuania.svg';

type HeaderProps = {
  onSearch: (query: string) => void;
};

export function Header({ onSearch }: HeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-4">
      {/* Eneba Logo */}
      <div className="flex items-center gap-2.5 text-white">
        <img 
          src={enebaLogo} 
          alt="Eneba" 
          className="h-14 w-auto shrink-0"
        />
      </div>

      {/* Search Bar and Language */}
      <div className="order-2 w-full md:order-none md:flex md:items-center md:gap-3 md:px-0">
        <SearchInput onSearch={onSearch} />
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-sm hover:bg-white/10 transition-colors whitespace-nowrap">
          <img 
            src={lithuaniaFlag} 
            alt="Lithuania flag" 
            className="h-5 w-auto shrink-0"
          />
          <span className="text-sm text-white/90 whitespace-nowrap font-medium">English EU | EUR</span>
        </button>
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center gap-4 text-white order-3 md:order-3">
        <IconButton ariaLabel="Wishlist">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </IconButton>
        <IconButton ariaLabel="Cart">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.293 5.586a2 2 0 001.977 2.414h9.632a2 2 0 001.977-2.414L18 13M16 18a1 1 0 11-2 0 1 1 0 012 0zm-6 0a1 1 0 11-2 0 1 1 0 012 0z"
          />
        </IconButton>
        <button 
          className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-orange-300 flex items-center justify-center text-white font-semibold text-sm hover:opacity-90 transition-opacity"
          aria-label="User profile"
        >
          U
        </button>
      </div>
    </header>
  );
}

function SearchInput({ onSearch }: { onSearch: (query: string) => void }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = value.trim();
    setValue(trimmed);
    onSearch(trimmed);
  };

  const handleClear = () => {
    setValue('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full md:max-w-sm lg:max-w-md">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        type="text"
        name="search"
        aria-label="Search products"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="split fiction"
        className="w-full h-12 border-2 border-white/50 bg-transparent text-white placeholder-white/50 pl-12 pr-12 text-sm focus-visible:outline-none focus-visible:border-white/70 transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white focus-visible:outline-none p-1 rounded-md hover:bg-white/10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </form>
  );
}

function IconButton({ ariaLabel, children }: { ariaLabel: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className="p-2 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        {children}
      </svg>
    </button>
  );
}
