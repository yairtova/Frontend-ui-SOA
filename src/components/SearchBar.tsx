import { useState } from "react";

// definimos qué propiedades recibe nuestro componente
interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      // limpiamos el texto
      const formattedQuery = inputValue.trim().toLowerCase().replace(/\s+/g, '_');
      // le enviamos el texto limpio al componente padre (page.tsx)
      onSearch(formattedQuery);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto mb-10 flex shadow-sm">
      <input
        type="text"
        placeholder="Buscar por tema (ej. javascript, fantasy, science...)"
        className="flex-grow px-5 py-3 rounded-l-lg border border-gray-300 bg-white text-gray-900 text-lg placeholder-gray-500 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-r-lg transition-colors duration-300"
      >
        Buscar
      </button>
    </form>
  );
}