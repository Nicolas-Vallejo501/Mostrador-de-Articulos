// Productos destacados - Ver más/menos
    const toggleBtn = document.getElementById("toggle-btn");
    const extraProductos = document.querySelectorAll(".producto.extra");
    let expanded = false;

    toggleBtn.addEventListener("click", () => {
        expanded = !expanded;
        
        extraProductos.forEach(p => {
            p.style.display = expanded ? "flex" : "none";
        });
        
        toggleBtn.textContent = expanded ? "Ver menos" : "Ver más";
    });
