import { useState, useEffect } from "react";

function Formulario({
  onGuardar,
  alumnoEditando,
  onActualizar
}) {

  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [edad, setEdad] = useState("");
  const [correo, setCorreo] = useState("");

  // Cargar datos cuando editas
  useEffect(() => {

    if (alumnoEditando) {
      setNombre(alumnoEditando.nombre);
      setApellidos(alumnoEditando.apellidos);
      setEdad(alumnoEditando.edad);
      setCorreo(alumnoEditando.correo);
    }

  }, [alumnoEditando]);

  // Submit del formulario
  const manejarSubmit = (e) => {

    e.preventDefault();

    // Validación
    if (
      nombre.trim() === "" ||
      apellidos.trim() === "" ||
      edad.trim() === "" ||
      correo.trim() === ""
    ) {
      alert("Todos los campos son obligatorios");
      return;
    }

    // Objeto alumno
    const nuevoAlumno = {
      id: alumnoEditando
        ? alumnoEditando.id
        : Date.now(),

      nombre,
      apellidos,
      edad,
      correo
    };

    // Editar o guardar
    if (alumnoEditando) {

      onActualizar(nuevoAlumno);

    } else {

      onGuardar(nuevoAlumno);

    }

    // Limpiar formulario
    setNombre("");
    setApellidos("");
    setEdad("");
    setCorreo("");

  };

  return (
    <form
      className="formulario"
      onSubmit={manejarSubmit}
    >

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) =>
          setNombre(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Apellidos"
        value={apellidos}
        onChange={(e) =>
          setApellidos(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Edad"
        value={edad}
        onChange={(e) =>
          setEdad(e.target.value)
        }
      />

      <input
        type="email"
        placeholder="Correo"
        value={correo}
        onChange={(e) =>
          setCorreo(e.target.value)
        }
      />

      <button type="submit">

        {alumnoEditando
          ? "Actualizar"
          : "Guardar"}

      </button>

    </form>
  );
}

export default Formulario;