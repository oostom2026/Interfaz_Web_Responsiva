const modal = document.getElementById('interactive-modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const mapIframe = document.getElementById('modal-map-iframe');

// Abrir Modal y cargar coordenadas en el iframe
function openModal(title, description, lat, lng) {
    modalTitle.innerText = title;
    modalText.innerText = description;
    
    const mapUrl = `https://maps.google.com/maps?q=${lat},${lng}&t=h&z=14&output=embed`;
    mapIframe.src = mapUrl;
    
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// Cerrar Modal y limpiar el iframe
function closeModal() {
    modal.classList.remove('active');
    
    setTimeout(() => {
        modal.style.display = 'none';
        mapIframe.src = ''; 
    }, 400); 
}

// Cerrar al hacer clic en el fondo oscuro
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeModal();
    }
});