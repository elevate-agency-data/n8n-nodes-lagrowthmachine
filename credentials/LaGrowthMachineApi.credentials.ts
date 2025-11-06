import { 
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon
} from 'n8n-workflow';

export class LaGrowthMachineApi implements ICredentialType {
	name = 'laGrowthMachineApi';
	displayName = 'La Growth Machine API';
	documentationUrl = 'https://documenter.getpostman.com/view/2071164/TVCmSkH2';
  icon: Icon = 'file:icons/lagrowthmachine.svg';
	properties: INodeProperties[] = [
    {
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true
			},
			default: '',
			required: true,
			description: 'API Key for the La Growth Machine API'
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
        'Content-Type': 'application/json'
			},
		},
	};

	// The block below tells how this credential can be tested
	test: ICredentialTestRequest = {
		request: {
      method: 'GET',
			url: '=https://apiv2.lagrowthmachine.com/flow/members?apikey={{$credentials.apiKey}}',
			headers: {
        'Content-Type': 'application/json'
			}
		},
	};
}
