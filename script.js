document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DEFINICIÓN DE ELEMENTOS CLAVE ---
    const notes = document.querySelectorAll('.note');
    const messageDisplay = document.getElementById('message-display');
    const messageText = document.getElementById('message-text');
    const closeMessageButton = document.getElementById('close-message');
    const backgroundMusic = document.getElementById('background-music');
    const startButton = document.getElementById('start-universe-btn');
    
    // Elementos del Carrusel y Control
    const photoGalleryContainer = document.getElementById('photoGalleryContainer');
    const galleryTrack = document.getElementById('galleryTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const finalRevealBtn = document.getElementById('final-reveal-btn'); // Botón central final
    
    // Variables de Control y Carrusel
    let currentIndex = 0;
    const photos = galleryTrack ? galleryTrack.querySelectorAll('.gallery-photo') : [];
    const SLIDE_INTERVAL = 4000; // 4 segundos para auto-play
    let slideTimer;
    let openedNotesCount = 0;
    const totalNotesCount = notes.length; 

    // --- 2. LÓGICA DEL CARRUSEL (Auto-play y Navegación) ---
    if (galleryTrack && prevBtn && nextBtn && photos.length > 0) {
        
        function updateGallery() {
            // Calcula el desplazamiento basado en el índice y el ancho del 100% de la foto
            const offset = -currentIndex * 100;
            galleryTrack.style.transform = `translateX(${offset}%)`;
        }
        
        function nextSlide() {
            currentIndex = (currentIndex + 1) % photos.length;
            updateGallery();
        }

        function startAutoSlide() {
            clearInterval(slideTimer); // Asegura que solo haya un timer
            slideTimer = setInterval(nextSlide, SLIDE_INTERVAL);
        }

        function stopAutoSlide() {
            clearInterval(slideTimer);
        }

        // Navegación Manual (Detiene el auto-play temporalmente)
        nextBtn.addEventListener('click', () => {
            stopAutoSlide(); 
            nextSlide();
            // Reanuda el auto-play tras 8s de inactividad
            slideTimer = setTimeout(startAutoSlide, 8000); 
        });

        prevBtn.addEventListener('click', () => {
            stopAutoSlide(); 
            currentIndex = (currentIndex - 1 + photos.length) % photos.length;
            updateGallery();
            // Reanuda el auto-play tras 8s de inactividad
            slideTimer = setTimeout(startAutoSlide, 8000); 
        });
        
        // Detener autoplay al pasar el mouse por encima (opcional)
        photoGalleryContainer.addEventListener('mouseenter', stopAutoSlide);
        photoGalleryContainer.addEventListener('mouseleave', startAutoSlide);
    }
    
    // --- 3. LÓGICA DEL BOTÓN FINAL PARA REVELAR CARRUSEL (CORREGIDA) ---
    if (finalRevealBtn && photoGalleryContainer) {
        finalRevealBtn.addEventListener('click', () => {
            
            // 1. Ocultar el botón final inmediatamente y quitar los eventos de clic
            finalRevealBtn.classList.remove('visible');
            finalRevealBtn.classList.add('hidden'); 
            
            // 2. Mostrar el Carrusel (deslizamiento)
            photoGalleryContainer.classList.add('visible');
            photoGalleryContainer.classList.remove('hidden'); // Aunque se oculta con CSS, mejor asegurar visibilidad
            
            // 3. Iniciar el Auto-Play del carrusel (solo si hay fotos)
            if (galleryTrack && photos.length > 0) {
                startAutoSlide();
            }
        });
    }

    // --- 4. LÓGICA DE INICIO Y MÚSICA ---
    startButton.addEventListener('click', () => {
        backgroundMusic.play()
            .then(() => {
                // Ocultar botón de inicio y eliminar interacción
                startButton.classList.add('hidden'); 
            })
            .catch(error => {
                console.error("Error al intentar reproducir la música:", error);
                startButton.classList.add('hidden');
            });
    });

    // --- 5. LÓGICA DE LOS PLANETAS (NOTAS) - CUENTA Y ACTIVACIÓN ---
    notes.forEach(note => {
        note.addEventListener('click', () => {
            const message = note.dataset.message;
            
            // Si la nota no ha sido abierta, la marcamos y contamos
            if (!note.classList.contains('opened')) {
                note.classList.add('opened');
                openedNotesCount++;
            }
            
            // Mostrar mensaje
            messageText.textContent = message;
            messageDisplay.classList.remove('hidden'); // Asegura visibilidad de la capa
            messageDisplay.classList.add('visible');
        });
    });

    // --- 6. LÓGICA DEL BOTÓN DE CERRAR MENSAJE ---
    closeMessageButton.addEventListener('click', () => {
        // Ocultar modal
        messageDisplay.classList.remove('visible');
        setTimeout(() => {
            messageDisplay.classList.add('hidden');
            
            // **ACTIVACIÓN DEL BOTÓN FINAL AL CERRAR EL MODAL**
            if (openedNotesCount === totalNotesCount && finalRevealBtn) {
                // Solo si todas las notas están abiertas, mostramos el botón
                finalRevealBtn.classList.remove('hidden');
                finalRevealBtn.classList.add('visible');
            }
            
        }, 400); 
    });
});