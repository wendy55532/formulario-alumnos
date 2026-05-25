import Formulario from "./components/Formulario";
import "./App.css";
import ListaAlumnos from "./components/ListaAlumnos";
import { useEffect, useState } from "react";

function App() {

  const [alumnos, setAlumnos] = useState([]);
  const [alumnoEditando, setAlumnoEditando] = useState(null);

  // Cargar LocalStorage
  useEffect(() => {
    const datosGuardados = localStorage.getItem("alumnos");

    if (datosGuardados) {
      setAlumnos(JSON.parse(datosGuardados));
    }
  }, []);

  // Guardar alumno nuevo
  const guardarAlumno = (alumno) => {
    const nuevaLista = [...alumnos, alumno];

    setAlumnos(nuevaLista);

    localStorage.setItem(
      "alumnos",
      JSON.stringify(nuevaLista)
    );
  };

  // Eliminar alumno
  const eliminarAlumno = (id) => {
    const nuevaLista = alumnos.filter(
      (alumno) => alumno.id !== id
    );

    setAlumnos(nuevaLista);

    localStorage.setItem(
      "alumnos",
      JSON.stringify(nuevaLista)
    );
  };

  // Editar alumno
  const editarAlumno = (alumno) => {
    setAlumnoEditando(alumno);
  };

  // Actualizar alumno
  const actualizarAlumno = (alumnoActualizado) => {

    const nuevaLista = alumnos.map((a) =>
      a.id === alumnoActualizado.id
        ? alumnoActualizado
        : a
    );

    setAlumnos(nuevaLista);

    localStorage.setItem(
      "alumnos",
      JSON.stringify(nuevaLista)
    );

    setAlumnoEditando(null);
  };

  return (
    <div className="contenedor">

      <h1>Registro Formulario</h1>

      <Formulario
        onGuardar={guardarAlumno}
        alumnoEditando={alumnoEditando}
        onActualizar={actualizarAlumno}
      />

      <ListaAlumnos
        alumnos={alumnos}
        onEliminar={eliminarAlumno}
        onEditar={editarAlumno}
      />

    </div>
  );
}

export default App;