describe('Prueba de llenado - Registro Mercantil Guatemala', () => {

    // ── Ignorar errores externos del sitio ──
    Cypress.on('uncaught:exception', (err) => {
        if (
            err.message.includes('ga is not defined') ||
            err.message.includes('gtag') ||
            err.message.includes('analytics') ||
            err.message.includes('is not defined')
        ) {
            return false;
        }
        return true;
    });

    // ── Datos de prueba (ficticios) ──
    const DATOS = {
        nit:               '123456789',
        primerNombre:      'Juan',
        segundoNombre:     'Carlos',
        otroNombre:        'Antonio',
        primerApellido:    'Pérez',
        segundoApellido:   'López',
        apellidoCasada:    '',
        edad:              '30',
        estadoCivil:       'Soltero',
        nacionalidad:      'GUATEMALTECA',
        profesion:         'Ingeniero en Sistemas',
        departamento:      'Guatemala',
        direccion:         'Zona 10, Ciudad de Guatemala',
        dpi:               '3456789012345',
        telefono:          '55551234',
        correo:            'juan.perez@ejemplo.com',
        nombrePropietario: 'Juan Carlos Pérez López',
        nombreComercial:   'Tech Solutions GT',
        direccionComercial:'6a Avenida 1-23, Zona 4, Guatemala',
        objeto:            'Venta de productos tecnológicos y servicios de consultoría',
        capital:           '5000',
        cargo:             'Gerente General',
        empleados:         '5',
    };

    const URL = 'https://servicios.registromercantil.gob.gt/formatoSolicitudes/Solicitudes/solicitud_inscrip_comerciante_individual_empresa';

    beforeEach(() => {
        cy.visit(URL, { failOnStatusCode: false });
        cy.wait(2000);
    });

    // ════════════════════════════════════════
    //  TEST 1 — Verificar que el formulario carga
    // ════════════════════════════════════════
    it('01 - El formulario carga correctamente', () => {

        cy.title().should('not.be.empty');

        cy.contains('SOLICITUD DE INSCRIPCIÓN DE COMERCIANTE INDIVIDUAL Y EMPRESA')
            .should('be.visible');

        cy.contains('Este formato de solicitud es GRATUITO')
            .should('be.visible');

        cy.get('#NIT').should('exist');
        cy.get('#P_NOMBRE').should('exist');

        cy.log('✅ Formulario Registro Mercantil cargado correctamente');
    });

    // ════════════════════════════════════════
    //  TEST 2 — Llenar NIT del comerciante
    // ════════════════════════════════════════
    it('02 - Llenar NIT del comerciante', () => {

        cy.get('#NIT')
            .should('be.visible')
            .clear()
            .type(DATOS.nit, { delay: 80 });

        cy.get('#NIT').should('have.value', DATOS.nit);

        cy.log('✅ NIT ingresado: ' + DATOS.nit);
    });

    // ════════════════════════════════════════
    //  TEST 3 — Llenar nombres del solicitante
    // ════════════════════════════════════════
    it('03 - Llenar nombres del solicitante', () => {

        cy.get('#P_NOMBRE').clear().type(DATOS.primerNombre,  { delay: 80 });
        cy.get('#S_NOMBRE').clear().type(DATOS.segundoNombre, { delay: 80 });
        cy.get('#O_NOMBRE').clear().type(DATOS.otroNombre,    { delay: 80 });

        cy.get('#P_NOMBRE').should('have.value', DATOS.primerNombre);
        cy.get('#S_NOMBRE').should('have.value', DATOS.segundoNombre);
        cy.get('#O_NOMBRE').should('have.value', DATOS.otroNombre);

        cy.log('✅ Nombres ingresados');
    });

    // ════════════════════════════════════════
    //  TEST 4 — Llenar apellidos
    // ════════════════════════════════════════
    it('04 - Llenar apellidos del solicitante', () => {

        cy.get('#P_APELLIDO').clear().type(DATOS.primerApellido,  { delay: 80 });
        cy.get('#S_APELLIDO').clear().type(DATOS.segundoApellido, { delay: 80 });
        cy.get('#A_CASADA').clear(); // Apellido casada — vacío

        cy.get('#P_APELLIDO').should('have.value', DATOS.primerApellido);
        cy.get('#S_APELLIDO').should('have.value', DATOS.segundoApellido);

        cy.log('✅ Apellidos ingresados');
    });

    // ════════════════════════════════════════
    //  TEST 5 — Edad, estado civil y nacionalidad
    // ════════════════════════════════════════
    it('05 - Llenar edad, estado civil y nacionalidad', () => {

        cy.get('#EDAD').clear().type(DATOS.edad, { delay: 80 });

        cy.get('#ESTADO_CIVIL')
            .should('be.visible')
            .select(DATOS.estadoCivil);

        cy.get('#NACIONALIDAD').clear().type(DATOS.nacionalidad, { delay: 80 });

        cy.get('#EDAD').should('have.value', DATOS.edad);
        cy.get('#ESTADO_CIVIL').should('have.value', DATOS.estadoCivil);
        cy.get('#NACIONALIDAD').should('have.value', DATOS.nacionalidad);

        cy.log('✅ Edad, estado civil y nacionalidad ingresados');
    });

    // ════════════════════════════════════════
    //  TEST 6 — Profesión y departamento
    // ════════════════════════════════════════
    it('06 - Llenar profesión y departamento', () => {

        cy.get('#PROFESION').clear().type(DATOS.profesion,    { delay: 80 });
        cy.get('#DEPARTAMENTO').clear().type(DATOS.departamento, { delay: 80 });

        cy.get('#PROFESION').should('have.value', DATOS.profesion);
        cy.get('#DEPARTAMENTO').should('have.value', DATOS.departamento);

        cy.log('✅ Profesión y departamento ingresados');
    });

    // ════════════════════════════════════════
    //  TEST 7 — Dirección de residencia
    // ════════════════════════════════════════
    it('07 - Llenar dirección de residencia', () => {

        cy.get('#DIRECCION')
            .clear()
            .type(DATOS.direccion, { delay: 80 });

        cy.get('#DIRECCION').should('have.value', DATOS.direccion);

        cy.log('✅ Residencia ingresada');
    });

    // ════════════════════════════════════════
    //  TEST 8 — Seleccionar DPI y llenar número
    // ════════════════════════════════════════
    it('08 - Seleccionar DPI e ingresar número', () => {

        cy.get('#DPI_PER')
            .check({ force: true })
            .should('be.checked');

        cy.get('#DPI')
            .clear()
            .type(DATOS.dpi, { delay: 80 });

        cy.get('#DPI').should('have.value', DATOS.dpi);

        cy.log('✅ DPI seleccionado e ingresado: ' + DATOS.dpi);
    });

    // ════════════════════════════════════════
    //  TEST 9 — Teléfono y correo electrónico
    // ════════════════════════════════════════
    it('09 - Llenar teléfono y correo electrónico', () => {

        cy.get('#TELEFONO')
            .clear()
            .type(DATOS.telefono, { delay: 80 });

        cy.get('#CORREO')
            .clear()
            .type(DATOS.correo, { delay: 80 });

        cy.get('#TELEFONO').should('have.value', DATOS.telefono);
        cy.get('#CORREO').should('have.value', DATOS.correo);

        cy.log('✅ Teléfono y correo ingresados');
    });

    // ════════════════════════════════════════
    //  TEST 10 — Checkboxes PIDO
    // ════════════════════════════════════════
    it('10 - Marcar checkboxes de solicitud de inscripción', () => {

        cy.get('#INSCRI_COMERCIANTE_INDIVIDUAL')
            .check({ force: true })
            .should('be.checked');

        cy.get('#INSCRI_EMPRESA')
            .check({ force: true })
            .should('be.checked');

        cy.log('✅ Checkboxes de solicitud marcados');
    });

    // ════════════════════════════════════════
    //  TEST 11 — Datos de la empresa
    // ════════════════════════════════════════
    it('11 - Llenar datos de la empresa', () => {

        cy.get('#NOMBRE_PROPIETARIO').clear().type(DATOS.nombrePropietario,  { delay: 80 });
        cy.get('#NOMBRE_COMERCIAL').clear().type(DATOS.nombreComercial,       { delay: 80 });
        cy.get('#DIRECCION_COMERCIAL').clear().type(DATOS.direccionComercial, { delay: 80 });

        cy.get('#NOMBRE_PROPIETARIO').should('have.value', DATOS.nombrePropietario);
        cy.get('#NOMBRE_COMERCIAL').should('have.value', DATOS.nombreComercial);
        cy.get('#DIRECCION_COMERCIAL').should('have.value', DATOS.direccionComercial);

        cy.log('✅ Datos de empresa ingresados');
    });

    // ════════════════════════════════════════
    //  TEST 12 — Objeto (textarea)
    // ════════════════════════════════════════
    it('12 - Llenar objeto de la empresa', () => {

        cy.get('#OBJETO')
            .should('be.visible')
            .clear()
            .type(DATOS.objeto, { delay: 50 });

        cy.get('#OBJETO').should('have.value', DATOS.objeto);

        cy.log('✅ Objeto ingresado');
    });

    // ════════════════════════════════════════
    //  TEST 13 — Capital y cargo
    // ════════════════════════════════════════
    it('13 - Llenar capital y cargo del administrador', () => {

        cy.get('#CAPITAL').clear().type(DATOS.capital, { delay: 80 });
        cy.get('#CARGO').clear().type(DATOS.cargo,     { delay: 80 });

        cy.get('#CAPITAL').should('have.value', DATOS.capital);
        cy.get('#CARGO').should('have.value', DATOS.cargo);

        cy.log('✅ Capital y cargo ingresados');
    });

    // ════════════════════════════════════════
    //  TEST 14 — Número de empleados
    // ════════════════════════════════════════
    it('14 - Llenar número de empleados', () => {

        cy.get('#CANTIDAD_EMPLEADOS')
            .clear()
            .type(DATOS.empleados, { delay: 80 });

        cy.get('#CANTIDAD_EMPLEADOS').should('have.value', DATOS.empleados);

        cy.log('✅ Número de empleados ingresado: ' + DATOS.empleados);
    });

    // ════════════════════════════════════════
    //  TEST 15 — FLUJO COMPLETO (end-to-end)
    // ════════════════════════════════════════
    it('15 - FLUJO COMPLETO: llenar todo el formulario', () => {

        cy.log('🚀 Iniciando flujo completo...');

        cy.contains('SOLICITUD DE INSCRIPCIÓN').should('be.visible');

        // NIT
        cy.get('#NIT').clear().type(DATOS.nit, { delay: 60 });

        // Nombres
        cy.get('#P_NOMBRE').clear().type(DATOS.primerNombre,  { delay: 60 });
        cy.get('#S_NOMBRE').clear().type(DATOS.segundoNombre, { delay: 60 });
        cy.get('#O_NOMBRE').clear().type(DATOS.otroNombre,    { delay: 60 });

        // Apellidos
        cy.get('#P_APELLIDO').clear().type(DATOS.primerApellido,  { delay: 60 });
        cy.get('#S_APELLIDO').clear().type(DATOS.segundoApellido, { delay: 60 });
        cy.get('#A_CASADA').clear();

        // Edad + estado civil + nacionalidad
        cy.get('#EDAD').clear().type(DATOS.edad, { delay: 60 });
        cy.get('#ESTADO_CIVIL').select(DATOS.estadoCivil);
        cy.get('#NACIONALIDAD').clear().type(DATOS.nacionalidad, { delay: 60 });

        // Profesión + Departamento
        cy.get('#PROFESION').clear().type(DATOS.profesion,      { delay: 60 });
        cy.get('#DEPARTAMENTO').clear().type(DATOS.departamento, { delay: 60 });

        // Residencia
        cy.get('#DIRECCION').clear().type(DATOS.direccion, { delay: 60 });

        // DPI
        cy.get('#DPI_PER').check({ force: true });
        cy.get('#DPI').clear().type(DATOS.dpi, { delay: 60 });

        // Teléfono y correo
        cy.get('#TELEFONO').clear().type(DATOS.telefono, { delay: 60 });
        cy.get('#CORREO').clear().type(DATOS.correo,     { delay: 60 });

        // Checkboxes PIDO
        cy.get('#INSCRI_COMERCIANTE_INDIVIDUAL').check({ force: true });
        cy.get('#INSCRI_EMPRESA').check({ force: true });

        // Datos empresa
        cy.get('#NOMBRE_PROPIETARIO').clear().type(DATOS.nombrePropietario,   { delay: 60 });
        cy.get('#NOMBRE_COMERCIAL').clear().type(DATOS.nombreComercial,        { delay: 60 });
        cy.get('#DIRECCION_COMERCIAL').clear().type(DATOS.direccionComercial,  { delay: 60 });

        // Objeto
        cy.get('#OBJETO').clear().type(DATOS.objeto, { delay: 40 });

        // Capital y cargo
        cy.get('#CAPITAL').clear().type(DATOS.capital, { delay: 60 });
        cy.get('#CARGO').clear().type(DATOS.cargo,     { delay: 60 });

        // Empleados
        cy.get('#CANTIDAD_EMPLEADOS').clear().type(DATOS.empleados, { delay: 60 });

        // ── Verificaciones finales ──
        cy.get('#NIT').should('have.value', DATOS.nit);
        cy.get('#P_NOMBRE').should('have.value', DATOS.primerNombre);
        cy.get('#P_APELLIDO').should('have.value', DATOS.primerApellido);
        cy.get('#ESTADO_CIVIL').should('have.value', DATOS.estadoCivil);
        cy.get('#DPI_PER').should('be.checked');
        cy.get('#DPI').should('have.value', DATOS.dpi);
        cy.get('#CORREO').should('have.value', DATOS.correo);
        cy.get('#INSCRI_COMERCIANTE_INDIVIDUAL').should('be.checked');
        cy.get('#INSCRI_EMPRESA').should('be.checked');
        cy.get('#NOMBRE_COMERCIAL').should('have.value', DATOS.nombreComercial);
        cy.get('#OBJETO').should('have.value', DATOS.objeto);

        cy.screenshot('registro-mercantil-formulario-completo');

        cy.log('✅ FLUJO COMPLETO EXITOSO');
    });

});