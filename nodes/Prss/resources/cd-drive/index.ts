import type { INodeProperties } from 'n8n-workflow';

export const cdDriveDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					]
				}
			},
			"options": [
				{
					"name": "POST Api V 2 Cddrive Files Content",
					"value": "POST Api V 2 Cddrive Files Content",
					"action": "Upload a file.",
					"description": "Upload a file to the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/v2/cddrive/files/content"
						}
					}
				},
				{
					"name": "DELETE Api V 2 Cddrive Files",
					"value": "DELETE Api V 2 Cddrive Files",
					"action": "Delete a file.",
					"description": "Delete a file from the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/v2/cddrive/files/{{$parameter[\"file-id\"]}}"
						}
					}
				},
				{
					"name": "GET Api V 2 Cddrive Files",
					"value": "GET Api V 2 Cddrive Files",
					"action": "Get file information.",
					"description": "Get the information about a file in the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/cddrive/files/{{$parameter[\"file-id\"]}}"
						}
					}
				},
				{
					"name": "GET Api V 2 Cddrive Files Content",
					"value": "GET Api V 2 Cddrive Files Content",
					"action": "UNDER DEVELOPMENT - Download a file.",
					"description": "Download a file from the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/cddrive/files/{{$parameter[\"file-id\"]}}/content"
						}
					}
				},
				{
					"name": "POST Api V 2 Cddrive Folders",
					"value": "POST Api V 2 Cddrive Folders",
					"action": "Create a folder.",
					"description": "Create a new folder in the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/v2/cddrive/folders"
						}
					}
				},
				{
					"name": "DELETE Api V 2 Cddrive Folders",
					"value": "DELETE Api V 2 Cddrive Folders",
					"action": "UNDER DEVELOPMENT - Delete a folder.",
					"description": "Delete a file from the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/v2/cddrive/folders/{{$parameter[\"folder-id\"]}}"
						}
					}
				},
				{
					"name": "GET Api V 2 Cddrive Folders",
					"value": "GET Api V 2 Cddrive Folders",
					"action": "UNDER DEVELOPMENT - Get folder information.",
					"description": "Get the information about a folder in the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/cddrive/folders/{{$parameter[\"folder-id\"]}}"
						}
					}
				},
				{
					"name": "GET Api V 2 Cddrive Folders Items",
					"value": "GET Api V 2 Cddrive Folders Items",
					"action": "Get the items in the folder.",
					"description": "Get the information about a folder in the customer's private CD Drive.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v2/cddrive/folders/{{$parameter[\"folder-id\"]}}/items"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /api/v2/cddrive/files/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"POST Api V 2 Cddrive Files Content"
					]
				}
			}
		},
		{
			"displayName": "Content MD 5",
			"name": "Content-MD5",
			"description": "If present, the MD5 will be compared against the file received as a message integrity check.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Content-MD5": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"POST Api V 2 Cddrive Files Content"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/cddrive/files/content<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"POST Api V 2 Cddrive Files Content"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/v2/cddrive/files/{file-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"DELETE Api V 2 Cddrive Files"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v2/cddrive/files/{file-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"GET Api V 2 Cddrive Files"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v2/cddrive/files/{file-id}/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"GET Api V 2 Cddrive Files Content"
					]
				}
			}
		},
		{
			"displayName": "Range",
			"name": "Range",
			"description": "Can be used to limit the range of bytes retrieved. Only a single byte range in the format ```bytes={start-range}-{end-range}``` is supported.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Range": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"GET Api V 2 Cddrive Files Content"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/cddrive/folders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"POST Api V 2 Cddrive Folders"
					]
				}
			}
		},
		{
			"displayName": "POST /api/v2/cddrive/folders<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"POST Api V 2 Cddrive Folders"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/v2/cddrive/folders/{folder-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"DELETE Api V 2 Cddrive Folders"
					]
				}
			}
		},
		{
			"displayName": "Recursive",
			"name": "recursive",
			"description": "Flag to indicate if the folder should be deleted if it has items inside of it.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "recursive",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"DELETE Api V 2 Cddrive Folders"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v2/cddrive/folders/{folder-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"GET Api V 2 Cddrive Folders"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v2/cddrive/folders/{folder-id}/items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"GET Api V 2 Cddrive Folders Items"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The offset into the items to begin the response.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"GET Api V 2 Cddrive Folders Items"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of items to return in the response.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"CD Drive"
					],
					"operation": [
						"GET Api V 2 Cddrive Folders Items"
					]
				}
			}
		},
];
