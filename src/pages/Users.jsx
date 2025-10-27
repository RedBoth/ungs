import React from "react";
import Button from "../components/ui/Button";
import "./Users_module.css";

export default function Users(){
    const reclutadores = [
        { id: 1, nombre: "María López", puesto: "RRHH - Colegio Nacional" },
        { id: 2, nombre: "Javier Torres", puesto: "Coordinador de Selección" },
        { id: 3, nombre: "Lucía Fernández", puesto: "Gerente de Talento" },
    ];

    const postulantes = [
        { id: 1, nombre: "Ana García", puesto: "Profesora de Matemáticas" },
        { id: 2, nombre: "Carlos Méndez", puesto: "Director de Orquesta" },
        { id: 3, nombre: "Laura Jiménez", puesto: "Coordinadora Académica" },
        { id: 4, nombre: "Pedro Morales", puesto: "Profesor de Historia" },
    ];

    return (
        <div className="usuarios-container">
        <h2>Panel de Usuarios</h2>

        {/* Sección de Reclutadores */}
        <section className="user-section">
            <h3>Reclutadores ({reclutadores.length})</h3>
            {reclutadores.length > 0 ? (
            <ul className="user-list">
                {reclutadores.map((user) => (
                <li key={user.id} className="user-item">
                    <div className="user-info">
                    <h4>{user.nombre}</h4>
                    <p>{user.puesto}</p>
                    </div>
                    <Button variant="approve">
                        Ver Perfil
                    </Button>
                </li>
                ))}
            </ul>
            ) : (
            <p className="empty">No hay reclutadores registrados.</p>
            )}
        </section>

        {/* Sección de Postulantes */}
        <section className="user-section">
            <h3>Postulantes ({postulantes.length})</h3>
            {postulantes.length > 0 ? (
            <ul className="user-list">
                {postulantes.map((user) => (
                <li key={user.id} className="user-item">
                    <div className="user-info">
                    <h4>{user.nombre}</h4>
                    <p>{user.puesto}</p>
                    </div>
                    <Button variant="approve">
                        Ver Perfil
                    </Button>
                </li>
                ))}
            </ul>
            ) : (
            <p className="empty">No hay postulantes registrados.</p>
            )}
        </section>
        </div>
    );
}