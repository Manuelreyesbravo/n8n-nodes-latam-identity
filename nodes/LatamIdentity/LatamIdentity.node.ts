import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

export class LatamIdentity implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'LATAM Identity',
		name: 'latamIdentity',
		icon: 'file:latamidentity.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["country"] + ": " + $parameter["operation"]}}',
		description: 'Validación de identidad y KYC para Latinoamérica - RUT, CURP, CUIT, DNI y más',
		defaults: {
			name: 'LATAM Identity',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'siiChileApi',
				required: false,
				displayOptions: { show: { country: ['chile'], operation: ['consultSii'] } },
			},
			{
				name: 'dicomApi',
				required: false,
				displayOptions: { show: { country: ['chile'], operation: ['checkDicom'] } },
			},
		],
		properties: [
			// ============ PAÍS ============
			{
				displayName: 'País',
				name: 'country',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: '🇨🇱 Chile', value: 'chile' },
					{ name: '🇲🇽 México', value: 'mexico' },
					{ name: '🇦🇷 Argentina', value: 'argentina' },
					{ name: '🇨🇴 Colombia', value: 'colombia' },
					{ name: '🇵🇪 Perú', value: 'peru' },
				],
				default: 'chile',
			},

			// ============ OPERACIONES CHILE ============
			{
				displayName: 'Operación',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { country: ['chile'] } },
				options: [
					{ name: 'Validar RUT', value: 'validateRut', action: 'Validar formato y dígito verificador' },
					{ name: 'Formatear RUT', value: 'formatRut', action: 'Formatear RUT con puntos y guión' },
					{ name: 'Consultar SII', value: 'consultSii', action: 'Obtener datos tributarios del SII' },
					{ name: 'Verificar DICOM', value: 'checkDicom', action: 'Consultar deuda comercial' },
				],
				default: 'validateRut',
			},

			// ============ OPERACIONES MÉXICO ============
			{
				displayName: 'Operación',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { country: ['mexico'] } },
				options: [
					{ name: 'Validar CURP', value: 'validateCurp', action: 'Validar formato CURP' },
					{ name: 'Validar RFC', value: 'validateRfc', action: 'Validar formato RFC' },
					{ name: 'Decodificar CURP', value: 'decodeCurp', action: 'Extraer datos del CURP' },
				],
				default: 'validateCurp',
			},

			// ============ OPERACIONES ARGENTINA ============
			{
				displayName: 'Operación',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { country: ['argentina'] } },
				options: [
					{ name: 'Validar CUIT/CUIL', value: 'validateCuit', action: 'Validar formato y dígito verificador' },
					{ name: 'Formatear CUIT/CUIL', value: 'formatCuit', action: 'Formatear con guiones' },
					{ name: 'Tipo de CUIT', value: 'cuitType', action: 'Identificar tipo de contribuyente' },
				],
				default: 'validateCuit',
			},

			// ============ OPERACIONES COLOMBIA ============
			{
				displayName: 'Operación',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { country: ['colombia'] } },
				options: [
					{ name: 'Validar Cédula', value: 'validateCedula', action: 'Validar número de cédula' },
					{ name: 'Validar NIT', value: 'validateNit', action: 'Validar NIT empresarial' },
				],
				default: 'validateCedula',
			},

			// ============ OPERACIONES PERÚ ============
			{
				displayName: 'Operación',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { country: ['peru'] } },
				options: [
					{ name: 'Validar DNI', value: 'validateDni', action: 'Validar formato DNI' },
					{ name: 'Validar RUC', value: 'validateRuc', action: 'Validar RUC empresarial' },
				],
				default: 'validateDni',
			},

			// ============ CAMPOS COMUNES ============
			{
				displayName: 'RUT',
				name: 'rut',
				type: 'string',
				default: '',
				placeholder: '12345678-9 o 12.345.678-9',
				displayOptions: { show: { country: ['chile'] } },
			},
			{
				displayName: 'CURP',
				name: 'curp',
				type: 'string',
				default: '',
				placeholder: 'GARC850101HDFRRL09',
				displayOptions: { show: { country: ['mexico'], operation: ['validateCurp', 'decodeCurp'] } },
			},
			{
				displayName: 'RFC',
				name: 'rfc',
				type: 'string',
				default: '',
				placeholder: 'GARC850101XXX',
				displayOptions: { show: { country: ['mexico'], operation: ['validateRfc'] } },
			},
			{
				displayName: 'CUIT/CUIL',
				name: 'cuit',
				type: 'string',
				default: '',
				placeholder: '20-12345678-9',
				displayOptions: { show: { country: ['argentina'] } },
			},
			{
				displayName: 'Cédula',
				name: 'cedula',
				type: 'string',
				default: '',
				placeholder: '1234567890',
				displayOptions: { show: { country: ['colombia'], operation: ['validateCedula'] } },
			},
			{
				displayName: 'NIT',
				name: 'nit',
				type: 'string',
				default: '',
				placeholder: '900123456-7',
				displayOptions: { show: { country: ['colombia'], operation: ['validateNit'] } },
			},
			{
				displayName: 'DNI',
				name: 'dni',
				type: 'string',
				default: '',
				placeholder: '12345678',
				displayOptions: { show: { country: ['peru'], operation: ['validateDni'] } },
			},
			{
				displayName: 'RUC',
				name: 'ruc',
				type: 'string',
				default: '',
				placeholder: '20123456789',
				displayOptions: { show: { country: ['peru'], operation: ['validateRuc'] } },
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const country = this.getNodeParameter('country', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;
				let result: any = {};

				// ============ CHILE ============
				if (country === 'chile') {
					const rut = this.getNodeParameter('rut', i) as string;

					if (operation === 'validateRut') {
						result = validateChileanRut(rut);
					} else if (operation === 'formatRut') {
						result = formatChileanRut(rut);
					} else if (operation === 'consultSii') {
						const credentials = await this.getCredentials('siiChileApi');
						result = await consultSii(this, rut, credentials);
					} else if (operation === 'checkDicom') {
						const credentials = await this.getCredentials('dicomApi');
						result = await checkDicom(this, rut, credentials);
					}
				}

				// ============ MÉXICO ============
				else if (country === 'mexico') {
					if (operation === 'validateCurp') {
						const curp = this.getNodeParameter('curp', i) as string;
						result = validateMexicanCurp(curp);
					} else if (operation === 'validateRfc') {
						const rfc = this.getNodeParameter('rfc', i) as string;
						result = validateMexicanRfc(rfc);
					} else if (operation === 'decodeCurp') {
						const curp = this.getNodeParameter('curp', i) as string;
						result = decodeMexicanCurp(curp);
					}
				}

				// ============ ARGENTINA ============
				else if (country === 'argentina') {
					const cuit = this.getNodeParameter('cuit', i) as string;

					if (operation === 'validateCuit') {
						result = validateArgentineCuit(cuit);
					} else if (operation === 'formatCuit') {
						result = formatArgentineCuit(cuit);
					} else if (operation === 'cuitType') {
						result = getArgentineCuitType(cuit);
					}
				}

				// ============ COLOMBIA ============
				else if (country === 'colombia') {
					if (operation === 'validateCedula') {
						const cedula = this.getNodeParameter('cedula', i) as string;
						result = validateColombianCedula(cedula);
					} else if (operation === 'validateNit') {
						const nit = this.getNodeParameter('nit', i) as string;
						result = validateColombianNit(nit);
					}
				}

				// ============ PERÚ ============
				else if (country === 'peru') {
					if (operation === 'validateDni') {
						const dni = this.getNodeParameter('dni', i) as string;
						result = validatePeruvianDni(dni);
					} else if (operation === 'validateRuc') {
						const ruc = this.getNodeParameter('ruc', i) as string;
						result = validatePeruvianRuc(ruc);
					}
				}

				returnData.push({ json: result });
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message } });
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}

