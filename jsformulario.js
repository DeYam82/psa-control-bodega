// Imagen del escudo de la PSA codificada en Base64.
// Para mejorar la nitidez en el PDF, se utiliza la imagen original reducida a 80px de alto y luego se escala al tamaño deseado (20px al imprimir).
const psaShieldImage = 'data:image/png;base64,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';

// Lista completa de nombres provenientes de la base de datos de personal de rampa.
// Se define en el ámbito global para que sea accesible desde todas las funciones.
// Esta lista combina todos los grupos suministrados por el usuario y elimina duplicados.
const rampPersonnelNames = [
    "ABERASTAIN EMANUEL",
    "ALVARES JAVIER",
    "ALVAREZ EZEQUIEL",
    "ARAYA LUIS",
    "ARELLANO HUGO",
    "ARRIETA RODRIGO",
    "AUGEIR GUSTAVO",
    "BARRIFUZA ENZO",
    "BERNALDO DE QUIROS RODRIGO",
    "CABAÑAS JAVIER",
    "CALAFELL GUILLERMO",
    "CANTO PABLO",
    "CARABANTE PABLO",
    "COUSAU GUSTAVO",
    "DE SAN ROQUE JUAN",
    "ESPINDOLA JOAQUIN",
    "ESQUIVEL FERNANDO",
    "FAURE JAVIER",
    "FERNANDEZ FABIAN",
    "FUNES DAVID",
    "GONZALEZ ANGEL",
    "GUTIERREZ MATIAS",
    "HAUSER GONZALO",
    "HUERTA JUAN PABLO",
    "JOFRE JESUS",
    "LUCCA GUILERMO",
    "MATURANO HECTOR",
    "MERLO LUCAS",
    "MORALES RAUL",
    "MUÑOZ LUCAS",
    "OLIVE MATIAS",
    "OSSES CARLOS",
    "PEREZ JOSE",
    "SALINAS ANDRES",
    "SALINAS MARIANO",
    "SANCHEZ OMAR",
    "SCIARDIS FEDERICO",
    "TEJADA MIGUEL",
    "TORRES GUSTAVO",
    "TROTTI FEDERICO",
    "VILLAROEL DIEGO",
    "AGUILERA ANGEL",
    "APABLAZA HUGO",
    "ARISTI AGUSTIN",
    "BARRIOS FRANCO",
    "BOTTACABOLI DANIEL",
    "BOTTACABOLI EMANUEL",
    "CABAÑAS GUSTAVO",
    "CARRERA RAUL",
    "CASTAÑEDA IVAN",
    "CASTAÑEDA ROBERTO",
    "CHIAPARDI JUAN",
    "CHICO JULIAN",
    "DIJER SANTIAGO",
    "DONAIRE RUBEN",
    "FERNANDEZ MARCELO",
    "GARCIA NICOLAS",
    "GIMENEZ ARIEL",
    "GUTIERREZ MARCOS",
    "JARA JOSE",
    "LOPEZ JULIO",
    "MELLADO DANIEL",
    "MONTALTO MARCELO",
    "MONTIVEROS FERNANDO",
    "NUÑEZ PABLO",
    "ORELLANO RICARDO",
    "OVIEDO GONZALO",
    "PACHAME JONATHAN",
    "PANASITE DIEGO",
    "PAREDES JONATAN",
    "PUCCIARELLI CLAUDIO",
    "PUCCIARELLI NICOLAS",
    "RODRIGUEZ MATIAS",
    "SOSA LUCAS",
    "TOMAS MAURICIO",
    "TORRES DAVID",
    "TOSI FABRIZIO",
    "URETA DIEGO",
    "CAMPOS GONZALO",
    "CARRERA AGUSTIN",
    "DE ROBLEDO LUCAS",
    "DIAZ CARLOS",
    "LACROUX JUAN",
    "MENDEZ ERIC",
    "MIRALLES EXEQUIEL",
    "MORALES LUCAS",
    "PAEZ JORGE",
    "PARENZUELA NESTOR",
    "SORIA ABEL",
    "VALLADARES LUCAS",
    "VEGA HUGO",
    "REYNAGA RICARDO",
    "MENDOZA, JEREMIAS",
    "ANFUSO OSVALDO"
];

