import type { INodeProperties } from 'n8n-workflow';

export const spotInsertionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					]
				}
			},
			"options": [
				{
					"name": "GET Api V 2 Spotinsertions",
					"value": "GET Api V 2 Spotinsertions",
					"action": "Returns the spot insertions matching the query parameters.",
					"description": "Returns the spot insertions matching the query parameters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/spotinsertions"
						}
					}
				},
				{
					"name": "POST Api V 2 Spotinsertions",
					"value": "POST Api V 2 Spotinsertions",
					"action": "Creates a new spot insertion.",
					"description": "Creates a new spot insertion.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/v2/spotinsertions"
						}
					}
				},
				{
					"name": "DELETE Api V 2 Spotinsertions",
					"value": "DELETE Api V 2 Spotinsertions",
					"action": "Deletes the spot insertion with the given ID.",
					"description": "Deletes the spot insertion with the given ID.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/v2/spotinsertions/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v2/spotinsertions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"GET Api V 2 Spotinsertions"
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
						"Spot Insertions"
					],
					"operation": [
						"GET Api V 2 Spotinsertions"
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
						"Spot Insertions"
					],
					"operation": [
						"GET Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"displayName": "Order By Id",
			"name": "orderById",
			"description": "The sort order of the list of spot insertions, based on ID. If unspecified, the spot insertions are returned in random order. If using paging to iterate through the results, sort order should be specified.",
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
						"Spot Insertions"
					],
					"operation": [
						"GET Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/spotinsertions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Broadcast Service Id",
			"name": "broadcastServiceId",
			"type": "number",
			"default": 0,
			"description": "The ID of the broadcast service for the spot insertion.",
			"routing": {
				"send": {
					"property": "broadcastServiceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"displayName": "Created Date",
			"name": "createdDate",
			"type": "string",
			"default": "",
			"description": "The date and time the spot insertion was created. Generated at creation.",
			"routing": {
				"send": {
					"property": "createdDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cue",
			"name": "cue",
			"type": "string",
			"default": "S:000_SPOT",
			"description": "The cue that triggers the spot insertion.",
			"routing": {
				"send": {
					"property": "cue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"displayName": "Customer Id",
			"name": "customerId",
			"type": "number",
			"default": 0,
			"description": "The ID of the customer who owns the spot insertion. Set to the logged-in customer at creation.",
			"routing": {
				"send": {
					"property": "customerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Duration",
			"name": "duration",
			"type": "number",
			"default": 0,
			"description": "The duration of the spot insertion.",
			"routing": {
				"send": {
					"property": "duration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Date",
			"name": "endDate",
			"type": "string",
			"default": "2020-01-31",
			"description": "The date the spot insertion ends. The time will be set to midnight Eastern Time.",
			"routing": {
				"send": {
					"property": "endDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The unique ID of the spot insertion. Generated at creation.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Program Id",
			"name": "programId",
			"type": "number",
			"default": 0,
			"description": "The ID of the program for the spot insertion.",
			"routing": {
				"send": {
					"property": "programId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Spots",
			"name": "spots",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The ordered list of spot IDs to play.",
			"routing": {
				"send": {
					"property": "spots",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Date",
			"name": "startDate",
			"type": "string",
			"default": "2020-01-31",
			"description": "The date the spot insertion can start. The time will be set to midnight Eastern Time.",
			"routing": {
				"send": {
					"property": "startDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"POST Api V 2 Spotinsertions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/v2/spotinsertions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Spot Insertions"
					],
					"operation": [
						"DELETE Api V 2 Spotinsertions"
					]
				}
			}
		},
];
