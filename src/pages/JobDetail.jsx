import { useParams, useNavigate } from "react-router-dom";
import  Button  from "../components/ui/Button";
import "./JobDetail_module.css";

export default function JobDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

  // 🔹 Datos simulados, podés reemplazarlo por fetch a API o props
    const cargo = {
        id,
        titulo: "Profesor de Matemáticas",
        fecha: "15 de diciembre de 2024",
        descripcion:
        "Impartir clases de matemáticas a estudiantes de secundaria, preparar materiales de clase y evaluar el progreso de los estudiantes.",
        requisitos:
        "Licenciatura en Matemáticas, experiencia docente de 3 años.",
        estado: "Abierto",
        postulantes: [
        { nombre: "Sofía Rodríguez", cv: "#" },
        { nombre: "Carlos Pérez", cv: "#" },
        { nombre: "Ana García", cv: "#" },
        ],
    };

    return (
        <div className="detalle-cargo">
            <h1 className="titulo">Detalles del Cargo</h1>
            <p className="subtitulo">
                Administra los detalles del cargo y los postulantes.
            </p>

            <section className="info-section">
                <h2>Información del Cargo</h2>
                <hr />

                <div className="info-grid">
                    <div>
                        <p className="label">Título del Cargo</p>
                        <p>{cargo.titulo}</p>
                    </div>
                    <div>
                        <p className="label">Fecha Límite de Aplicación</p>
                        <p>{cargo.fecha}</p>
                    </div>
                </div>

                <div className="info-block">
                    <p className="label">Descripción</p>
                    <p>{cargo.descripcion}</p>
                </div>

                <div className="info-block">
                    <p className="label">Requisitos</p>
                    <p>{cargo.requisitos}</p>
                </div>

                <div className="info-block">
                    <p className="label">Estado del Cargo</p>
                    <span className="estado">{cargo.estado}</span>
                </div>

                <div className="acciones">
                    <Button variant="reject">Rechazar Cargo</Button>
                    <Button variant="approve">Aprobar Cargo</Button>
                </div>
            </section>

            <section className="postulantes-section">
                <div className="titulo-tabla">
                    <h2>Postulantes ({cargo.postulantes.length})</h2>
                    <Button
                    variant="gestionar"
                    onClick={() => navigate("/postulantes")}
                    >
                    👥 Gestionar Postulantes
                    </Button>    
                </div>
                <hr />
                <table className="tabla-postulantes">
                    <thead>
                        <tr>
                        <th>Nombre</th>
                        <th>Currículum</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cargo.postulantes.map((p, i) => (
                        <tr key={i}>
                            <td>{p.nombre}</td>
                            <td>
                                <a href={p.cv} className="link">
                                    Ver Currículum
                                </a>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
}