// Mapa de Apellido y Nombre a DNI basado en la base de datos de personal de rampa.
// Este objeto también se define en el ámbito global para que cualquier función pueda acceder a él.
const rampPersonnelMap = {
    "ABERASTAIN EMANUEL": "38474966",
    "ALVARES JAVIER": "31106742",
    "ALVAREZ EZEQUIEL": "27949905",
    "ARAYA LUIS": "22354681",
    "ARELLANO HUGO": "26097030",
    "ARRIETA RODRIGO": "35663829",
    "AUGEIR GUSTAVO": "34917878",
    "BARRIFUZA ENZO": "40877538",
    "BERNALDO DE QUIROS RODRIGO": "37270866",
    "CABAÑAS JAVIER": "23598873",
    "CALAFELL GUILLERMO": "33369386",
    "CANTO PABLO": "20563037",
    "CARABANTE PABLO": "23849407",
    "COUSAU GUSTAVO": "23355705",
    "DE SAN ROQUE JUAN": "35076712",
    "ESPINDOLA JOAQUIN": "38266629",
    "ESQUIVEL FERNANDO": "42073377",
    "FAURE JAVIER": "32427095",
    "FERNANDEZ FABIAN": "24381017",
    "FUNES DAVID": "27969578",
    "GONZALEZ ANGEL": "30345023",
    "GUTIERREZ MATIAS": "43076721",
    "HAUSER GONZALO": "43132396",
    "HUERTA JUAN PABLO": "29112735",
    "JOFRE JESUS": "39236067",
    "LUCCA GUILERMO": "28928459",
    "MATURANO HECTOR": "35926085",
    "MERLO LUCAS": "36582563",
    "MORALES RAUL": "33765977",
    "MUÑOZ LUCAS": "39086661",
    "OLIVE MATIAS": "34288060",
    "OSSES CARLOS": "44878007",
    "PEREZ JOSE": "33579482",
    "SALINAS ANDRES": "38334159",
    "SALINAS MARIANO": "36712366",
    "SANCHEZ OMAR": "34256405",
    "SCIARDIS FEDERICO": "36169202",
    "TEJADA MIGUEL": "31427582",
    "TORRES GUSTAVO": "21910697",
    "TROTTI FEDERICO": "31698205",
    "VILLAROEL DIEGO": "41681879",
    "AGUILERA ANGEL": "21025606",
    "APABLAZA HUGO": "36999948",
    "ARISTI AGUSTIN": "27788591",
    "BARRIOS FRANCO": "29222840",
    "BOTTACABOLI DANIEL": "17184662",
    "BOTTACABOLI EMANUEL": "37520736",
    "CABAÑAS GUSTAVO": "22142484",
    "CARRERA RAUL": "18391041",
    "CASTAÑEDA IVAN": "38756868",
    "CASTAÑEDA ROBERTO": "25484840",
    "CHIAPARDI JUAN": "27153472",
    "CHICO JULIAN": "36775973",
    "DIJER SANTIAGO": "23505570",
    "DONAIRE RUBEN": "25587550",
    "FERNANDEZ MARCELO": "35875251",
    "GARCIA NICOLAS": "30671870",
    "GIMENEZ ARIEL": "35841902",
    "GUTIERREZ MARCOS": "38476179",
    "JARA JOSE": "23350231",
    "LOPEZ JULIO": "32352022",
    "MELLADO DANIEL": "32627908",
    "MONTALTO MARCELO": "22189577",
    "MONTIVEROS FERNANDO": "33287667",
    "NUÑEZ PABLO": "32504851",
    "ORELLANO RICARDO": "24861008",
    "OVIEDO GONZALO": "36417144",
    "PACHAME JONATHAN": "31564380",
    "PANASITE DIEGO": "31320329",
    "PAREDES JONATAN": "31086355",
    "PUCCIARELLI CLAUDIO": "22536435",
    "PUCCIARELLI NICOLAS": "40103666",
    "RODRIGUEZ MATIAS": "37780525",
    "SOSA LUCAS": "37271503",
    "TOMAS MAURICIO": "25752340",
    "TORRES DAVID": "25933940",
    "TOSI FABRIZIO": "35662751",
    "URETA DIEGO": "34460771",
    "CAMPOS GONZALO": "42307286",
    "CARRERA AGUSTIN": "43941969",
    "DE ROBLEDO LUCAS": "40787940",
    "DIAZ CARLOS": "27785321",
    "LACROUX JUAN": "41271421",
    "MENDEZ ERIC": "41775214",
    "MIRALLES EXEQUIEL": "39602347",
    "MORALES LUCAS": "37517234",
    "PAEZ JORGE": "33461583",
    "PARENZUELA NESTOR": "34774562",
    "SORIA ABEL": "40370842",
    "VALLADARES LUCAS": "36965074",
    "VEGA HUGO": "24841204",
    "REYNAGA RICARDO": "34748872",
    "MENDOZA, JEREMIAS": "42265945",
    "ANFUSO OSVALDO": "38908957"
};