// ============ CHILE: RUT ============
function validateChileanRut(rut: string): { valid: boolean; rut: string; formatted: string; dv: string } {
	// Limpiar RUT
	const cleaned = rut.replace(/[.\-]/g, '').toUpperCase();
	
	if (cleaned.length < 2) {
		return { valid: false, rut: cleaned, formatted: '', dv: '' };
	}

	const body = cleaned.slice(0, -1);
	const dv = cleaned.slice(-1);

	// Calcular dígito verificador
	let sum = 0;
	let multiplier = 2;

	for (let i = body.length - 1; i >= 0; i--) {
		sum += parseInt(body[i], 10) * multiplier;
		multiplier = multiplier === 7 ? 2 : multiplier + 1;
	}

	const expectedDv = 11 - (sum % 11);
	let calculatedDv: string;

	if (expectedDv === 11) calculatedDv = '0';
	else if (expectedDv === 10) calculatedDv = 'K';
	else calculatedDv = expectedDv.toString();

	const valid = dv === calculatedDv;

	// Formatear
	const formatted = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '-' + dv;

	return { valid, rut: cleaned, formatted, dv };
}

function formatChileanRut(rut: string): { original: string; formatted: string; clean: string } {
	const cleaned = rut.replace(/[.\-]/g, '').toUpperCase();
	const body = cleaned.slice(0, -1);
	const dv = cleaned.slice(-1);
	const formatted = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '-' + dv;

	return { original: rut, formatted, clean: cleaned };
}

