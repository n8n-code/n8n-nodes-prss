import type { INodeProperties } from 'n8n-workflow';

export const spotsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Spots"
					]
				}
			},
			"options": [
				{
					"name": "GET Api V 2 Spots",
					"value": "GET Api V 2 Spots",
					"action": "Returns the spots matching the query parameters.",
					"description": "Returns the spots matching the query parameters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/spots"
						}
					}
				},
				{
					"name": "POST Api V 2 Spots",
					"value": "POST Api V 2 Spots",
					"action": "Creates a new spot.",
					"description": "Creates a new spot.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/v2/spots"
						}
					}
				},
				{
					"name": "DELETE Api V 2 Spots",
					"value": "DELETE Api V 2 Spots",
					"action": "Deletes the spot with the given ID.",
					"description": "Deletes the spot with the given ID.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/v2/spots/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v2/spots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spots"
					],
					"operation": [
						"GET Api V 2 Spots"
					]
				}
			}
		},
		{
			"displayName": "Page Start",
			"name": "pageStart",
			"description": "The start page of the spot to return. The first item is indexed at 0.",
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
						"Spots"
					],
					"operation": [
						"GET Api V 2 Spots"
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
						"Spots"
					],
					"operation": [
						"GET Api V 2 Spots"
					]
				}
			}
		},
		{
			"displayName": "Order By Id",
			"name": "orderById",
			"description": "The sort order of the list of spots, based on spot ID. If unspecified, the spots are returned in random order. If using paging to iterate through the results, sort order should be specified.",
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
						"Spots"
					],
					"operation": [
						"GET Api V 2 Spots"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/spots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spots"
					],
					"operation": [
						"POST Api V 2 Spots"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/spots<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spots"
					],
					"operation": [
						"POST Api V 2 Spots"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/v2/spots/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spots"
					],
					"operation": [
						"DELETE Api V 2 Spots"
					]
				}
			}
		},
];
