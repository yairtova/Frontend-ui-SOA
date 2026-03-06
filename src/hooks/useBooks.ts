import { useState, useEffect } from "react";

// Movemos la interfaz aquí
export interface Book {
  key: string;
  title: string;
  authors?: { name: string }[];
  cover_id?: number;
  first_publish_year?: number;
}

export const useBooks = (subject: string = 'programming') => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        // aqui llamamos a nuestro backend proxy
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/books?subject=${subject}`);
        
        if (!res.ok) throw new Error("Fallo de red");
        
        const result = await res.json();

        if (result.success) {
          setBooks(result.data);
        } else {
          throw new Error("Error en los datos");
        }
      } catch (err) {
        setError("Lo sentimos, no pudimos cargar el catálogo. Intenta nuevamente más tarde.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [subject]);

  // aqui retornamos lo que la vista quiere saber
  return { books, loading, error };
};