async function consultSii(ctx: IExecuteFunctions, rut: string, credentials: any): Promise<any> {
	const cleaned = rut.replace(/[.\-]/g, '').toUpperCase();
	
	// Nota: Esta es una implementación de ejemplo
	// El SII requiere autenticación especial y scraping
	return {
		rut: cleaned,
		message: 'Consulta SII requiere integración específica',
		note: 'Usar API oficial del SII o servicio intermediario',
	};
}

async function checkDicom(ctx: IExecuteFunctions, rut: string, credentials: any): Promise<any> {
	const cleaned = rut.replace(/[.\-]/g, '').toUpperCase();
	
	// Nota: DICOM/Equifax requiere contrato comercial
	return {
		rut: cleaned,
		message: 'Consulta DICOM requiere contrato con Equifax',
		note: 'Configurar credenciales DICOM para consultas reales',
	};
}

// ============ MÉXICO: CURP y RFC ============
function validateMexicanCurp(curp: string): { valid: boolean; curp: string; errors: string[] } {
	const cleaned = curp.toUpperCase().trim();
	const errors: string[] = [];

	// CURP tiene 18 caracteres
	if (cleaned.length !== 18) {
		errors.push('CURP debe tener 18 caracteres');
	}

	// Patrón CURP
	const pattern = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;
	if (!pattern.test(cleaned)) {
		errors.push('Formato CURP inválido');
	}

	return { valid: errors.length === 0, curp: cleaned, errors };
}

function validateMexicanRfc(rfc: string): { valid: boolean; rfc: string; type: string; errors: string[] } {
	const cleaned = rfc.toUpperCase().trim();
	const errors: string[] = [];
	let type = '';

	// RFC persona física: 13 caracteres, moral: 12 caracteres
	if (cleaned.length === 13) {
		type = 'persona_fisica';
		const pattern = /^[A-Z]{4}\d{6}[A-Z0-9]{3}$/;
		if (!pattern.test(cleaned)) {
			errors.push('Formato RFC persona física inválido');
		}
	} else if (cleaned.length === 12) {
		type = 'persona_moral';
		const pattern = /^[A-Z]{3}\d{6}[A-Z0-9]{3}$/;
		if (!pattern.test(cleaned)) {
			errors.push('Formato RFC persona moral inválido');
		}
	} else {
		errors.push('RFC debe tener 12 o 13 caracteres');
	}

	return { valid: errors.length === 0, rfc: cleaned, type, errors };
}

