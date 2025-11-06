import { 
	ApplicationError,
	INodeType, 
	INodeTypeDescription, 
	IExecuteFunctions, 
	NodeApiError,
  NodeConnectionTypes,
	NodeOperationError
} from 'n8n-workflow';

export class Lagrowthmachine implements INodeType {
	description: INodeTypeDescription = {
		name: 'lagrowthmachine',
		displayName: 'La Growth Machine',
		group: ['transform'],
		version: 1,
		description: 'Use the La Growth Machine API',
    defaults:{ name: 'La Growth Machine' },
		icon: 'file:lagrowthmachine.svg',
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],        
		usableAsTool: true,
		credentials: [{	name: 'laGrowthMachineApi', required: true}],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Audience', value: 'audience', description: 'Manage audiences' },
					{ name: 'Campaign', value: 'campaign', description: 'Manage campaigns' },
					{ name: 'Identity', value: 'identity', description: 'Manage identities' },
					{ name: 'Inbox', value: 'inbox', description: 'Manage inboxes' },
					{ name: 'Lead', value: 'lead', description: 'Manage leads' },
					{ name: 'Member', value: 'members', description: 'Manage members' },
					{ name: 'Website Visitor', value: 'websiteVisitor', description: 'Manage website visitors' }
			  ],
				default: 'audience',
				required: true,
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['audience'] } },
				options: [					
					{ name: 'Create Audience From LinkedIn URL', value: 'audienceFromLinkedinUrlCreatePost', action: 'Creates audience from linkedin url', description: 'Imports leads into your LGM audiences by providing a LinkedIn Regular search URL, a Sales Navigator search URL, or a LinkedIn post URL' },
					{ name: 'List Audiences', value: 'audiencesList', action: 'Lists audiences', description: 'Retrieves all your audiences' },
				],
				default: 'audienceFromLinkedinUrlCreatePost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['campaign'] } },
				options: [					
					{ name: 'Get Campaign', value: 'campaignGet', action: 'Gets campaign', description: 'Retrieves one campaign' },
					{ name: 'Get Campaign Leads Stats', value: 'campaignLeadsStatsGet', action: 'Gets campaign leads stats', description: 'Retrieves all your leads stats from one campaign' },
					{ name: 'Get Campaign Stats', value: 'campaignStatsGet', action: 'Gets campaign stats', description: 'Retrieves stats from your campaign' },
					{ name: 'Get Campaigns', value: 'campaignsGet', action: 'Gets campaigns', description: 'Retrieves all your campaigns' }
				],
				default: 'campaignGet',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['identity'] } },
				options: [					
					{ name: 'List Identities', value: 'identityList', action: 'Lists identities', description: 'Retrieves all your identities' }
				],
				default: 'identityList',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['inbox'] } },
				options: [					
					{ name: 'Create Inbox Event Webhook', value: 'inboxEventWebhookCreatePost', action: 'Creates inbox event webhook', description: 'Registers a new webhook that will receive real-time inbox events (linkedin and email messages)' },
					{ name: 'Delete Inbox Webhooks', value: 'inboxWebhookDelete', action: 'Deletes inbox webhooks', description: 'Deletes an existing inbox webhook' },
					{ name: 'List Inbox Webhooks', value: 'inboxWebhookList', action: 'Lists inbox webhooks', description: 'Lists all the inbox webhooks currently configured in your workspace' },
					{ name: 'Send A LinkedIn Message To A Lead', value: 'inboxLinkedinMessageSendPost', action: 'Sends a linkedin message to a lead', description: 'Sends a LinkedIn text or voice message to a lead via one of your connected identities' },
					{ name: 'Send An Email Message To A Lead', value: 'inboxEmailMessageSendPost', action: 'Sends an email message to a lead', description: 'Sends a custom email to a lead using one of your connected email identities' }
				],
				default: 'inboxEventWebhookCreatePost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['lead'] } },
				options: [					
					{ name: 'Create Or Update Lead', value: 'leadCreateOrUpdatePost', action: 'Creates or updates lead', description: 'Creates or updates lead' },
					{ name: 'Remove Lead From Audiences', value: 'leadRemovePost', action: 'Removes lead from audiences', description: 'Removes audiences from a lead' },
					{ name: 'Search Lead', value: 'leadSearchGet', action: 'Searches lead', description: 'Searches a lead' },
					{ name: 'Update Lead Status', value: 'leadStatusUpdatePost', action: 'Updates lead status', description: 'Updates lead status in campaign' }
				],
				default: 'leadCreateOrUpdatePost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['members'] } },
				options: [					
					{ name: 'List Members', value: 'membersList', action: 'Lists members', description: 'Lists members' }
				],
				default: 'membersList',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['websiteVisitor'] } },
				options: [					
					{ name: 'RB2B Native Webhook', value: 'websiteVisitorRB2BNativeWebhookPost', action: 'Rb2b native webhook', description: 'Sends website visitor data to la growth machine for audience segmentation' },
					{ name: 'Vector Native Webhook', value: 'websiteVisitorVectorNativeWebhookPost', action: 'Vector native webhook', description: 'Pushes data on high-intent website visitors to targeted marketing campaigns' },
					{ name: 'Warmly Native Webhook', value: 'websiteVisitorWarmlyNativeWebhookPost', action: 'Warmly native webhook', description: 'Captures prospect interaction data from platforms like linkedin for lead generation' }
				],
				default: 'websiteVisitorRB2BNativeWebhookPost',
			},
			{
				displayName: 'Audience Name for RB2B Native Webhook',
				name: 'audienceNameRB2BNativeWebhook',            
				type: 'string',
				default: 'RB2B_Website_Visitor',
        displayOptions:{ show:{ operation:['websiteVisitorRB2BNativeWebhookPost'] } },
			},	 
			{
				displayName: 'Audience Name for Vector Native Webhook',
				name: 'audienceNameVectorNativeWebhook',            
				type: 'string',
				default: 'Vector_Website_Visitors',
        displayOptions:{ show:{ operation:['websiteVisitorVectorNativeWebhookPost'] } },
			},	 
			{
				displayName: 'Audience Name for Warmly Native Webhook',
				name: 'audienceNameWarmlyNativeWebhook',            
				type: 'string',
				default: 'Warmly_Website_Visitors',
        displayOptions:{ show:{ operation:['websiteVisitorWarmlyNativeWebhookPost'] } },
			},	 
			{
				displayName: 'Campaign ID',
				name: 'campaignId',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['campaignGet', 'campaignLeadsStatsGet', 'campaignStatsGet'] } }
			},	 
			{
				displayName: 'Webhook ID',
				name: 'webhookId',            
				type: 'string',
				default: '',
        displayOptions:{ show:{ operation:['inboxWebhookDelete'] } }
			},	 
      {
        displayName: 'Query Parameters',
        name: 'queryParameters',
        type: 'collection',
        placeholder: 'Add Query Parameters',
        default:{},
        options:[
          {
            displayName: 'Company Name',
            name: 'companyName',
            description: 'Lead company name',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Company URL',
            name: 'companyUrl',
            description: 'Lead company URL',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Email',
            name: 'email',
            description: 'Will search in proEmail and persoEmail',
            type: 'string',
            placeholder: 'name@email.com',
            default: ''
          },
          {
            displayName: 'First Name',
            name: 'firstname',
            description: 'Lead first name',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Get Leads After',
            name: 'getLeadsAfter',
            description: 'Get the list of the leads after this lead ID',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Get Leads Before',
            name: 'getLeadsBefore',
            description: 'Get the list of the leads before this lead ID',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Last Name',
            name: 'lastname',
            description: 'Lead last name',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Lead ID',
            name: 'leadId',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Limit',
            name: 'limit',
            description: 'Max number of results to return',
            type: 'number',
            typeOptions: { minValue: 1, maxValue:25 },
            default: 50
          },
          {
            displayName: 'Linkedin URL',
            name: 'linkedinUrl',
            description: 'Lead linkedin URL',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Skip',
            name: 'skip',
            description: 'Number of items to skip (used to navigate pages)',
            type: 'number',
            default: 0
          }
        ]
      },
      {
        displayName: 'Request Body',
        name: 'requestBody',
        type: 'json',
	      default: '{}',
        displayOptions:{ show:{ operation:['audienceFromLinkedinUrlCreatePost', 'inboxEventWebhookCreatePost', 'inboxLinkedinMessageSendPost', 'inboxEmailMessageSendPost', 'leadCreateOrUpdatePost', 'leadRemovePost', 'leadStatusUpdatePost', 'websiteVisitorRB2BNativeWebhookPost', 'websiteVisitorVectorNativeWebhookPost', 'websiteVisitorWarmlyNativeWebhookPost'] } }
      }
		]
	};

	async execute(this: IExecuteFunctions) {
		const items = this.getInputData();
		const returnData = [];

		const credentials = await this.getCredentials('laGrowthMachineApi');    
    const { apiKey } = credentials as { apiKey: string };
    if (!apiKey) { throw new ApplicationError('Missing API Key.'); }
		
		// Traitement des opérations
		for (let i = 0; i < items.length; i++) {
			try {		        		
        		
       	const operation = this.getNodeParameter('operation', i, '') as string;		
        const resource = this.getNodeParameter('resource', i, '') as string;	
        const audienceNameRB2BNativeWebhook = this.getNodeParameter('audienceNameRB2BNativeWebhook', i, '') as string;
        const audienceNameVectorNativeWebhook = this.getNodeParameter('audienceNameVectorNativeWebhook', i, '') as string;
        const audienceNameWarmlyNativeWebhook = this.getNodeParameter('audienceNameWarmlyNativeWebhook', i, '') as string;
        const campaignId = this.getNodeParameter('campaignId', i, '') as string;
        const webhookId = this.getNodeParameter('webhookId', i, '') as string;
        const queryParameters = this.getNodeParameter('queryParameters', i, {}) as Record<string, string | number | boolean>;
        const requestBody = this.getNodeParameter('requestBody', i, '') as string;
        
        let url = 'https://apiv2.lagrowthmachine.com/flow';
      
        const queryParams = new URLSearchParams();
        Object.entries(queryParameters).forEach(([key, value]) => {
          if (value !== '') queryParams.append(decodeURIComponent(key), String(value));
        });
        
        const queryString = queryParams.toString() ? `&${queryParams.toString()}` : '';
				
				switch (resource) {
          case 'audience':			          
            switch (operation) {
              case 'audienceFromLinkedinUrlCreatePost':  
              case 'audiencesList':    
                url += `/audiences`;
                break;
            }
						break;		
          case 'campaign':			          
            switch (operation) {
              case 'campaignGet':  
                if (!campaignId) { throw new ApplicationError('Campaign ID is required'); }	
                url += `/campaigns/${campaignId}`;
                break;
              case 'campaignLeadsStatsGet':  
                if (!campaignId) { throw new ApplicationError('Campaign ID is required'); }	
                url += `/campaigns/${campaignId}/statsleads`;
                break;
              case 'campaignStatsGet':  
                if (!campaignId) { throw new ApplicationError('Campaign ID is required'); }	
                url += `/campaigns/${campaignId}/stats`;
                break;
              case 'campaignsGet':  
                url += `/campaigns`;
                break;
            }
						break;		
          case 'identity':			          
            switch (operation) {
              case 'identityList':  
                url += `/identities`;
                break;
            }
						break;
          case 'inbox':			          
            switch (operation) {
              case 'inboxEventWebhookCreatePost': 
              case 'inboxWebhookList': 
                url += `/inboxWebhooks`;
                break;
              case 'inboxWebhookDelete':  
                if (!webhookId) { throw new ApplicationError('Webhook ID is required'); }
                url += `/inboxWebhooks/${webhookId}`;
                break;
              case 'inboxLinkedinMessageSendPost':
                url += `/inbox/linkedin`;
                break;
              case 'inboxEmailMessageSendPost':
                url += `/inbox/email`;
                break;
            }
						break;
          case 'lead':			          
            switch (operation) {
              case 'leadCreateOrUpdatePost': 
                url += `/leads`;
                break;
              case 'leadRemovePost':  
                url += `/leads/removefromaudience`;
                break;
              case 'leadSearchGet':
                url += `/leads/search`;
                break;
              case 'leadStatusUpdatePost':
                url += `/leads/status`;
                break;
            }
						break;
          case 'members':			          
            switch (operation) {
              case 'membersList':  
                url += `/members`;
                break;
            }
						break;		
          case 'websiteVisitor':			          
            switch (operation) {
              case 'websiteVisitorRB2BNativeWebhookPost':  
                if (!audienceNameRB2BNativeWebhook) { throw new ApplicationError('Audience Name for RB2B Native Webhook is required'); }
                url += `/leads/visitors/rb2b/${audienceNameRB2BNativeWebhook}`;
                break;
              case 'websiteVisitorVectorNativeWebhookPost':  
                if (!audienceNameVectorNativeWebhook) { throw new ApplicationError('Audience Name for Vector Native Webhook is required'); }
                url += `/leads/visitors/vector/${audienceNameVectorNativeWebhook}`;
                break;
              case 'websiteVisitorWarmlyNativeWebhookPost':  
                if (!audienceNameWarmlyNativeWebhook) { throw new ApplicationError('Audience Name for Warmly Native Webhook is required'); }
                url += `/leads/visitors/rb2b/${audienceNameWarmlyNativeWebhook}`;
                break;
            }
						break;	
					default:
            throw new NodeOperationError(this.getNode(),`Unknown resource:${resource}`);
				}

        url += `?apikey=${apiKey}${queryString}`;

        const httpMethod: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT' =  operation.endsWith('Delete') ? 'DELETE' :
                                                                         operation.endsWith('Patch') ? 'PATCH' :
																																				 operation.endsWith('Put') ? 'PUT' :
																																				 operation.endsWith('Post') ? 'POST' : 'GET';

        let body;
        const headers = {
          'Content-Type': 'application/json'
        };

        if (!operation.includes('Delete') && ['DELETE', 'PATCH', 'POST', 'PUT'].includes(httpMethod)) {
          body = JSON.parse(requestBody);
        }

        const requestConf = {
          method: httpMethod,
          url,
          headers,
          ...(body ? { body } : {}),
        };

        console.log('url : ' + url);
        console.log('requestConf : ' + JSON.stringify(requestConf));

        const responseData = await this.helpers.httpRequest(requestConf);

        console.log('responseData : ' + responseData);

				if (typeof responseData === 'string') {
          const trimmed = responseData.trim();
          if (trimmed !== '') {
            try {
              returnData.push({ json: JSON.parse(trimmed) });
            } catch {
              returnData.push({ text: trimmed });
            }
          } else {
            returnData.push({ 'Status Code': '204 No Content' });
          }
        } else if (responseData) {
          returnData.push(responseData);
        } else {
          returnData.push({ 'Status Code': '204 No Content' });
        }        

			} catch (error) {
        throw new NodeApiError(this.getNode(), {
          message: `Error calling La Growth Machine API: ${error.message}` ,
          description: error.stack || 'No stack trace available'
        });
      }
    }
    return [this.helpers.returnJsonArray(returnData)];
  }
}