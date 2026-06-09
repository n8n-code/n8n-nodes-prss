import type { INodeProperties } from 'n8n-workflow';

export const episodesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Episodes"
					]
				}
			},
			"options": [
				{
					"name": "GET Api V 2 Episodes",
					"value": "GET Api V 2 Episodes",
					"action": "Gets episodes matching the given criteria.",
					"description": "Gets episodes matching the given criteria.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/episodes"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v2/episodes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"description": "Matches on the ID of the episode.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
					]
				}
			}
		},
		{
			"displayName": "Begin Air Date After",
			"name": "beginAirDateAfter",
			"description": "Matches on the begin air date of the episode (inclusive).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "beginAirDateAfter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
					]
				}
			}
		},
		{
			"displayName": "End Air Date Before",
			"name": "endAirDateBefore",
			"description": "Matches on the end air date of the episode (inclusive).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "endAirDateBefore",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
					]
				}
			}
		},
		{
			"displayName": "Program Id",
			"name": "programId",
			"required": true,
			"description": "Matches on the ID of the program that owns the episode.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "programId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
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
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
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
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
					]
				}
			}
		},
		{
			"displayName": "Order By Id",
			"name": "orderById",
			"description": "The sort order of the list of episodes, based on episode ID. If unspecified, the episodes are returned in random order. If using paging to iterate through the results, sort order should be specified.",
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
						"Episodes"
					],
					"operation": [
						"GET Api V 2 Episodes"
					]
				}
			}
		},
];
