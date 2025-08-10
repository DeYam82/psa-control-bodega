// Este script proporciona listas desplegables con autocompletado para
// varios campos del formulario (Responsable PSA, Compañía Aérea, Origen y Destino).
// Los valores iniciales se definen a continuación y se persisten en localStorage
// para que los usuarios puedan agregar nuevas opciones. Cada vez que el usuario
// ingresa un valor que no está en la lista, se añade automáticamente y queda
// disponible para futuras sesiones en el mismo navegador.

(() => {
  // Valores predeterminados para cada campo. Si el usuario desea añadir más
  // opciones, lo puede hacer escribiendo el valor y dejando el campo. Se guardará
  // en localStorage con la clave correspondiente.
  const defaults = {
    psaResponsible: [
      // Se inicia con una lista extensa de responsables de la PSA. El usuario puede añadir nuevos valores
      // escribiendo en el campo y dejando el input, y se guardarán en localStorage.
      [
  "Inspector BUSTAMANTE Javier",
  "Inspector MENDEZ Jose",
  "Of. Ayte. ANDRADA Gonzalo",
  "Of. Ayte. ARENAS Fabián",
  "Of. Ayte. BAGE Martin",
  "Of. Ayte. BURGOS Dalma",
  "Of. Ayte. BUSTOS Melanie",
  "Of. Ayte. CASAS Daiana",
  "Of. Ayte. CHOCOBAR Mariana",
  "Of. Ayte. GELMAN Matías",
  "Of. Ayte. GIL Paula",
  "Of. Ayte. GODOY María",
  "Of. Ayte. GONZALEZ Emilio",
  "Of. Ayte. HUAMPASO Yesica",
  "Of. Ayte. KREMER Matias",
  "Of. Ayte. LOPEZ Luca",
  "Of. Ayte. LUCERO Ana",
  "Of. Ayte. MALDONADO Emilio",
  "Of. Ayte. MARECO Katherine",
  "Of. Ayte. MARISCAL Fernando",
  "Of. Ayte. MONTAÑA Andrés",
  "Of. Ayte. MORI Sebastian",
  "Of. Ayte. OGARA Alejandro",
  "Of. Ayte. ORO Melisa",
  "Of. Ayte. PELAYTAY Ignacio",
  "Of. Ayte. QUIROZ Mariana",
  "Of. Ayte. RODRIGUEZ Malena",
  "Of. Ayte. ROMERO Agustin",
  "Of. Ayte. SANTILLAN Miguel",
  "Of. Ayte. VALDES Esteban",
  "Of. Ayte. VELAZQUEZ Lucas",
  "Of. Ayte. VIDELA Fabricio",
  "Of. Ayte. VIDELA Sofia",
  "Of. Ayte. YAÑEZ Leandro",
  "Of. Ayte. YERDE Maximiliano",
  "Of. Jefe CHACON Mariano",
  "Of. Jefe CUELLO Claudio",
  "Of. Jefe FERNANDEZ Denis",
  "Of. Jefe FUNES Oscar",
  "Of. Jefe GIAMPORTONE María",
  "Of. Jefe LUNA Pablo",
  "Of. Jefe MASNU Gustavo",
  "Of. Jefe PEREIRA Fernando",
  "Of. Jefe Pereira F",
  "Of. Jefe SCANIO Noelia",
  "Of. Jefe VALPREDA José",
  "Of. Jefe VARGAS Roberto",
  "Of. My ANDRADA Fernando",
  "Of. My GOMEZ Alicia",
  "Of. My LOPEZ Micaela",
  "Of. My LUCCA Analia",
  "Of. My MARZAL Marisa",
  "Of. My MASTRANTONIO Pablo",
  "Of. My MORAN Anabel",
  "Of. My MURANO Juan",
  "Of. My PAEZ Natalia",
  "Of. My PEÑA Javier",
  "Of. My QUINTAL Horacio",
  "Of. My SANCHEZ Rodrigo",
  "Of. My SANCHEZ Maria",
  "Of. My TORRES Eduardo",
  "Of. My VALLADARES Damian",
  "Of. My VAZQUEZ María",
  "Of. My VILLA Marcos",
  "Of. Ppal. ACOSTA Julieta",
  "Of. Ppal. ALESANDRO Cristian",
  "Of. Ppal. ALVAREZ Cristian",
  "Of. Ppal. ANGELOFF Leonardo",
  "Of. Ppal. ARAYA Ignacio",
  "Of. Ppal. ASENSIO Joaquin",
  "Of. Ppal. AYOSA Walter",
  "Of. Ppal. CARRION Alejandra",
  "Of. Ppal. CHACON Ignacio",
  "Of. Ppal. CORREA Pablo",
  "Of. Ppal. CORREA Cristian",
  "Of. Ppal. ENCINAS Erika",
  "Of. Ppal. FARIAS Lourdes",
  "Of. Ppal. FERNANDEZ Carlos",
  "Of. Ppal. FERNANDEZ Martin",
  "Of. Ppal. FIDANI Florencia",
  "Of. Ppal. FORTUNA Gianina",
  "Of. Ppal. FUCCI Maria",
  "Of. Ppal. GOMEZ Micaela",
  "Of. Ppal. GONZALEZ Cesar",
  "Of. Ppal. GUEVARA Rita",
  "Of. Ppal. LOPEZ Nahuel",
  "Of. Ppal. LUJAN Rodrigo",
  "Of. Ppal. MALDONADO Ernesto",
  "Of. Ppal. MANRIQUE Joel",
  "Of. Ppal. MARON Jair",
  "Of. Ppal. MENDEZ Eliana",
  "Of. Ppal. MIRANDA María",
  "Of. Ppal. MONTERO Pablo",
  "Of. Ppal. MORETTA Gianmarco",
  "Of. Ppal. MUR María",
  "Of. Ppal. MURILLO María",
  "Of. Ppal. NUÑEZ Rodrigo",
  "Of. Ppal. Nuñez R",
  "Of. Ppal. OLLOCCO Camila",
  "Of. Ppal. PARENZUELA Ariel",
  "Of. Ppal. PASCUAL Mariano",
  "Of. Ppal. PORTALURI Carlos",
  "Of. Ppal. RICARTE Natalia",
  "Of. Ppal. ROTELLINI Federico",
  "Of. Ppal. RUBIO Martin",
  "Of. Ppal. SEBASTIANELLI Antonella",
  "Of. Ppal. TELLEZ Leandro",
  "Of. Ppal. TOLEDO Gonzalo",
  "Of. Ppal. VELASCO Claudio",
  "Of. Ppal. VILLA Rodrigo",
  "Sub Inspector ACOSTA Luis",
  "Subinspector ENRIQUEZ Javier",
  "Subinspector GOMEZ Fernando",
  "Subinspector MENENDEZ Maria",
  "Subinspector VASCONCELLOS Claudio"
]

    ],
    airline: [
      'Aerolíneas Argentinas',
      'Air Canada',
      'Air Europa',
      'Air France',
      'American Airlines',
      'Arajet',
      'Avianca',
      'Boliviana de Aviación',
      'British Airways',
      'Copa Airlines',
      'Delta Air Lines',
      'Emirates',
      'Ethiopian Airlines',
      'Flybondi',
      'GOL Linhas Aéreas',
      'Iberia',
      'ITA Airways',
      'JetSmart',
      'KLM',
      'LATAM Airlines',
      'Lufthansa',
      'Paranair',
      'Qatar Airways',
      'Sky Airline',
      'Swiss International Air Lines',
      'Turkish Airlines',
      'United Airlines',
      'WORLD2FLY',
      'Norwegian Air'
    ],
    origin: [],
    destination: []
  };

  // Lista de ubicaciones utilizada tanto para Origen como Destino. Para evitar
  // duplicar datos, se crea una sola lista y luego se asigna a ambos campos.
  const locations = [
    'Buenos Aires / Aeroparque - Jorge Newbery (AEP)',
    'Buenos Aires / Ezeiza - Ministro Pistarini (EZE)',
    'Bahía Blanca - Comandante Espora (BHI)',
    'Bariloche - Teniente Luis Candelaria (BRC)',
    'Catamarca - Coronel Felipe Varela (CTC)',
    'Chapelco - Aviador Carlos Campos (CPC)',
    'Comodoro Rivadavia - General Enrique Mosconi (CRD)',
    'Córdoba - Ingeniero Ambrosio Taravella (COR)',
    'Corrientes - Doctor Fernando Piragine Niveyro (CNQ)',
    'El Calafate - Comandante Armando Tola (FTE)',
    'Esquel - Brigadier General Antonio Parodi (EQS)',
    'Formosa - El Pucú (FMA)',
    'Jujuy - Gobernador Horacio Guzmán (JUJ)',
    'La Rioja - Capitán Vicente Almandos Almonacid (IRJ)',
    'Mar del Plata - Astor Piazzolla (MDQ)',
    'Mendoza - Gobernador Francisco Gabrielli (MDZ)',
    'Neuquén - Presidente Perón (NQN)',
    'Paraná - General Justo José de Urquiza (PRA)',
    'Posadas - Libertador General San Martín (PSS)',
    'Puerto Iguazú - Cataratas del Iguazú (IGR)',
    'Puerto Madryn - El Tehuelche (PMY)',
    'Resistencia - Aeropuerto Internacional de Resistencia (RES)',
    'Río Gallegos - Piloto Civil Norberto Fernández (RGL)',
    'Río Grande - Gobernador Ramón Trejo Noel (RGA)',
    'Rosario - Islas Malvinas (ROS)',
    'Salta - Martín Miguel de Güemes (SLA)',
    'San Juan - Domingo Faustino Sarmiento (UAQ)',
    'San Luis - Brigadier Mayor César Raúl Ojeda (LUQ)',
    'San Rafael - Suboficial Ayudante Santiago Germano (AFA)',
    'Santa Fe - Sauce Viejo (SFN)',
    'Santa Rosa - Aeropuerto de Santa Rosa (RSA)',
    'Santiago del Estero - Vicecomodoro Ángel de la Paz Aragonés (SDE)',
    'Termas de Río Hondo - Aeropuerto Internacional (RHD)',
    'Trelew - Almirante Marcos A. Zar (REL)',
    'Tucumán - Teniente General Benjamín Matienzo (TUC)',
    'Ushuaia - Malvinas Argentinas (USH)',
    'Viedma - Gobernador Edgardo Castello (VDM)',
    'Addis Ababa - Bole International Airport (ADD)',
    'Amsterdam - Schiphol (AMS)',
    'Asunción - Silvio Pettirossi (ASU)',
    'Atlanta - Hartsfield-Jackson (ATL)',
    'Bogotá - El Dorado (BOG)',
    'Brasilia - Presidente Juscelino Kubitschek (BSB)',
    'Cancún - Aeropuerto Internacional de Cancún (CUN)',
    'Caracas - Simón Bolívar (CCS)',
    'Ciudad de México - Benito Juárez (MEX)',
    'Ciudad de Panamá - Tocumen (PTY)',
    'Dallas/Fort Worth - Aeropuerto Internacional (DFW)',
    'Doha - Hamad International Airport (DOH)',
    'Dubai - Aeropuerto Internacional de Dubái (DXB)',
    'Florianópolis - Hercílio Luz (FLN)',
    'Frankfurt - Aeropuerto de Fráncfort del Meno (FRA)',
    'Guayaquil - José Joaquín de Olmedo (GYE)',
    'Houston - George Bush Intercontinental (IAH)',
    'La Habana - José Martí (HAV)',
    'Lima - Jorge Chávez (LIM)',
    'Lisboa - Humberto Delgado (LIS)',
    'Londres - Heathrow (LHR)',
    'Los Ángeles - Aeropuerto Internacional de Los Ángeles (LAX)',
    'Madrid - Adolfo Suárez Madrid-Barajas (MAD)',
    'Medellín - José María Córdova (MDE)',
    'Miami - Aeropuerto Internacional de Miami (MIA)',
    'Montevideo - Carrasco (MVD)',
    'Nueva York - John F. Kennedy (JFK)',
    'París - Charles de Gaulle (CDG)',
    'Porto Alegre - Salgado Filho (POA)',
    'Punta Cana - Aeropuerto Internacional de Punta Cana (PUJ)',
    'Quito - Mariscal Sucre (UIO)',
    'Río de Janeiro - Galeão (GIG)',
    'Roma - Fiumicino (FCO)',
    'Salvador de Bahía - Deputado Luís Eduardo Magalhães (SSA)',
    'Santa Cruz de la Sierra - Viru Viru (VVI)',
    'Santiago de Chile - Arturo Merino Benítez (SCL)',
    'São Paulo - Guarulhos (GRU)',
    'Toronto - Pearson (YYZ)',
    'Zúrich - Aeropuerto de Zúrich (ZRH)'
  ];
  // Asignar la misma lista a origen y destino
  defaults.origin = locations.slice();
  defaults.destination = locations.slice();

  /**
   * Actualiza el elemento datalist con las opciones proporcionadas.
   * @param {HTMLDataListElement} datalist El datalist a actualizar
   * @param {string[]} options Array de valores a cargar
   */
  function updateDatalist(datalist, options) {
    datalist.innerHTML = '';
    options.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item;
      datalist.appendChild(opt);
    });
  }

  /**
   * Inicializa el autocompletado en un campo concreto. Carga los datos desde
   * localStorage (si los hay) y los combina con los valores por defecto. Crea
   * un datalist asociado al input y registra un evento para añadir nuevas
   * opciones automáticamente.
   * @param {string} fieldId ID del campo de formulario
   */
  function initAutocomplete(fieldId) {
    const storageKey = 'list_' + fieldId;
    let options;
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
      const defs = defaults[fieldId] || [];
      if (Array.isArray(stored)) {
        // Fusionar valores almacenados con los predeterminados, eliminando duplicados
        options = Array.from(new Set([...defs, ...stored]));
        // Guardar la fusión de vuelta en localStorage para que nuevas opciones aparezcan
        localStorage.setItem(storageKey, JSON.stringify(options));
      } else {
        options = defs.slice();
        localStorage.setItem(storageKey, JSON.stringify(options));
      }
    } catch (e) {
      // Si no puede parsear, inicializar con los predeterminados
      options = (defaults[fieldId] || []).slice();
      localStorage.setItem(storageKey, JSON.stringify(options));
    }
    const input = document.getElementById(fieldId);
    if (!input) return;
    const listId = fieldId + 'List';
    let datalist = document.getElementById(listId);
    if (!datalist) {
      datalist = document.createElement('datalist');
      datalist.id = listId;
      document.body.appendChild(datalist);
      input.setAttribute('list', listId);
    }
    updateDatalist(datalist, options);
    // Registrar evento para agregar nuevas opciones
    input.addEventListener('change', () => {
      const val = input.value.trim();
      if (val && !options.includes(val)) {
        options.push(val);
        localStorage.setItem(storageKey, JSON.stringify(options));
        updateDatalist(datalist, options);
      }
    });
  }

  // Esperar a que cargue el DOM para inicializar los campos
  document.addEventListener('DOMContentLoaded', () => {
    ['psaResponsible', 'airline', 'origin', 'destination'].forEach(initAutocomplete);
  });
})();