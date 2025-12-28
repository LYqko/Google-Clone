function buscar() {
  const query = document.getElementById("searchInput").value;

  if (query.trim() !== "") {
    alert("Buscando: " + query);
    // Opcional:
    // window.location.href = `https://www.google.com/search?q=${query}`;
  }
}