// --- Datos del Personal de Seguridad ---
// Nombres y DNIs para el personal de seguridad. Al igual que con el personal de rampa,
// estos valores se utilizan para autocompletar el DNI al seleccionar un nombre.
const securityPersonnelNames = [
    "AMENGUAL EMMANUEL",
    "DENATALI NAZARENO",
    "GUEVARA MARCOS",
    "PEREZ ANDRES",
    "PEREZ FRANCO",
    "MORALES MAXIMILIANO"
];

const securityPersonnelMap = {
    "AMENGUAL EMMANUEL": "37138466",
    "DENATALI NAZARENO": "39239714",
    "GUEVARA MARCOS": "35143843",
    "PEREZ ANDRES": "35841452",
    "PEREZ FRANCO": "41417785",
    "MORALES MAXIMILIANO": "44220790"
};

// Ejecutar una vez que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Delegación de evento para eliminar filas de personal de rampa o seguridad
    document.addEventListener('click', (event) => {
        const target = event.target;
        if (!target) return;
        // Eliminar fila de rampa
        if (target.classList.contains('remove-personnel-row')) {
            target.closest('.ramp-personnel-row')?.remove();
        }
        // Eliminar fila de seguridad
        if (target.classList.contains('remove-security-row')) {
            target.closest('.security-personnel-row')?.remove();
        }
    });

    // Crear y poblar un elemento <datalist> para sugerir nombres de personal de rampa
    const rampDatalist = document.createElement('datalist');
    rampDatalist.id = 'rampPersonnelList';
    rampPersonnelNames.forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        rampDatalist.appendChild(option);
    });
    document.body.appendChild(rampDatalist);

    // Crear y poblar un <datalist> para sugerir nombres de personal de seguridad
    const securityDatalist = document.createElement('datalist');
    securityDatalist.id = 'securityPersonnelList';
    securityPersonnelNames.forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        securityDatalist.appendChild(opt);
    });
    document.body.appendChild(securityDatalist);

    // Botón para agregar filas de personal de rampa (coincide con el HTML: id="addPersonnelRow")
    const addPersonnelRowBtn = document.getElementById('addPersonnelRow');
    if (addPersonnelRowBtn) {
        addPersonnelRowBtn.addEventListener('click', addRampPersonnelRow);
    }
    // Botón para agregar filas de personal de seguridad
    const addSecurityRowBtn = document.getElementById('addSecurityPersonnelRow');
    if (addSecurityRowBtn) {
        addSecurityRowBtn.addEventListener('click', addSecurityPersonnelRow);
    }
    // Botón para guardar en PDF
    const savePdfBtn = document.getElementById('savePdfBtn');
    if (savePdfBtn) {
        savePdfBtn.addEventListener('click', saveToPdf);
    }
    // Botón para exportar a Excel
    const exportExcelBtn = document.getElementById('exportExcelBtn');
    if (exportExcelBtn) {
        exportExcelBtn.addEventListener('click', exportToExcel);
    }
    // Botón para limpiar formulario
    const clearFormBtn = document.getElementById('clearFormBtn');
    if (clearFormBtn) {
        clearFormBtn.addEventListener('click', clearForm);
    }

    // Añadir una sola fila inicial de personal de rampa y seguridad al cargar la página.
    addRampPersonnelRow();
    addSecurityPersonnelRow();
});