function decodeMexicanCurp(curp: string): any {
	const cleaned = curp.toUpperCase().trim();

	if (cleaned.length !== 18) {
		return { error: 'CURP inválido' };
	}

	const states: { [key: string]: string } = {
		'AS': 'Aguascalientes', 'BC': 'Baja California', 'BS': 'Baja California Sur',
		'CC': 'Campeche', 'CL': 'Coahuila', 'CM': 'Colima', 'CS': 'Chiapas',
		'CH': 'Chihuahua', 'DF': 'Ciudad de México', 'DG': 'Durango',
		'GT': 'Guanajuato', 'GR': 'Guerrero', 'HG': 'Hidalgo', 'JC': 'Jalisco',
		'MC': 'Estado de México', 'MN': 'Michoacán', 'MS': 'Morelos',
		'NT': 'Nayarit', 'NL': 'Nuevo León', 'OC': 'Oaxaca', 'PL': 'Puebla',
		'QT': 'Querétaro', 'QR': 'Quintana Roo', 'SP': 'San Luis Potosí',
		'SL': 'Sinaloa', 'SR': 'Sonora', 'TC': 'Tabasco', 'TS': 'Tamaulipas',
		'TL': 'Tlaxcala', 'VZ': 'Veracruz', 'YN': 'Yucatán', 'ZS': 'Zacatecas',
		'NE': 'Nacido en el extranjero',
	};

	const year = parseInt(cleaned.substring(4, 6), 10);
	const month = cleaned.substring(6, 8);
	const day = cleaned.substring(8, 10);
	const gender = cleaned[10] === 'H' ? 'Masculino' : 'Femenino';
	const stateCode = cleaned.substring(11, 13);
	const state = states[stateCode] || 'Desconocido';

	// Determinar siglo
	const fullYear = year > 50 ? 1900 + year : 2000 + year;

	return {
		curp: cleaned,
		birthDate: `${fullYear}-${month}-${day}`,
		gender,
		stateCode,
		state,
		initials: cleaned.substring(0, 4),
	};
}

// ============ ARGENTINA: CUIT/CUIL ============
function validateArgentineCuit(cuit: string): { valid: boolean; cuit: string; formatted: string; type: string } {
	// Limpiar CUIT
	const cleaned = cuit.replace(/[\-]/g, '');

	if (cleaned.length !== 11 || !/^\d+$/.test(cleaned)) {
		return { valid: false, cuit: cleaned, formatted: '', type: '' };
	}

	// Calcular dígito verificador
	const multipliers = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
	let sum = 0;

	for (let i = 0; i < 10; i++) {
		sum += parseInt(cleaned[i], 10) * multipliers[i];
	}

	const remainder = sum % 11;
	let expectedDv: number;

	if (remainder === 0) expectedDv = 0;
	else if (remainder === 1) expectedDv = 9; // Caso especial
	else expectedDv = 11 - remainder;

	const actualDv = parseInt(cleaned[10], 10);
	const valid = actualDv === expectedDv;

	// Formatear
	const formatted = `${cleaned.substring(0, 2)}-${cleaned.substring(2, 10)}-${cleaned[10]}`;

	// Tipo
	const prefix = cleaned.substring(0, 2);
	let type = '';
	if (['20', '23', '24', '27'].includes(prefix)) type = 'persona_fisica';
	else if (['30', '33', '34'].includes(prefix)) type = 'persona_juridica';

	return { valid, cuit: cleaned, formatted, type };
}

function formatArgentineCuit(cuit: string): { original: string; formatted: string; clean: string } {
	const cleaned = cuit.replace(/[\-]/g, '');
	const formatted = `${cleaned.substring(0, 2)}-${cleaned.substring(2, 10)}-${cleaned[10]}`;

	return { original: cuit, formatted, clean: cleaned };
}

