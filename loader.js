const LIGA_API_URL = "https://liga-imperium-api.juanchicharro2007.workers.dev";

window.LIGA_READY = fetch(`${LIGA_API_URL}/liga`, { cache: "no-store" })
  .then(response => {
    if (!response.ok) {
      throw new Error(`Error al cargar la liga: HTTP ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    if (!data || !data.seasons) {
      throw new Error("La API devolvió una estructura inválida");
    }
    window.LIGA_DATA = data;
    return data;
  });
