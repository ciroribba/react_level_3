import { useState } from "react";
import Modal from "./components/Modal";
import { useFetch } from "./hooks/usefetch";

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

//useEffect(() => {
//   fetch("https://jsonplaceholder.typicode.com/todos/1")
//     .then((response) => {
//       if (!response.ok) {
//         throw new Error("Error al obtener los datos - 404");
//       }
//       return response.json();
//     })
//     .then((json) => {
//       console.log(json);
//       setData(json);
//     })
//     .catch((e: unknown) => {
//       if (e instanceof Error) {
//         console.log(e.message);
//         setError(e.message);
//         return;
//       } else {
//         console.log("Error desconocido");
//         setError("Error desconocido");
//       }
//     })
//     .finally(() => setLoading(false));
// }, []);

const App = () => {
  const [show, setShow] = useState(false);
  const { data, loading, error } = useFetch<Todo>("https://jsonplaceholder.typicode.com/todos/1");


  if (loading) return <div>Cargando...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="container mx-auto">
      <h1>useEffect</h1>
      <button className="btn btn-primary" onClick={() => setShow(!show)}>
        {show ? "Ocultar" : "Mostrar"}
      </button>
      {show && <Modal />}
      <h4>{data?.title}</h4>
      <p>{data?.completed ? "Completado" : "Pendiente"}</p>
      <p>{data?.id}</p>
    <h6>Extra</h6>
    <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default App;
