import type { INodeProperties } from 'n8n-workflow';

export const broadcastServicesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Broadcast Services"
					]
				}
			},
			"options": [
				{
					"name": "GET Api V 2 Broadcastservices",
					"value": "GET Api V 2 Broadcastservices",
					"action": "Gets broadcast services matching the given criteria.",
					"description": "Gets broadcast services matching the given criteria.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/broadcastservices"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v2/broadcastservices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Broadcast Services"
					],
					"operation": [
						"GET Api V 2 Broadcastservices"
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
						"Broadcast Services"
					],
					"operation": [
						"GET Api V 2 Broadcastservices"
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
						"Broadcast Services"
					],
					"operation": [
						"GET Api V 2 Broadcastservices"
					]
				}
			}
		},
		{
			"displayName": "Order By Id",
			"name": "orderById",
			"description": "The sort order of the list of broadcast services, based on broadcast service ID. If unspecified, the broadcast services are returned in random order. If using paging to iterate through the results, sort order should be specified.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "orderById",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Broadcast Services"
					],
					"operation": [
						"GET Api V 2 Broadcastservices"
					]
				}
			}
		},
];
