import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { radioDnsDescription } from './resources/radio-dns';
import { cdDriveDescription } from './resources/cd-drive';
import { broadcastServicesDescription } from './resources/broadcast-services';
import { spotInsertionsDescription } from './resources/spot-insertions';
import { programsDescription } from './resources/programs';
import { episodesDescription } from './resources/episodes';
import { segmentsDescription } from './resources/segments';
import { piecesDescription } from './resources/pieces';
import { spotsDescription } from './resources/spots';

export class Prss implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'prss',
		name: 'N8nDevPrss',
		icon: { light: 'file:./prss.svg', dark: 'file:./prss.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'ContentDepot hosts a range of API’s that allow clients to manage, discover, and obtain content. The API spans many parts of the ContentDepot functionality including MetaPub (a.k.a. metadata distrib..',
		defaults: { name: 'prss' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevPrssApi',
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
					"name": "Radio DNS",
					"value": "Radio DNS",
					"description": "Endpoints to access the RadioDNS formatted national program information (SI and PI documents) for stations to use in middleware that is capable of scheduling and extracting the information. Station specific SI and PI documents are provided via a different mechanism."
				},
				{
					"name": "CD Drive",
					"value": "CD Drive",
					"description": "ContentDepot Drive functionality for uploading and stating content files for use in other API operations."
				},
				{
					"name": "Broadcast Services",
					"value": "Broadcast Services",
					"description": "Broadcast services can subscribe to content for multiple destinations."
				},
				{
					"name": "Spot Insertions",
					"value": "Spot Insertions",
					"description": "Spot insertions define spots to play when a cue is received."
				},
				{
					"name": "Programs",
					"value": "Programs",
					"description": "Program information including searching for existing programs or fetching a specific program. A program is a collection of episodes that are delivered by ContentDepot as a live stream or pre-recorded files."
				},
				{
					"name": "Episodes",
					"value": "Episodes",
					"description": "An episode is a specific instance of a program that will air on a specific date and time."
				},
				{
					"name": "Segments",
					"value": "Segments",
					"description": "Segments include the audio content and related information such as the in-cue and out-cue."
				},
				{
					"name": "Pieces",
					"value": "Pieces",
					"description": "Pieces define specific story or song level metadata within an episode and segment. For example, an 18 minute audio segment may be composed of multiple 2 or 3 minute pieces."
				},
				{
					"name": "Spots",
					"value": "Spots",
					"description": "A spot is an audio file that is to be inserted into streams using cues."
				}
			],
			"default": ""
		},
		...radioDnsDescription,
		...cdDriveDescription,
		...broadcastServicesDescription,
		...spotInsertionsDescription,
		...programsDescription,
		...episodesDescription,
		...segmentsDescription,
		...piecesDescription,
		...spotsDescription
		],
	};
}
