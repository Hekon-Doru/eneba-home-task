import { useState } from 'react';

interface UseSearchResult {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleSearch: (query: string) => void;
}

export function useSearch(initialQuery: string = ''): UseSearchResult {
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return { searchQuery, setSearchQuery, handleSearch };
}
