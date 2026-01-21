type HeaderProps = {
  onSearch: (query: string) => void;
};

export function Header({ onSearch }: HeaderProps) {
  return (
    <header className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="text-white font-semibold text-3xl tracking-tight">
          eneba
        </div>
      </div>

      <div className="flex-1 flex justify-center">
        <SearchInput onSearch={onSearch} />
      </div>

      <div className="flex items-center gap-6">
        <span className="text-sm text-white/80">EN / EUR</span>
        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20" />
      </div>
    </header>
  );
}

function SearchInput({ onSearch }: { onSearch: (query: string) => void }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-[560px]">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70"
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
        placeholder="Search products..."
        className="w-full h-14 rounded-md border border-white/25 bg-transparent text-white placeholder-white/70 pl-12 pr-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
      />
    </form>
  );
}
