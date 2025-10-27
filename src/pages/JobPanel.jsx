import { Link } from "react-router-dom";
import "./JobPanel_module.css";
import Button from "../components/ui/Button";

const cargos = [
    {
        id: 1,
        titulo: "Profesor de Matemáticas",
        area: "Ciencias Exactas",
        fecha: "2024-07-26",
    },
    {
        id: 2,
        titulo: "Profesor de Historia",
        area: "Ciencias Sociales",
        fecha: "2024-07-25",
    },
    {
        id: 3,
        titulo: "Profesor de Literatura",
        area: "Humanidades",
        fecha: "2024-07-24",
    },
    {
        id: 4,
        titulo: "Profesor de Física",
        area: "Ciencias Exactas",
        fecha: "2024-07-23",
    },
    {
        id: 5,
        titulo: "Profesor de Química",
        area: "Ciencias Exactas",
        fecha: "2024-07-22",
    },
];

export default function CargosPendientes() {
    return (
        <main className="cargos-container">
            <h2 className="cargos-title">Cargos Pendientes de Aprobación</h2>

            <div className="cargos-grid">
                {cargos.map((cargo) => (
                <div className="cargo-card" key={cargo.id}>
                    <h3 className="cargo-title">{cargo.titulo}</h3>
                    <p className="cargo-area">{cargo.area}</p>
                    <p className="cargo-fecha">Creado: {cargo.fecha}</p>

                    <span className="cargo-estado">Pendiente</span>

                    <div className="cargo-actions">
                        <Button variant="approve">
                            Aprobar
                        </Button>
                        <Button variant="reject">
                            Rechazar
                        </Button>
                    </div>
                    <Link to={`/jobs/${cargo.id}`}>
                        <Button variant="btn-detalles">
                            Ver Detalles
                        </Button>
                    </Link>
                </div>
                ))}
            </div>
        </main>
    );
};