// Función para añadir una nueva fila de personal de rampa
function addRampPersonnelRow() {
    const container = document.getElementById('rampPersonnel');
    if (!container) return;
    const newRow = document.createElement('div');
    newRow.className = 'ramp-personnel-row';
    // Crear HTML para la fila de personal de rampa.
    newRow.innerHTML = `
        <div class="form-group">
            <label>Apellido y Nombre:</label>
            <input type="text" class="ramp-nombre" list="rampPersonnelList">
        </div>
        <div class="form-group">
            <label>N° de DNI:</label>
            <input type="text" class="ramp-dni">
        </div>
        <div class="form-group">
            <label>Función:</label>
            <div class="function-checkboxes">
                <label><input type="checkbox" value="Sup"> Sup</label>
                <label><input type="checkbox" value="Bod"> Bod</label>
                <label><input type="checkbox" value="Cint"> Cint</label>
                <label><input type="checkbox" value="Tra"> Tra</label>
                <label><input type="checkbox" value="Otr"> Otr</label>
            </div>
        </div>
        <button type="button" class="remove-personnel-row btn-primary">Eliminar</button>
    `;
    container.appendChild(newRow);

    // Asociar evento para completar automáticamente el DNI en base al nombre seleccionado
    const nameInput = newRow.querySelector('.ramp-nombre');
    const dniInput = newRow.querySelector('.ramp-dni');
    if (nameInput && dniInput) {
        const updateDni = () => {
            const typed = nameInput.value.toUpperCase().trim();
            if (rampPersonnelMap[typed]) {
                dniInput.value = rampPersonnelMap[typed];
            } else {
                // Si hay coincidencia única por prefijo, completar automáticamente
                const matches = Object.keys(rampPersonnelMap).filter(key => key.startsWith(typed));
                if (matches.length === 1) {
                    dniInput.value = rampPersonnelMap[matches[0]];
                } else {
                    dniInput.value = '';
                }
            }
        };
        nameInput.addEventListener('input', updateDni);
        nameInput.addEventListener('change', updateDni);
    }
}

// Función para añadir una nueva fila de personal de seguridad
function addSecurityPersonnelRow() {
    const container = document.getElementById('securityPersonnel');
    if (!container) return;
    const newRow = document.createElement('div');
    newRow.className = 'security-personnel-row';
    // Crear HTML para la fila de personal de seguridad.
    newRow.innerHTML = `
        <div class="form-group">
            <label>Apellido y Nombre:</label>
            <input type="text" class="security-nombre" list="securityPersonnelList">
        </div>
        <div class="form-group">
            <label>DNI:</label>
            <input type="text" class="security-dni">
        </div>
        <div class="form-group">
            <label>Empresa y Función:</label>
            <input type="text" class="security-empresa">
        </div>
        <button type="button" class="remove-security-row">Eliminar</button>
    `;
    container.appendChild(newRow);
    // Asociar evento para completar automáticamente el DNI en base al nombre seleccionado
    const nameInput = newRow.querySelector('.security-nombre');
    const dniInput = newRow.querySelector('.security-dni');
    if (nameInput && dniInput) {
        const updateDni = () => {
            const typed = nameInput.value.toUpperCase().trim();
            if (securityPersonnelMap[typed]) {
                dniInput.value = securityPersonnelMap[typed];
            } else {
                // Si hay coincidencia única por prefijo, completar automáticamente
                const matches = Object.keys(securityPersonnelMap).filter(key => key.startsWith(typed));
                if (matches.length === 1) {
                    dniInput.value = securityPersonnelMap[matches[0]];
                } else {
                    dniInput.value = '';
                }
            }
        };
        nameInput.addEventListener('input', updateDni);
        nameInput.addEventListener('change', updateDni);
    }
}

// Función para limpiar el formulario
function clearForm() {
    const form = document.getElementById('flightControlForm');
    if (form) {
        form.reset();
    }
    // Remover filas actuales de personal de rampa
    document.querySelectorAll('.ramp-personnel-row').forEach(row => row.remove());
    // Remover filas actuales de personal de seguridad
    document.querySelectorAll('.security-personnel-row').forEach(row => row.remove());
    // Agregar nuevamente una fila vacía para rampa y seguridad
    addRampPersonnelRow();
    addSecurityPersonnelRow();
}