function getArgentineCuitType(cuit: string): { cuit: string; prefix: string; type: string; description: string } {
	const cleaned = cuit.replace(/[\-]/g, '');
	const prefix = cleaned.substring(0, 2);

	const types: { [key: string]: { type: string; description: string } } = {
		'20': { type: 'persona_fisica', description: 'Persona física masculina' },
		'23': { type: 'persona_fisica', description: 'Persona física (ambos géneros)' },
		'24': { type: 'persona_fisica', description: 'Persona física (ambos géneros)' },
		'27': { type: 'persona_fisica', description: 'Persona física femenina' },
		'30': { type: 'persona_juridica', description: 'Empresa / Sociedad' },
		'33': { type: 'persona_juridica', description: 'Empresa / Sociedad' },
		'34': { type: 'persona_juridica', description: 'Empresa / Sociedad' },
	};

	const info = types[prefix] || { type: 'desconocido', description: 'Tipo desconocido' };

	return { cuit: cleaned, prefix, ...info };
}

// ============ COLOMBIA: Cédula y NIT ============
function validateColombianCedula(cedula: string): { valid: boolean; cedula: string; errors: string[] } {
	const cleaned = cedula.replace(/\D/g, '');
	const errors: string[] = [];

	// Cédula colombiana tiene entre 6 y 10 dígitos
	if (cleaned.length < 6 || cleaned.length > 10) {
		errors.push('Cédula debe tener entre 6 y 10 dígitos');
	}

	return { valid: errors.length === 0, cedula: cleaned, errors };
}

function validateColombianNit(nit: string): { valid: boolean; nit: string; dv: string; errors: string[] } {
	const cleaned = nit.replace(/[\-\.]/g, '');
	const errors: string[] = [];

	// Separar número y dígito verificador
	const body = cleaned.slice(0, -1);
	const dv = cleaned.slice(-1);

	if (body.length < 8 || body.length > 9) {
		errors.push('NIT debe tener 9 o 10 dígitos incluyendo DV');
	}

	// Calcular dígito verificador
	const primes = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
	let sum = 0;

	for (let i = 0; i < body.length; i++) {
		sum += parseInt(body[body.length - 1 - i], 10) * primes[i];
	}

	const remainder = sum % 11;
	const expectedDv = remainder > 1 ? (11 - remainder).toString() : remainder.toString();

	if (dv !== expectedDv) {
		errors.push(`Dígito verificador inválido. Esperado: ${expectedDv}`);
	}

	return { valid: errors.length === 0, nit: body, dv, errors };
}

// ============ PERÚ: DNI y RUC ============
function validatePeruvianDni(dni: string): { valid: boolean; dni: string; errors: string[] } {
	const cleaned = dni.replace(/\D/g, '');
	const errors: string[] = [];

	// DNI peruano tiene 8 dígitos
	if (cleaned.length !== 8) {
		errors.push('DNI debe tener 8 dígitos');
	}

	return { valid: errors.length === 0, dni: cleaned, errors };
}

function validatePeruvianRuc(ruc: string): { valid: boolean; ruc: string; type: string; errors: string[] } {
	const cleaned = ruc.replace(/\D/g, '');
	const errors: string[] = [];
	let type = '';

	// RUC peruano tiene 11 dígitos
	if (cleaned.length !== 11) {
		errors.push('RUC debe tener 11 dígitos');
	} else {
		// Determinar tipo por primer dígito
		const firstDigit = cleaned[0];
		if (firstDigit === '1') type = 'persona_natural';
		else if (firstDigit === '2') type = 'persona_juridica';
		else if (firstDigit === '1' && cleaned[1] === '0') type = 'persona_natural_sin_negocio';

		// Validar dígito verificador
		const multipliers = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
		let sum = 0;

		for (let i = 0; i < 10; i++) {
			sum += parseInt(cleaned[i], 10) * multipliers[i];
		}

		const remainder = 11 - (sum % 11);
		let expectedDv: number;

		if (remainder === 10) expectedDv = 0;
		else if (remainder === 11) expectedDv = 1;
		else expectedDv = remainder;

		const actualDv = parseInt(cleaned[10], 10);
		if (actualDv !== expectedDv) {
			errors.push('Dígito verificador inválido');
		}
	}

	return { valid: errors.length === 0, ruc: cleaned, type, errors };
}
