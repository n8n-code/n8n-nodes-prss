import type { INodeProperties } from 'n8n-workflow';

export const programsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Programs"
					]
				}
			},
			"options": [
				{
					"name": "GET Api V 2 Programs Search",
					"value": "GET Api V 2 Programs Search",
					"action": "Optimized free-text search for programs using various filters.",
					"description": "Optimized free-text search for programs using various filters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/programs/search"
						}
					}
				},
				{
					"name": "GET Api V 2 Programs",
					"value": "GET Api V 2 Programs",
					"action": "Returns the program matching the given ID.",
					"description": "Returns the program matching the given ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/programs/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v2/programs/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Programs"
					],
					"operation": [
						"GET Api V 2 Programs Search"
					]
				}
			}
		},
		{
			"displayName": "Keywords",
			"name": "keywords",
			"description": "Free text search that matches against the program title or description.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keywords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Programs"
					],
					"operation": [
						"GET Api V 2 Programs Search"
					]
				}
			}
		},
		{
			"displayName": "Page Start",
			"name": "pageStart",
			"description": "The start page of the results to return. The first item is indexed at 0.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageStart",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Programs"
					],
					"operation": [
						"GET Api V 2 Programs Search"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The number of items to return. Must be between 0 and 500, inclusive.",
			"default": 500,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Programs"
					],
					"operation": [
						"GET Api V 2 Programs Search"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v2/programs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Programs"
					],
					"operation": [
						"GET Api V 2 Programs"
					]
				}
			}
		},
];
