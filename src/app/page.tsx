"use client";

import { useState } from "react";
import { useBooks } from "../hooks/useBooks";
import SearchBar from "../components/SearchBar"; 

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("programming");
  const { books, loading, error } = useBooks(searchQuery);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-6 tracking-tight">
          Catálogo de Libros
        </h1>

        <SearchBar onSearch={setSearchQuery} />

        {loading && (
          <div className="flex flex-col justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
            <p className="mt-4 text-xl text-gray-700 font-medium">Buscando libros sobre "{searchQuery}"...</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded shadow-md text-center">
            <p className="font-bold text-lg">Error de conexión</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="text-gray-600 mb-6 font-medium">
              Mostrando resultados para: <span className="font-bold text-blue-600">{searchQuery}</span>
            </p>
            
            {books.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-2xl text-gray-500 font-medium">No se encontraron libros para este tema.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {books.map((book) => (
                  <div key={book.key} className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden border border-gray-100">
                    <div className="h-56 bg-gray-200 flex items-center justify-center overflow-hidden relative">
                      {book.cover_id ? (
                        <img src={`https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`} alt={`Portada de ${book.title}`} className="w-full h-full object-cover"/>
                      ) : (
                        <span className="text-gray-400 font-medium">Sin portada</span>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <h2 className="text-lg font-bold text-gray-800 mb-1 leading-snug">{book.title}</h2>
                      <p className="text-gray-600 font-medium mb-4 flex-grow">{book.authors?.[0]?.name || "Autor desconocido"}</p>
                      {book.first_publish_year && (
                        <div className="mt-auto pt-4 border-t border-gray-100">
                          <span className="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full font-semibold">
                            Publicado en {book.first_publish_year}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}