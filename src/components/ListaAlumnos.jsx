function ListaAlumnos({ alumnos, onEliminar, onEditar }) {
  return (
    <div className="lista">
      <h2>Alumnos Registrados</h2>

      {alumnos.length === 0 ? (
        <p>No hay alumnos registrados.</p>
      ) : (
        <ul>
          {alumnos.map((alumno) => (
            <li key={alumno.id}>

              <strong>
                {alumno.nombre} {alumno.apellidos}
              </strong>

              <p>{alumno.edad} años</p>

              <p>{alumno.correo}</p>

              <button onClick={() => onEditar(alumno)}>
                Editar
              </button>

              <button
                className="btn-borrar"
                onClick={() => onEliminar(alumno.id)}
              >
                Eliminar
              </button>

            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaAlumnos;