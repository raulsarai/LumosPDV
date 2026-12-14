export const brl = (valor: number, casas = 2) =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });

export const pct = (valor: number, casas = 1) =>
  valor.toFixed(casas).replace(".", ",") + "%";

export const numero = (valor: number, casas = 0) =>
  valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
