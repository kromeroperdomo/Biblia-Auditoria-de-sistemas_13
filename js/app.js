document.addEventListener('DOMContentLoaded', () => {
    const keywordsContainer = document.getElementById('keywords-container');
    const resultsPanel = document.getElementById('results-panel');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    
    const dropdownBtn = document.getElementById('dropdownBtn');
    const themeToggle = document.getElementById('themeToggle');

    let auditData = [];

    // --- LÓGICA DE MODO CLARO / OSCURO ---
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        // Guardar la preferencia
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- LÓGICA DEL MENÚ DESPLEGABLE ---
    dropdownBtn.addEventListener('click', () => {
        keywordsContainer.classList.toggle('show');
        
        // Cambiar la flecha según si está abierto o cerrado
        if (keywordsContainer.classList.contains('show')) {
            dropdownBtn.innerHTML = '📑 Índice Estratégico de Categorías ▲';
        } else {
            dropdownBtn.innerHTML = '📑 Índice Estratégico de Categorías ▼';
        }
    });

    // --- CARGA DE DATOS ---
    fetch('data/normatividad.json')
        .then(response => response.json())
        .then(data => {
            auditData = data;
            renderKeywords(auditData);
        })
        .catch(error => {
            console.error('Error cargando la normatividad:', error);
            resultsPanel.innerHTML = '<p>Error al cargar la base de datos de auditoría.</p>';
        });

    function renderKeywords(data) {
        keywordsContainer.innerHTML = '';
        data.forEach(item => {
            const btn = document.createElement('button');
            btn.classList.add('keyword-tag');
            btn.textContent = item.palabra_clave;
            
            btn.addEventListener('click', () => {
                searchInput.value = item.palabra_clave;
                filterResults(item.palabra_clave);
                // Opcional: Cerrar el menú desplegable al seleccionar una categoría
                keywordsContainer.classList.remove('show');
                dropdownBtn.innerHTML = '📑 Índice Estratégico de Categorías ▼';
            });
            
            keywordsContainer.appendChild(btn);
        });
    }

    function renderCards(data) {
        resultsPanel.innerHTML = '';
        
        if (data.length === 0) {
            resultsPanel.innerHTML = '<p style="text-align:center; color:var(--text-secondary);">No se encontraron controles o normativas para esta búsqueda.</p>';
            return;
        }

        data.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('audit-card');
            
            const evidenciasHTML = item.evidencia_esperada
                .map(evi => `<li>${evi}</li>`)
                .join('');

            card.innerHTML = `
                <h3>${item.palabra_clave}</h3>
                <p><span class="label">Norma / Numeral:</span> ${item.norma_numeral}</p>
                <p><span class="label">Objetivo de Control:</span> ${item.objetivo_control}</p>
                <p><span class="label">Evidencia Esperada:</span></p>
                <ul>${evidenciasHTML}</ul>
                <p><span class="label">Prueba / Técnica:</span> ${item.prueba_tecnica}</p>
                <p><span class="label">Riesgo Asociado:</span> ${item.riesgo_asociado}</p>
            `;
            resultsPanel.appendChild(card);
        });
    }

    function filterResults(query) {
        const term = query.toLowerCase().trim();
        
        if (term === '') {
            resultsPanel.innerHTML = '';
            return;
        }

        const filtered = auditData.filter(item => 
            item.palabra_clave.toLowerCase().includes(term) ||
            item.norma_numeral.toLowerCase().includes(term) ||
            item.objetivo_control.toLowerCase().includes(term)
        );

        renderCards(filtered);
    }

    searchBtn.addEventListener('click', () => filterResults(searchInput.value));
    
    searchInput.addEventListener('keyup', () => {
        filterResults(searchInput.value);
    });
});
