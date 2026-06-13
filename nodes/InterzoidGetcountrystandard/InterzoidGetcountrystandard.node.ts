import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { countryNameStandardizationDescription } from './resources/country-name-standardization';

export class InterzoidGetcountrystandard implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Interzoid Getcountrystandard',
                name: 'N8nDevInterzoidGetcountrystandard',
                icon: { light: 'file:./interzoid-getcountrystandard.png', dark: 'file:./interzoid-getcountrystandard.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Standardizes country names for data consistency, queries, analytics, and merging.',
                defaults: { name: 'Interzoid Getcountrystandard' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevInterzoidGetcountrystandardApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Country Name Standardization",
					"value": "Country Name Standardization",
					"description": ""
				}
			],
			"default": ""
		},
		...countryNameStandardizationDescription
                ],
        };
}
