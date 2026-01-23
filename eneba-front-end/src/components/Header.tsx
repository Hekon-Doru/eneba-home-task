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
      <div className="flex items-center gap-3 text-white order-3 md:order-3">
        <button
          type="button"
          aria-label="Wishlist"
          className="p-1.5 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Cart"
          className="p-1.5 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 16 16" strokeWidth={1.2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 12.7499H5.386C5.1498 12.75 4.9212 12.6664 4.74067 12.5139C4.5602 12.3615 4.43953 12.1502 4.4 11.9173L2.642 1.58395C2.60233 1.35119 2.4816 1.13996 2.30113 0.987686C2.12067 0.835406 1.89213 0.7519 1.656 0.751953H1"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.75 14.75C10.8881 14.75 11 14.6381 11 14.5C11 14.3619 10.8881 14.25 10.75 14.25"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.75 14.75C10.6119 14.75 10.5 14.6381 10.5 14.5C10.5 14.3619 10.6119 14.25 10.75 14.25"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5.75 14.75C5.88807 14.75 6 14.6381 6 14.5C6 14.3619 5.88807 14.25 5.75 14.25"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5.75 14.75C5.61193 14.75 5.5 14.6381 5.5 14.5C5.5 14.3619 5.61193 14.25 5.75 14.25"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.03141 9.75007H12.0787C12.5247 9.75001 12.9578 9.60094 13.3093 9.32647C13.6608 9.05207 13.9105 8.66801 14.0187 8.23541L14.9854 4.36873C15.0038 4.29499 15.0052 4.21802 14.9895 4.14366C14.9737 4.0693 14.9412 3.99952 14.8944 3.93961C14.8476 3.87971 14.7878 3.83126 14.7194 3.79795C14.6511 3.76465 14.5761 3.74736 14.5001 3.7474H3.01075"
            />
          </svg>
        </button>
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
