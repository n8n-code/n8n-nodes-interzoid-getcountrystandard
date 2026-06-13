import type { INodeProperties } from 'n8n-workflow';

export const countryNameStandardizationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Country Name Standardization"
					]
				}
			},
			"options": [
				{
					"name": "Getcountrystandard",
					"value": "Getcountrystandard",
					"action": "Gets country name standard",
					"description": "Gets a pre-selected country name standard for various permutations of a given country name.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getcountrystandard"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /getcountrystandard",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Country Name Standardization"
					],
					"operation": [
						"Getcountrystandard"
					]
				}
			}
		},
		{
			"displayName": "License",
			"name": "license",
			"required": true,
			"description": "Your Interzoid license API key. Register at www.interzoid.com/register",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "license",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Country Name Standardization"
					],
					"operation": [
						"Getcountrystandard"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"required": true,
			"description": "Country name from which to retrieve the standardized version",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Country Name Standardization"
					],
					"operation": [
						"Getcountrystandard"
					]
				}
			}
		},
];