// Función para guardar el formulario en PDF (formato actualizado)
async function saveToPdf() {
    const doc = new jspdf.jsPDF();
    const margin = 15;
    let y = 15; // Posición vertical inicial
    const lineHeight = 7;

    // --- CABECERA CON ESCUDO Y FRASE ---
    const pageWidth = doc.internal.pageSize.getWidth();
    // Aumentamos el tamaño del escudo para mejorar la nitidez en la exportación.
    const imgWidth = 25;
    const imgHeight = 25;
    // Dibujar el escudo en el margen superior izquierdo
    doc.addImage(psaShieldImage, 'PNG', margin, y, imgWidth, imgHeight);
    // Dibujar la frase en el margen superior derecho
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('2025 - AÑO DE LA RECONSTRUCCIÓN DE LA NACIÓN ARGENTINA', pageWidth - margin, y + imgHeight / 2, { align: 'right' });
    // Ajustar la posición vertical tras la cabecera
    y += imgHeight + 5;
    // Título principal centrado
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('PLANILLA DE CONTROL DE VUELO - PSA', pageWidth / 2, y, { align: 'center' });
    y += 10;

    // --- UOSP y Planilla N° ---
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`UOSP: MENDOZA`, margin, y);
    doc.text(`Planilla N°: ${document.getElementById('numeroPlanilla').value}`, doc.internal.pageSize.getWidth() - margin, y, { align: 'right' });
    y += 15;

    // --- SECCIÓN: Datos del Control PSA ---
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Datos del Control PSA', margin, y);
    // línea divisoria
    doc.line(margin, y + 1, doc.internal.pageSize.getWidth() - margin, y + 1);
    y += 5;
    // Construir tabla de 3 filas x 2 columnas con bordes
    const controlRows = [
        [`Fecha del Control: ${document.getElementById('controlDate').value}`, `Responsable PSA: ${document.getElementById('psaResponsible').value}`],
        [`Hora de inicio: ${document.getElementById('startTime').value}`, `Hora de finalización: ${document.getElementById('endTime').value}`],
        [`Cantidad de Personal PSA abocado: ${document.getElementById('psaPersonnelQty').value}`, `Apoyo de CCTV: ${document.getElementById('cctvSupport').value}`]
    ];
    const colWidths2 = [(doc.internal.pageSize.getWidth() - 2 * margin) * 0.5, (doc.internal.pageSize.getWidth() - 2 * margin) * 0.5];
    const rowHeight2 = 8;
    controlRows.forEach(row => {
        let xx = margin;
        row.forEach((cell, idx) => {
            // dibujar celda con borde
            doc.setFillColor(255);
            doc.rect(xx, y, colWidths2[idx], rowHeight2, 'FD');
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.text(cell, xx + 2, y + rowHeight2 - 2);
            xx += colWidths2[idx];
        });
        y += rowHeight2;
    });
    y += 5;

    // --- SECCIÓN: Datos del Vuelo (tabla con bordes) ---
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Datos del Vuelo', margin, y);
    // Línea divisoria
    doc.line(margin, y + 1, doc.internal.pageSize.getWidth() - margin, y + 1);
    y += 5;
    // Construir tabla de 4 filas x 2 columnas con bordes
    const vueloRows = [
        [`Compañía Aérea: ${document.getElementById('airline').value}`, `N° de Vuelo: ${document.getElementById('flightNumber').value}`],
        [`Matrícula de la Aeronave: ${document.getElementById('aircraftRegistration').value}`, `N° de Posición en la Plataforma: ${document.getElementById('platformPosition').value}`],
        [`Origen: ${document.getElementById('origin').value}`, `Destino: ${document.getElementById('destination').value}`],
        [`Tipo de vuelo (Arribo o Partida): ${document.getElementById('flightType').value}`, `Horario de Arribo o Partida: ${document.getElementById('flightSchedule').value}`]
    ];
    const colWidthsVuelo = [
        (doc.internal.pageSize.getWidth() - 2 * margin) * 0.5,
        (doc.internal.pageSize.getWidth() - 2 * margin) * 0.5
    ];
    const rowHeightVuelo = 8;
    vueloRows.forEach(row => {
        let xx = margin;
        row.forEach((cell, idx) => {
            doc.setFillColor(255);
            doc.rect(xx, y, colWidthsVuelo[idx], rowHeightVuelo, 'FD');
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            doc.text(cell, xx + 2, y + rowHeightVuelo - 2);
            xx += colWidthsVuelo[idx];
        });
        y += rowHeightVuelo;
    });
    y += 10;

    // --- SECCIÓN: Datos del Personal de Rampa (tabla con bordes) ---
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Datos del Personal de Rampa:', margin, y);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('(1) Consignar el nombre de la Empresa – Marcar con la opción que corresponde: Sup: Supervisor Bod: Bodega Cint: Cintero Tra: Tractorista Otr: Otros', margin, y + 4);
    y += 12;
    // Encabezados
    const pageW = doc.internal.pageSize.getWidth() - 2 * margin;
    const rampColWidths = [pageW * 0.5, pageW * 0.2, pageW * 0.3];
    const rampRowHeight = 8;
    // Dibujar encabezados con fondo gris y texto negro
    let rx = margin;
    const rampHeaders = ['Apellido y Nombre', 'N° de DNI', 'Función'];
    rampHeaders.forEach((header, idx) => {
        // Establecer color de relleno gris claro para cada celda de encabezado
        doc.setFillColor(230);
        doc.setDrawColor(0);
        doc.rect(rx, y, rampColWidths[idx], rampRowHeight, 'FD');
        // Asegurar que el texto sea negro y en negrita
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0);
        doc.text(header, rx + 2, y + rampRowHeight - 2);
        rx += rampColWidths[idx];
    });
    y += rampRowHeight;
    // Obtener filas de datos
    const rampPersonnelRowsData = [];
    const rampNodeList = document.querySelectorAll('.ramp-personnel-row');
    rampNodeList.forEach(row => {
        const fullNameEl = row.querySelector('.ramp-nombre');
        const dniEl = row.querySelector('.ramp-dni');
        const fullName = fullNameEl ? fullNameEl.value : '';
        const dni = dniEl ? dniEl.value : '';
        const funciones = [];
        row.querySelectorAll('.function-checkboxes input[type="checkbox"]:checked').forEach(checkbox => {
            funciones.push(checkbox.value);
        });
        rampPersonnelRowsData.push([fullName, dni, funciones.join(', ')]);
    });
    // Asegurar 10 filas como mínimo para mostrar estructura de tabla
    const minRampRows = 10;
    while (rampPersonnelRowsData.length < minRampRows) {
        rampPersonnelRowsData.push(['', '', '']);
    }
    // Dibujar filas de la tabla
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    rampPersonnelRowsData.forEach(rowData => {
        if (y > doc.internal.pageSize.getHeight() - margin - 20) {
            doc.addPage();
            y = margin;
        }
        let cellX = margin;
        rowData.forEach((cellText, idx) => {
            // Fondo blanco
            doc.setFillColor(255);
            doc.rect(cellX, y, rampColWidths[idx], rampRowHeight, 'FD');
            // Impresión del texto (ajustar si es largo)
            const cellContent = typeof cellText === 'string' ? cellText : cellText.toString();
            const wrapped = doc.splitTextToSize(cellContent, rampColWidths[idx] - 4);
            doc.text(wrapped, cellX + 2, y + rampRowHeight - 2);
            cellX += rampColWidths[idx];
        });
        y += rampRowHeight;
    });
    y += 10;

    // --- SECCIÓN: Datos del Personal de Seguridad (tabla con bordes) ---
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Datos del Personal de Seguridad', margin, y);
    // línea divisoria
    doc.line(margin, y + 1, doc.internal.pageSize.getWidth() - margin, y + 1);
    y += 5;
    // Encabezados y filas de la tabla de Personal de Seguridad
    const securityPageW = doc.internal.pageSize.getWidth() - 2 * margin;
    const securityColWidths = [securityPageW * 0.4, securityPageW * 0.2, securityPageW * 0.4];
    const securityRowHeight = 8;
    // Función para dibujar la fila de encabezados (se reutiliza después de un salto de página)
    const drawSecurityHeader = () => {
        let sx = margin;
        const secHeaders = ['Apellido y Nombre', 'DNI', 'Empresa y Función'];
        secHeaders.forEach((header, idx) => {
            // Colorear cada celda de encabezado de gris claro con borde negro
            doc.setFillColor(230);
            doc.setDrawColor(0);
            doc.rect(sx, y, securityColWidths[idx], securityRowHeight, 'FD');
            // Texto negro en negrita
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(0);
            doc.text(header, sx + 2, y + securityRowHeight - 2);
            sx += securityColWidths[idx];
        });
        y += securityRowHeight;
    };
    // Dibujar encabezados iniciales
    drawSecurityHeader();
    // Recopilar filas de datos
    const securityData = [];
    const securityRows = document.querySelectorAll('.security-personnel-row');
    securityRows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const nombre = inputs[0]?.value || '';
        const dni = inputs[1]?.value || '';
        const empresa = inputs[2]?.value || '';
        securityData.push([nombre, dni, empresa]);
    });
    // Asegurar 5 filas
    const minSecurityRows = 5;
    while (securityData.length < minSecurityRows) {
        securityData.push(['', '', '']);
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    securityData.forEach(rowData => {
        // Comprobar salto de página antes de dibujar la siguiente fila
        if (y + securityRowHeight > doc.internal.pageSize.getHeight() - margin) {
            doc.addPage();
            y = margin;
            // Volver a dibujar encabezados en la nueva página
            drawSecurityHeader();
        }
        let cx = margin;
        rowData.forEach((text, idx) => {
            doc.setFillColor(255);
            doc.rect(cx, y, securityColWidths[idx], securityRowHeight, 'FD');
            const content = typeof text === 'string' ? text : text.toString();
            const wrappedSec = doc.splitTextToSize(content, securityColWidths[idx] - 4);
            doc.text(wrappedSec, cx + 2, y + securityRowHeight - 2);
            cx += securityColWidths[idx];
        });
        y += securityRowHeight;
    });
    y += 10;

    // --- SECCIÓN: Novedades (cajas de texto con bordes) ---
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Novedades sobre los equipajes/cargas despachadas.', margin, y);
    doc.line(margin, y + 1, doc.internal.pageSize.getWidth() - margin, y + 1);
    y += 5;
    // Caja para las novedades de equipajes
    const novEquipaje = document.getElementById('luggageNotes').value;
    const novEquipajeLines = doc.splitTextToSize(novEquipaje, doc.internal.pageSize.getWidth() - 2 * margin - 4);
    const equipajeBoxHeight = Math.max(novEquipajeLines.length * lineHeight + 4, 20);
    doc.setFillColor(255);
    doc.rect(margin, y, doc.internal.pageSize.getWidth() - 2 * margin, equipajeBoxHeight, 'FD');
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(novEquipajeLines, margin + 2, y + lineHeight);
    y += equipajeBoxHeight + 5;
    // Otras novedades
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Otras Novedades', margin, y);
    doc.line(margin, y + 1, doc.internal.pageSize.getWidth() - margin, y + 1);
    y += 5;
    const otras = document.getElementById('otherNotes').value;
    const otrasLines = doc.splitTextToSize(otras, doc.internal.pageSize.getWidth() - 2 * margin - 4);
    const otrasBoxHeight = Math.max(otrasLines.length * lineHeight + 4, 20);
    doc.setFillColor(255);
    doc.rect(margin, y, doc.internal.pageSize.getWidth() - 2 * margin, otrasBoxHeight, 'FD');
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(otrasLines, margin + 2, y + lineHeight);
    y += otrasBoxHeight + 10;

    // --- SECCIÓN: Datos del Responsable PSA (tabla con bordes) ---
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Datos del Responsable PSA', margin, y);
    doc.line(margin, y + 1, doc.internal.pageSize.getWidth() - margin, y + 1);
    y += 5;
    // Encabezados y fila para Datos del Responsable PSA
    const respPageW = doc.internal.pageSize.getWidth() - 2 * margin;
    const respColWidths = [respPageW * 0.33, respPageW * 0.34, respPageW * 0.33];
    const respRowHeight = 8;
    // Función para dibujar la fila de encabezados (para repetir en caso de salto de página)
    const drawRespHeader = () => {
        let rxr = margin;
        const respHeaders = ['Firma', 'Aclaración', 'N° Legajo'];
        respHeaders.forEach((header, idx) => {
            // Colorear cada celda de encabezado con gris claro y borde negro
            doc.setFillColor(230);
            doc.setDrawColor(0);
            doc.rect(rxr, y, respColWidths[idx], respRowHeight, 'FD');
            // Texto negro en negrita
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(0);
            doc.text(header, rxr + 2, y + respRowHeight - 2);
            rxr += respColWidths[idx];
        });
        y += respRowHeight;
    };
    // Dibujar encabezados
    drawRespHeader();
    // Fila de valores (firma en blanco, aclaración y legajo)
    const respValues = ['', document.getElementById('psaResponsibleClarification').value, document.getElementById('psaResponsibleLegajo').value];
    // Verificar si la fila de valores cabe en la página actual; de lo contrario crear una nueva página y reimprimir encabezados
    if (y + respRowHeight > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
        drawRespHeader();
    }
    let valx = margin;
    // Dibujar la fila de valores para Datos del Responsable PSA.
    // Establecemos explícitamente los colores de relleno y de línea antes
    // de dibujar cada celda, para evitar que se hereden valores incorrectos
    // (como un relleno negro) desde secciones previas.
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    respValues.forEach((val, idx) => {
        // Asegurar que cada celda tenga relleno blanco y borde negro
        doc.setFillColor(255);
        doc.setDrawColor(0);
        doc.rect(valx, y, respColWidths[idx], respRowHeight, 'FD');
        const wrappedVal = doc.splitTextToSize(val, respColWidths[idx] - 4);
        // Asegurar texto negro para los valores
        doc.setTextColor(0);
        doc.text(wrappedVal, valx + 2, y + respRowHeight - 2);
        valx += respColWidths[idx];
    });
    y += respRowHeight + 5;

    // --- Guardar PDF ---
    doc.save('planilla_control_vuelo.pdf');
}

