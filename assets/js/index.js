function renderizarPropiedades(propiedades, contenedorId, limite = propiedades.length) {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    let html = '';
    // Usamos el límite para mostrar 3 en index o todas en las otras páginas [cite: 186]
    for (let i = 0; i < limite; i++) {
        const p = propiedades[i];
        
        // Lógica condicional para iconos y mensajes [cite: 151, 184]
        const smokeIcon = p.smoke ? 'fas fa-smoking text-success' : 'fas fa-smoking-ban text-danger';
        const smokeText = p.smoke ? 'Permitido fumar' : 'No se permite fumar';
        
        const petsIcon = p.pets ? 'fas fa-paw text-success' : 'fas fa-ban text-danger';
        const petsText = p.pets ? 'Mascotas permitidas' : 'No se permiten mascotas';

        html += `
        <div class="card">
            <img src="${p.src}" alt="${p.nombre}">
            <div class="card-body">
                <h3>${p.nombre}</h3>
                <p class="desc">${p.descripcion}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${p.ubicacion}</p>
                <p><i class="fas fa-bed"></i> ${p.habitaciones} Hab | <i class="fas fa-dollar-sign"></i> ${p.costo}</p>
                <p class="${p.smoke ? 'text-success' : 'text-danger'}">
                    <i class="${smokeIcon}"></i> ${smokeText}
                </p>
                <p class="${p.pets ? 'text-success' : 'text-danger'}">
                    <i class="${petsIcon}"></i> ${petsText}
                </p>
            </div>
        </div>`;
    }
    contenedor.innerHTML = html;
}

// Ejecutar según la página actual
document.addEventListener('DOMContentLoaded', () => {
    // Si estamos en index, limitamos a 3 [cite: 92, 186]
    renderizarPropiedades(propiedades_venta, 'venta-container', 3);
    renderizarPropiedades(propiedades_alquiler, 'alquiler-container', 3);
    
    // En las páginas específicas, mostramos todas
    renderizarPropiedades(propiedades_venta, 'venta-full-container');
    renderizarPropiedades(propiedades_alquiler, 'alquiler-full-container');
});