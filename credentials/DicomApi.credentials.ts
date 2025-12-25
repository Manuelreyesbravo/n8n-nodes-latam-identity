import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class DicomApi implements ICredentialType {
	name = 'dicomApi';
	displayName = 'DICOM / Equifax API';
	documentationUrl = 'https://www.equifax.cl/';
	properties: INodeProperties[] = [
		{
			displayName: 'Usuario',
			name: 'username',
			type: 'string',
			default: '',
			description: 'Usuario de acceso Equifax/DICOM',
		},
		{
			displayName: 'Contraseña',
			name: 'password',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Contraseña de acceso',
		},
		{
			displayName: 'Código Cliente',
			name: 'clientCode',
			type: 'string',
			default: '',
			description: 'Código de cliente asignado por Equifax',
		},
		{
			displayName: 'Ambiente',
			name: 'environment',
			type: 'options',
			options: [
				{ name: 'Sandbox', value: 'sandbox' },
				{ name: 'Producción', value: 'production' },
			],
			default: 'sandbox',
		},
	];
}
