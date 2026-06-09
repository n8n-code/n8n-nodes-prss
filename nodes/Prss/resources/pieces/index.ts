import type { INodeProperties } from 'n8n-workflow';

export const piecesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					]
				}
			},
			"options": [
				{
					"name": "GET Api V 2 Pieces",
					"value": "GET Api V 2 Pieces",
					"action": "Returns the pieces matching the query parameters.",
					"description": "Returns the pieces matching the query parameters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/pieces"
						}
					}
				},
				{
					"name": "POST Api V 2 Pieces",
					"value": "POST Api V 2 Pieces",
					"action": "Create a new piece.",
					"description": "Create a new piece.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/v2/pieces"
						}
					}
				},
				{
					"name": "DELETE Api V 2 Pieces",
					"value": "DELETE Api V 2 Pieces",
					"action": "Deletes the piece with the given ID.",
					"description": "Deletes the piece with the given ID.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/v2/pieces/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v2/pieces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"GET Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Episode Id",
			"name": "episodeId",
			"required": true,
			"description": "The ID of the episode that owns the piece.",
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
						"Pieces"
					],
					"operation": [
						"GET Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/pieces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Contributor",
			"name": "contributor",
			"type": "string",
			"default": "",
			"description": "The artist or contributor name.",
			"routing": {
				"send": {
					"property": "contributor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Created Date",
			"name": "createdDate",
			"type": "string",
			"default": "",
			"description": "The date the piece was created. Generated at creation.",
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
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The short description of the piece.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Episode Id",
			"name": "episodeId",
			"type": "number",
			"default": 0,
			"description": "The ID of the episode that owns the piece.",
			"routing": {
				"send": {
					"property": "episodeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Full Description",
			"name": "fullDescription",
			"type": "string",
			"default": "",
			"description": "The long description of the piece.",
			"routing": {
				"send": {
					"property": "fullDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "The unique ID of the piece. Generated at creation.",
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
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Image Cd Drive Uri",
			"name": "imageCdDriveUri",
			"type": "string",
			"default": "",
			"description": "The URI to the piece image content in CD Drive. Format should be 'cddrive:id:{value}' or 'cddrive://{path}'. This property is only used on modification and is not returned.",
			"routing": {
				"send": {
					"property": "imageCdDriveUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Image File Name",
			"name": "imageFileName",
			"type": "string",
			"default": "",
			"description": "The name of the piece image file. Generated at creation.",
			"routing": {
				"send": {
					"property": "imageFileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Image File Size",
			"name": "imageFileSize",
			"type": "number",
			"default": 0,
			"description": "The size of the piece image file in bytes. Generated at creation.",
			"routing": {
				"send": {
					"property": "imageFileSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Image Original File Name",
			"name": "imageOriginalFileName",
			"type": "string",
			"default": "",
			"description": "The user's original name of the piece image file.",
			"routing": {
				"send": {
					"property": "imageOriginalFileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Last Modified Date",
			"name": "lastModifiedDate",
			"type": "string",
			"default": "",
			"description": "The date the piece was last modified/updated. Automatically updated on any write operation.",
			"routing": {
				"send": {
					"property": "lastModifiedDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relative End Time",
			"name": "relativeEndTime",
			"type": "number",
			"default": 0,
			"description": "Seconds relative to the start of the episode.",
			"routing": {
				"send": {
					"property": "relativeEndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relative Start Time",
			"name": "relativeStartTime",
			"type": "number",
			"default": 0,
			"description": "Seconds relative to the start of the episode.",
			"routing": {
				"send": {
					"property": "relativeStartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "Segment Number",
			"name": "segmentNumber",
			"type": "number",
			"default": 0,
			"description": "The number of the segment that this piece is in, starting with 1. This is an optional field but it can be used to provide more detail by linking the piece to a specific audio segment.",
			"routing": {
				"send": {
					"property": "segmentNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "The human readable title of the piece that is normally displayed on an end user's device.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"POST Api V 2 Pieces"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/v2/pieces/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pieces"
					],
					"operation": [
						"DELETE Api V 2 Pieces"
					]
				}
			}
		},
];
