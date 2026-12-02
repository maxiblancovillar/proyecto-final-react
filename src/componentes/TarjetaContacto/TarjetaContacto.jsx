import "./TarjetaContacto.css";

export function TarjetaContacto({ nombre, email, puesto, foto }) {
  return (
    <div className="card tarjeta-contacto shadow-sm">
      <img src={foto} alt={`Foto de ${nombre}`} className="tarjeta-foto" />
      <div className="card-body">
        <h5 className="card-title">{nombre}</h5>
        <p className="card-subtitle text-muted mb-2">{puesto}</p>
        <a href={`mailto:${email}`} className="card-link">
          {email}
        </a>
      </div>
    </div>
  );
}
