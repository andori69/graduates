import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  GraduationCap,
  Calendar,
  Users,
  ChevronDown,
} from 'lucide-react';
import { graduatesData, totalGraduates, Graduate } from '@/data/graduates';
import { Input } from '@/components/ui/input';
const getFirstLetter = (name: string) => {
  const trimmed = name.trim();
  if (trimmed.length === 0) return '';
  return trimmed.charAt(0).toUpperCase();
};

const GraduatesList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [openYears, setOpenYears] = useState<number[]>([]);

  const filteredData = graduatesData
    .map((yearData) => ({
      ...yearData,
      graduates: yearData.graduates.filter((graduate: Graduate) =>
        graduate.name.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((yearData) => {
      if (selectedYear !== null && yearData.year !== selectedYear) return false;
      if (searchTerm && yearData.graduates.length === 0) return false;
      return true;
    });

  const years = graduatesData.map((d) => d.year);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="gradient-hero py-20 pt-24">
        <div className="container mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            List of Graduates
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">
            Complete database of BSEd Biology graduates from MSU-IIT College of Education (2018-2024)
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-12">
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/5 blur-2xl animate-float" />
          <div className="absolute top-40 right-20 w-40 h-40 rounded-full bg-gold/5 blur-3xl animate-float-delayed" />
          <div className="absolute bottom-20 left-1/4 w-36 h-36 rounded-full bg-cell/5 blur-2xl animate-pulse-soft" />
          <div className="absolute top-1/2 right-1/4 w-28 h-28 rounded-full bg-emerald-light/5 blur-2xl animate-float" />
          <div className="absolute bottom-40 right-10 w-44 h-44 rounded-full bg-primary/3 blur-3xl animate-float-delayed" />
        </div>

        {/* Filters */}
        <div className="relative flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search graduates by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={selectedYear || ''}
            onChange={(e) => setSelectedYear(e.target.value ? Number(e.target.value) : null)}
            className="px-4 py-2 rounded-lg border border-border bg-card text-foreground"
          >
            <option value="">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Graduates List - arranged in columns by year, with square tiles */}
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredData.map((yearData) => {
            const isOpen = openYears.includes(yearData.year);
            return (
              <div
                key={yearData.year}
                className={`relative border border-border rounded-xl bg-card p-6 flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 group ${
                  isOpen ? 'z-30' : 'z-10'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenYears((prev) =>
                      prev.includes(yearData.year)
                        ? []
                        : [yearData.year]
                    )
                  }
                  className="flex items-center gap-4 text-left w-full hover:bg-secondary/40 rounded-lg px-2 py-1 transition-colors z-10 relative"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                    <Calendar className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-display text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                      Batch {yearData.year}
                    </h3>
                    <p className="text-muted-foreground text-sm flex items-center gap-2 transition-colors duration-300 group-hover:text-foreground/80">
                      <Users className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                      {yearData.graduates.length} graduates
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:scale-110 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 z-40 bg-card border border-border rounded-xl shadow-lg p-4 max-h-96 overflow-y-auto animate-in fade-in-0 zoom-in-95 duration-200">
                  <div className="space-y-2">
                    {yearData.graduates.map((graduate, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-2 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all duration-200 hover:scale-[1.02] hover:shadow-md cursor-pointer"
                      >
                        <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-xs sm:text-sm transition-all duration-200 hover:bg-primary/30 hover:scale-110">
                          {getFirstLetter(graduate.name)}
                        </div>
                        <span className="text-foreground text-sm sm:text-base transition-colors duration-200 hover:text-primary">
                          {graduate.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              </div>
            );
          })}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No graduates found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GraduatesList;
