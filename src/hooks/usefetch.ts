import { useState, useEffect } from "react";

export const useFetch = <T>(url: string) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch(url);
          if(!response.ok) {
            throw new Error("Error al obtener los datos - 404");
          }
          const data = (await response.json()) as T;
          setData(data);
        } catch (error: unknown) {
          if(error instanceof Error) {
            setError(error.message);
          } else {
            setError("Error desconocido");
          }
        } finally {
          setLoading(false);
        }
      }
      fetchData();
    }, [url])
    

    return { data, loading, error };
}