// Espera a que todo el contenido de la página se cargue
document.addEventListener('DOMContentLoaded', () => {

    let translations = {};

    // Función para cambiar el idioma de la página
    const setLanguage = (lang) => {
        // Busca todos los elementos con el atributo data-key
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            // Revisa si la traducción para esa clave existe
            if (translations[lang] && translations[lang][key]) {
                // Si es un input o textarea, cambia el placeholder. Si no, el contenido.
                if (element.placeholder !== undefined) {
                    element.placeholder = translations[lang][key];
                } else if(element.name === 'description') { // Caso especial para la meta descripción
                    element.content = translations[lang][key];
                } else {
                    element.innerHTML = translations[lang][key]; // innerHTML para soportar etiquetas como <strong>
                }
            }
        });

        // Actualiza el atributo lang de la etiqueta <html>
        document.documentElement.lang = lang;

        // Actualiza la clase 'active' en los enlaces de idioma
        document.getElementById('lang-es').classList.toggle('active', lang === 'es');
        document.getElementById('lang-en').classList.toggle('active', lang === 'en');

        // Guarda el idioma seleccionado en el almacenamiento local
        localStorage.setItem('language', lang);
    };

    // Función para cargar el archivo JSON de traducciones y luego establecer el idioma
    const loadTranslationsAndSetLanguage = async () => {
        try {
            // La ruta debe ser relativa al archivo HTML
            const response = await fetch('translations.json'); 
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            translations = await response.json();
            
            // Determina el idioma inicial
            // 1. Mira si hay algo guardado en localStorage
            // 2. Si no, usa el idioma del navegador (solo si es 'es' o 'en')
            // 3. Si no, usa 'es' por defecto
            const savedLang = localStorage.getItem('language');
            const browserLang = navigator.language.slice(0, 2);
            const initialLang = savedLang || (['es', 'en'].includes(browserLang) ? browserLang : 'es');
            
            setLanguage(initialLang);

        } catch (error) {
            console.error("Could not load translations:", error);
        }
    };

    // Añade los event listeners a los botones de idioma
    document.getElementById('lang-en').addEventListener('click', (e) => {
        e.preventDefault();
        setLanguage('en');
    });

    document.getElementById('lang-es').addEventListener('click', (e) => {
        e.preventDefault();
        setLanguage('es');
    });

    // Carga las traducciones al iniciar la página
    loadTranslationsAndSetLanguage();
});