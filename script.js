// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada correctamente');
    
    // Agregar funcionalidad a los enlaces de navegación
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Desplazamiento suave
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Marcar el enlace activo
                navLinks.forEach(l => l.style.color = 'white');
                this.style.color = '#3498db';
            }
        });
    });
    
    // Agregar efecto a las secciones cuando se cargan
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.6s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Cambiar el texto del header al hacer scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        }
    });
});

// Función para mostrar un saludo personalizado
function saludar(nombre) {
    alert(`¡Hola ${nombre}! Bienvenido a mi proyecto.`);
}

// Función para obtener la hora actual
function mostrarHora() {
    const ahora = new Date();
    console.log('Hora actual: ' + ahora.toLocaleTimeString('es-ES'));
    return ahora.toLocaleTimeString('es-ES');
}