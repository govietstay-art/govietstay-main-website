"use client";
import { useState } from "react";
import styles from "./Market.module.css";
export default function Budget() {
  const [cost, setCost] = useState(""),
    [fx, setFx] = useState(""),
    [count, setCount] = useState("1");
  const total = Number(cost) / Number(fx);
  const valid =
    Number(cost) > 0 &&
    Number(fx) > 0 &&
    total > 0 &&
    Number.isFinite(total) &&
    Number.isInteger(+count) &&
    +count > 0;
  const eur = (n: number) =>
    n.toLocaleString("es", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <section id="budget" className={styles.budget}>
      <h2>Referencia en euros para viajeros desde España</h2>
      <p>
        Los precios exactos están en dongs (VND). Esta calculadora solo
        convierte a euros como cifra indicativa para España: introduce el tipo
        de cambio de tu banco. No muestra otras monedas. El euro no es un
        precio fijo ni se aplica por defecto a otros países.
      </p>
      <div>
        <label>
          Importe en dongs (VND)
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
        <label>
          ¿Cuántos VND por 1 EUR?
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={fx}
            onChange={(e) => setFx(e.target.value)}
          />
        </label>
        <label>
          Número de personas
          <input
            type="number"
            min="1"
            inputMode="numeric"
            value={count}
            onChange={(e) => setCount(e.target.value)}
          />
        </label>
      </div>
      <output aria-live="polite">
        {valid
          ? "Total aproximado " +
            eur(total) +
            " · Media por persona " +
            eur(total / +count)
          : "Indica un importe y un tipo de cambio positivos, y un número entero de personas."}
      </output>
      <p>
        La conversión es orientativa. El banco puede cobrar comisión. La media
        por persona no es una tarifa infantil.
      </p>
    </section>
  );
}
