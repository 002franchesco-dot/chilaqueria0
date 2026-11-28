import { useState, useEffect } from "react";
import "./ReservarModal.css";

// Código de país + número, sin + ni espacios (México: 52 + 10 dígitos)
const WHATSAPP_NUMERO = "525534422824";

export default function ReservarModal({ open, onClose }) {
  const [nombre, setNombre] = useState("");
  const [pedido, setPedido] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const texto = `Hola, quiero hacer una reservación.\nNombre: ${nombre.trim()}\nPedido: ${pedido.trim()}`;
    window.open(
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`,
  "_blank"
);
    onClose();
  };

  return (
    <div className="wa-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <form className="wa-box" onSubmit={handleSubmit} role="dialog" aria-modal="true" aria-labelledby="wa-title">
        <button type="button" className="wa-close" onClick={onClose} aria-label="Cerrar">
          &times;
        </button>
        <h3 id="wa-title">Haz tu reserva</h3>
        <p>Te respondemos por WhatsApp.</p>

        <label htmlFor="wa-nombre">Tu nombre</label>
        <input
          id="wa-nombre"
          type="text"
          placeholder="Ej. María López"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <label htmlFor="wa-pedido">¿Qué vas a pedir?</label>
        <textarea
          id="wa-pedido"
          rows={3}
          placeholder="Ej. Mesa para 4, 2 hamburguesas y 2 aguas"
          value={pedido}
          onChange={(e) => setPedido(e.target.value)}
          required
        />

        <button type="submit" className="wa-send">
          Enviar por WhatsApp
        </button>
      </form>
    </div>
  );
}