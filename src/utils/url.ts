// Prefixa o caminho com o base do site (ex.: /portal-ovinos)
export const url = (caminho = '/') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + caminho;
