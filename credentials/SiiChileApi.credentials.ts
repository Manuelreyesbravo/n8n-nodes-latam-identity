import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class SiiChileApi implements ICredentialType {
	name = 'siiChileApi';
	displayName = 'SII Chile API';
	documentationUrl = 'https://www.sii.cl/';
	properties: INodeProperties[] = [
		{
			displayName: 'RUT Empresa',
			name: 'rutEmpresa',
			type: 'string',
			default: '',
			placeholder: '76.XXX.XXX-X',
			description: 'RUT de la empresa consultante',
		},
		{
			displayName: 'Clave SII',
			name: 'claveSii',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Clave de acceso al SII',
		},
		{
			displayName: 'Certificado Digital (Base64)',
			name: 'certificate',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Certificado digital en formato Base64 (opcional)',
		},
	];
}
