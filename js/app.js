document.addEventListener('DOMContentLoaded', () => {
    const keywordsContainer = document.getElementById('keywords-container');
    const resultsPanel = document.getElementById('results-panel');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    const dropdownBtn = document.getElementById('dropdownBtn');
    const themeToggle = document.getElementById('themeToggle');

    let auditData = [];

    // --- BASE DE DATOS DE CATEGORÍAS ---
    const indiceEstrategico = [
        {
            categoria: "1. Protección de Datos Personales",
            subcategorias: ["Datos personales", "Datos sensibles", "Datos públicos", "Habeas Data", "Autorización de tratamiento", "Aviso de privacidad", "Finalidad del tratamiento", "Encargado del tratamiento", "Responsable del tratamiento", "Transferencia de datos", "Transmisión de datos", "Derechos del titular", "Revocatoria del consentimiento", "Registro de bases de datos", "Conservación de información"]
        },
        {
            categoria: "2. Seguridad de la Información",
            subcategorias: ["Confidencialidad", "Integridad", "Disponibilidad", "Gestión de riesgos", "Incidentes de seguridad", "Ciberseguridad", "Malware", "Ransomware", "Backup", "Recuperación de desastres", "Continuidad del negocio", "Control de accesos", "Segregación de funciones", "Evidencia digital", "Trazabilidad", "Auditoría de logs"]
        },
        {
            categoria: "3. Delitos Informáticos",
            subcategorias: ["Acceso abusivo", "Daño informático", "Interceptación de datos", "Violación de datos", "Suplantación digital", "Phishing", "Fraude informático", "Manipulación de datos", "Obstaculización de sistemas", "Hurto por medios informáticos", "Prueba digital", "Cadena de custodia"]
        },
        {
            categoria: "4. Comercio Electrónico y Documentos Digitales",
            subcategorias: ["Comercio electrónico", "Mensaje de datos", "Documento electrónico", "Firma electrónica", "Firma digital", "Certificados digitales", "Contratación electrónica", "Facturación electrónica", "Conservación documental", "Valor probatorio", "Expediente electrónico"]
        },
        {
            categoria: "5. Propiedad Intelectual de Software",
            subcategorias: ["Derechos de autor", "Licenciamiento", "Código fuente", "Código objeto", "Software propietario", "Software libre", "Open Source", "Piratería de software", "Uso autorizado", "Distribución de software", "Obras derivadas", "Registro de software", "Acuerdos de confidencialidad (NDA)"]
        },
        {
            categoria: "6. Gobierno y Gestión TI",
            subcategorias: ["Gobierno TI", "COBIT", "ITIL", "Gestión de servicios TI", "Gestión de activos TI", "Gestión de cambios", "Gestión de incidentes", "Gestión de proveedores", "Outsourcing TI", "Servicios en la nube", "SLA", "KPIs tecnológicos", "Gestión documental"]
        },
        {
            categoria: "7. NIIF y Tecnología",
            subcategorias: ["Activos intangibles", "Software como activo", "Capitalización de software", "Costos de desarrollo", "Investigación vs desarrollo", "Amortización de software", "Vida útil", "Deterioro de activos", "Licencias de software", "Arrendamiento de hardware", "Arrendamiento tecnológico", "Infraestructura TI", "Reconocimiento contable", "Revelación en estados financieros"]
        },
        {
            categoria: "8. Auditoría de Sistemas",
            subcategorias: ["Objetivos de control", "Riesgo tecnológico", "Riesgo operativo", "Riesgo de cumplimiento", "Hallazgos", "Evidencias", "Controles preventivos", "Controles detectivos", "Controles correctivos", "Matriz de riesgos", "Cumplimiento normativo", "Segregación de funciones", "Monitoreo continuo", "Pruebas de auditoría"]
        }
    ];

    // --- LÓGICA DE MODO CLARO / OSCURO ---
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- LÓGICA DEL MENÚ DESPLEGABLE PRINCIPAL ---
    dropdownBtn.addEventListener('click', () => {
        keywordsContainer.classList.toggle('show');
        if (keywordsContainer.classList.contains('show')) {
            dropdownBtn.innerHTML = '📑 Índice Estratégico de Categorías ▲';
        } else {
            dropdownBtn.innerHTML = '📑 Índice Estratégico de Categorías ▼';
        }
    });

    // --- CARGA DE DATOS DEL JSON ---
    fetch('data/normatividad.json')
        .then(response => response.json())
        .then(data => {
            auditData = data;
            renderCategories();
        })
        .catch(error => {
            console.error('Error cargando la normatividad:', error);
            resultsPanel.innerHTML = '<p>Error al cargar la base de datos de auditoría.</p>';
        });

    // --- RENDERIZAR CATEGORÍAS Y SUBCATEGORÍAS ---
    function renderCategories() {
        keywordsContainer.innerHTML = '';
        
        indiceEstrategico.forEach(cat => {
            // Contenedor principal de la categoría
            const catDiv = document.createElement('div');
            catDiv.classList.add('category-group');

            // Botón de la categoría
            const catBtn = document.createElement('button');
            catBtn.classList.add('category-btn');
            catBtn.innerHTML = `${cat.categoria} <span>▼</span>`;

            // Contenedor de las subcategorías (oculto)
            const subDiv = document.createElement('div');
            subDiv.classList.add('subcategories-container');

            // Crear los botones dorados por cada subcategoría
            cat.subcategorias.forEach(sub => {
                const btn = document.createElement('button');
                btn.classList.add('keyword-tag');
                btn.textContent = sub;
                
                // Acción al hacer clic en una subcategoría
                btn.addEventListener('click', () => {
                    searchInput.value = sub;
                    filterResults(sub);
                    keywordsContainer.classList.remove('show');
                    dropdownBtn.innerHTML = '📑 Índice Estratégico de Categorías ▼';
                });
                
                subDiv.appendChild(btn);
            });

            // Lógica para abrir/cerrar el acordeón de subcategorías
            catBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                subDiv.classList.toggle('show-subs');
                catBtn.querySelector('span').textContent = subDiv.classList.contains('show-subs') ? '▲' : '▼';
            });

            catDiv.appendChild(catBtn);
            catDiv.appendChild(subDiv);
            keywordsContainer.appendChild(catDiv);
        });
    }

    // --- RENDERIZAR LAS FICHAS ---
    function renderCards(data) {
        resultsPanel.innerHTML = '';
        
        if (data.length === 0) {
            resultsPanel.innerHTML = '<p style="text-align:center; color:var(--text-secondary);">No se encontraron controles o normativas para esta búsqueda. (Asegúrate de que la palabra exista en el JSON).</p>';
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

    // --- MOTOR DE BÚSQUEDA MEJORADO (BUSCA EN TODA LA FICHA) ---
    function filterResults(query) {
        const term = query.toLowerCase().trim();
        
        if (term === '') {
            resultsPanel.innerHTML = '';
            return;
        }

        const filtered = auditData.filter(item => {
            // Busca la coincidencia en cualquier campo (título, riesgo, evidencia, etc.)
            return Object.values(item).some(val => 
                String(val).toLowerCase().includes(term)
            );
        });

        renderCards(filtered);
    }

    searchBtn.addEventListener('click', () => filterResults(searchInput.value));
    
    searchInput.addEventListener('keyup', () => {
        filterResults(searchInput.value);
    });
});
