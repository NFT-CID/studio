import { SearchBar } from './search-bar';

interface DashboardHeaderProps {
  onSearch: (location: string) => void;
}

export function DashboardHeader({ onSearch }: DashboardHeaderProps) {
  return (
    <header className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
      <h1 className="text-3xl font-bold font-headline text-primary-foreground bg-primary px-4 py-2 rounded-lg shadow-md">
        Wetterblick
      </h1>
      <SearchBar onSearch={onSearch} />
    </header>
  );
}
