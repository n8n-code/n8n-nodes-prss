import type { INodeProperties } from 'n8n-workflow';

export const segmentsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					]
				}
			},
			"options": [
				{
					"name": "GET Api V 2 Segments",
					"value": "GET Api V 2 Segments",
					"action": "Returns the segments matching the query parameters.",
					"description": "Returns the segments matching the query parameters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/segments"
						}
					}
				},
				{
					"name": "POST Api V 2 Segments",
					"value": "POST Api V 2 Segments",
					"action": "Creates a new segment.",
					"description": "Creates a new segment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/v2/segments"
						}
					}
				},
				{
					"name": "DELETE Api V 2 Segments",
					"value": "DELETE Api V 2 Segments",
					"action": "Deletes the segment with the given ID.",
					"description": "Deletes the segment with the given ID.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/v2/segments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "GET Api V 2 Segments Content",
					"value": "GET Api V 2 Segments Content",
					"action": "UNDER DEVELOPMENT - Returns the audio content segment matching the given ID.",
					"description": "UNDER DEVELOPMENT - Returns the audio content segment matching the given ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/segments/{{$parameter[\"id\"]}}/content"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v2/segments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					],
					"operation": [
						"GET Api V 2 Segments"
					]
				}
			}
		},
		{
			"displayName": "Episode Id",
			"name": "episodeId",
			"required": true,
			"description": "The ID of the episode that owns the segment.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "episodeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					],
					"operation": [
						"GET Api V 2 Segments"
					]
				}
			}
		},
		{
			"displayName": "Segment Number",
			"name": "segmentNumber",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "segmentNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					],
					"operation": [
						"GET Api V 2 Segments"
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
						"Segments"
					],
					"operation": [
						"GET Api V 2 Segments"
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
						"Segments"
					],
					"operation": [
						"GET Api V 2 Segments"
					]
				}
			}
		},
		{
			"displayName": "Order By Id",
			"name": "orderById",
			"description": "The sort order of the list of segments, based on segment ID. If unspecified, the segments are returned in random order. If using paging to iterate through the results, sort order should be specified.",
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
						"Segments"
					],
					"operation": [
						"GET Api V 2 Segments"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/segments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					],
					"operation": [
						"POST Api V 2 Segments"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/segments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					],
					"operation": [
						"POST Api V 2 Segments"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/v2/segments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					],
					"operation": [
						"DELETE Api V 2 Segments"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v2/segments/{id}/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Segments"
					],
					"operation": [
						"GET Api V 2 Segments Content"
					]
				}
			}
		},
];