// Función para exportar el formulario a un archivo de Excel (CSV)
function exportToExcel() {
    const data = [];

    // --- Recopilar datos generales del formulario ---
    data.push(['PLANILLA DE CONTROL DE VUELO - PSA']);
    data.push([]);
    data.push(['UOSP:', 'MENDOZA', 'Planilla N°:', document.getElementById('numeroPlanilla').value]);
    data.push([]);
    data.push(['Datos del Control PSA']);
    data.push(['Fecha del Control:', document.getElementById('controlDate').value, 'Responsable PSA:', document.getElementById('psaResponsible').value]);
    data.push(['Hora de inicio:', document.getElementById('startTime').value, 'Hora de finalización:', document.getElementById('endTime').value]);
    data.push(['Cantidad de Personal PSA abocado:', document.getElementById('psaPersonnelQty').value, 'Apoyo de CCTV:', document.getElementById('cctvSupport').value]);
    data.push([]);
    data.push(['Datos del Vuelo']);
    data.push(['Compañía Aérea:', document.getElementById('airline').value, 'N° de Vuelo:', document.getElementById('flightNumber').value]);
    data.push(['Matricula de la Aeronave:', document.getElementById('aircraftRegistration').value, 'N° de Posición en la Plataforma:', document.getElementById('platformPosition').value]);
    data.push(['Origen:', document.getElementById('origin').value, 'Destino:', document.getElementById('destination').value]);
    data.push(['Tipo de vuelo:', document.getElementById('flightType').value, 'Horario de Arribo o Partida:', document.getElementById('flightSchedule').value]);
    data.push([]);

    // --- Recopilar datos del Personal de Rampa ---
    data.push(['Datos del Personal de Rampa:']);
    data.push(['(1) Consignar el nombre de la Empresa – Marcar con un círculo la opción que corresponde: Sup: Supervisor Bod: Bodega Cint: Cintero Tra: Tractorista Otr: Otros']);
    data.push(['Apellido y Nombre', 'N° de DNI', 'Función']);
    const rampPersonnelRows = document.querySelectorAll('.ramp-personnel-row');
    rampPersonnelRows.forEach(row => {
        const fullName = row.querySelector('.ramp-nombre').value;
        const dni = row.querySelector('.ramp-dni').value;
        const funciones = [];
        row.querySelectorAll('.function-checkboxes input[type="checkbox"]:checked').forEach(checkbox => {
            funciones.push(checkbox.value);
        });
        if (fullName || dni) {
            data.push([fullName, dni, funciones.join(', ')]);
        }
    });
    data.push([]);

    // --- Recopilar datos del Personal de Seguridad ---
    data.push(['Datos del Personal de Seguridad']);
    data.push(['Apellido y Nombre', 'DNI', 'Empresa y Función:']);
    const securityPersonnelRowsExcel = document.querySelectorAll('.security-personnel-row');
    securityPersonnelRowsExcel.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const nombre = inputs[0]?.value || '';
        const dni = inputs[1]?.value || '';
        const empresa = inputs[2]?.value || '';
        if (nombre || dni || empresa) {
            data.push([nombre, dni, empresa]);
        }
    });
    data.push([]);

    // --- Recopilar Novedades ---
    data.push(['Novedades sobre los equipajes/cargas despachadas.']);
    const novedadesEquipajeExcel = document.getElementById('luggageNotes').value;
    data.push([novedadesEquipajeExcel]);
    data.push([]);
    data.push(['Otras Novedades']);
    const otrasNovedadesExcel = document.getElementById('otherNotes').value;
    data.push([otrasNovedadesExcel]);
    data.push([]);

    // --- Recopilar datos del Responsable PSA ---
    data.push(['Datos del Responsable PSA']);
    data.push(['Firma:', '']);
    data.push(['Aclaración:', document.getElementById('psaResponsibleClarification').value]);
    data.push(['N° Legajo:', document.getElementById('psaResponsibleLegajo').value]);

    // --- Generar y guardar el archivo Excel ---
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Planilla');
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    saveAs(new Blob([wbout], { type: 'application/octet-stream' }), 'planilla_control_vuelo.xlsx');
}