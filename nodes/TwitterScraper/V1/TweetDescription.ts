import type { INodeProperties } from 'n8n-workflow';

export const tweetOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['tweet'],
			},
		},
		options: [
			{
				name: 'Bookmark',
				value: 'bookmark',
				description: 'Bookmark a tweet',
				action: 'Bookmark tweet',
			},
			{
				name: 'Create',
				value: 'create',
				description: 'Create, quote, or reply to a tweet',
				action: 'Create tweet',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a tweet',
				action: 'Delete tweet',
			},
			{
				name: 'Get',
				value: 'details',
				description: 'Get a tweet by ID',
				action: 'Get tweet',
			},
			{
				name: 'Get Likers',
				value: 'likers',
				description: 'Get users who liked a tweet',
				action: 'Get tweet likers',
			},
			{
				name: 'Get Replies',
				value: 'replies',
				description: 'Get replies to a tweet',
				action: 'Get tweet replies',
			},
			{
				name: 'Get Retweeters',
				value: 'retweeters',
				description: 'Get users who retweeted a tweet',
				action: 'Get tweet retweeters',
			},
			{
				name: 'History',
				value: 'history',
				description: 'Get edit history of a tweet',
				action: 'Get tweet edit history',
			},
			{
				name: 'Like',
				value: 'like',
				description: 'Like a tweet',
				action: 'Like tweet',
			},
			{
				name: 'Retweet',
				value: 'retweet',
				description: 'Retweet a tweet',
				action: 'Retweet tweet',
			},
			{
				name: 'Search',
				value: 'search',
				description: 'Search for tweets',
				action: 'Search tweets',
			},
			{
				name: 'Unbookmark',
				value: 'unbookmark',
				description: 'Unbookmark a tweet',
				action: 'Unbookmark tweet',
			},
			{
				name: 'Unlike',
				value: 'unlike',
				description: 'Unlike a tweet',
				action: 'Unlike tweet',
			},
			{
				name: 'Unretweet',
				value: 'unretweet',
				description: 'Unretweet a tweet',
				action: 'Unretweet tweet',
			},
			{
				name: 'Upload Media',
				value: 'uploadMedia',
				description: 'Upload media and return a media ID',
				action: 'Upload media',
			},
		],
		default: 'create',
	},
];

export const tweetFields: INodeProperties[] = [
	/* -------------------------------------------------------------------------- */
	/*                                tweet:create                                */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Text',
		name: 'text',
		type: 'string',
		typeOptions: {
			rows: 2,
		},
		default: '',
		required: true,
		displayOptions: {
			show: {
				operation: ['create'],
				resource: ['tweet'],
			},
		},
		description:
			'The text of the status update. URLs must be encoded. Links wrapped with the t.co shortener will affect character count',
	},
	{
		displayName: 'Options',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				operation: ['create'],
				resource: ['tweet'],
			},
		},
		options: [
			{
				displayName: 'Media ID',
				name: 'mediaId',
				type: 'string',
				default: '',
				description:
					'ID of the media to attach to the tweet (obtained from the Upload Media operation)',
			},
			{
				displayName: 'Quote Tweet ID',
				name: 'quoteId',
				type: 'string',
				default: '',
				description: 'ID of the tweet to quote',
			},
			{
				displayName: 'Reply to Tweet',
				name: 'inReplyToStatusId',
				type: 'resourceLocator',
				default: { mode: 'id', value: '' },
				description: 'The tweet being replied to',
				modes: [
					{
						displayName: 'By ID',
						name: 'id',
						type: 'string',
						validation: [],
						placeholder: 'e.g. 1187836157394112513',
						url: '',
					},
					{
						displayName: 'By URL',
						name: 'url',
						type: 'string',
						validation: [],
						placeholder: 'e.g. https://twitter.com/n8n_io/status/1187836157394112513',
						url: '',
					},
				],
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:uploadMedia                           */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Media Attachment',
		name: 'binaryPropertyName',
		type: 'string',
		default: 'data',
		required: true,
		displayOptions: {
			show: {
				operation: ['uploadMedia'],
				resource: ['tweet'],
			},
		},
		description: 'Name of the binary property containing the media to upload',
	},

	/* -------------------------------------------------------------------------- */
	/*                   tweet:details / replies / likers / retweeters            */
	/*                       bookmark / unbookmark / history                     */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Tweet',
		name: 'tweetId',
		type: 'resourceLocator',
		default: { mode: 'id', value: '' },
		required: true,
		displayOptions: {
			show: {
				operation: [
					'details',
					'replies',
					'likers',
					'retweeters',
					'bookmark',
					'unbookmark',
					'history',
				],
				resource: ['tweet'],
			},
		},
		modes: [
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				validation: [],
				placeholder: 'e.g. 1187836157394112513',
				url: '',
			},
			{
				displayName: 'By URL',
				name: 'url',
				type: 'string',
				validation: [],
				placeholder: 'e.g. https://twitter.com/n8n_io/status/1187836157394112513',
				url: '',
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:replies                                */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Options',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				operation: ['replies'],
				resource: ['tweet'],
			},
		},
		options: [
			{
				displayName: 'Sort By',
				name: 'sortBy',
				type: 'options',
				options: [
					{
						name: 'Latest',
						value: 'LATEST',
					},
					{
						name: 'Likes',
						value: 'LIKES',
					},
					{
						name: 'Relevance',
						value: 'RELEVANCE',
					},
				],
				default: 'LATEST',
				description: 'How to sort the replies',
			},
			{
				displayName: 'Cursor',
				name: 'cursor',
				type: 'string',
				default: '',
				description: 'Cursor for pagination',
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                          tweet:likers / retweeters                         */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Limit',
		name: 'limit',
		description: 'Max number of results to return',
		type: 'number',
		default: 50,
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: ['tweet'],
				operation: ['likers', 'retweeters'],
			},
		},
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:retweet                               */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Tweet',
		name: 'tweetId',
		type: 'resourceLocator',
		default: { mode: 'id', value: '' },
		required: true,
		description: 'The tweet to retweet',
		displayOptions: {
			show: {
				operation: ['retweet'],
				resource: ['tweet'],
			},
		},
		modes: [
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				validation: [],
				placeholder: 'e.g. 1187836157394112513',
				url: '',
			},
			{
				displayName: 'By URL',
				name: 'url',
				type: 'string',
				validation: [],
				placeholder: 'e.g. https://twitter.com/n8n_io/status/1187836157394112513',
				url: '',
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:like                                  */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Tweet',
		name: 'tweetId',
		type: 'resourceLocator',
		default: { mode: 'id', value: '' },
		required: true,
		description: 'The tweet to like',
		displayOptions: {
			show: {
				operation: ['like'],
				resource: ['tweet'],
			},
		},
		modes: [
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				validation: [],
				placeholder: 'e.g. 1187836157394112513',
				url: '',
			},
			{
				displayName: 'By URL',
				name: 'url',
				type: 'string',
				validation: [],
				placeholder: 'e.g. https://twitter.com/n8n_io/status/1187836157394112513',
				url: '',
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:unlike                                */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Tweet',
		name: 'tweetId',
		type: 'resourceLocator',
		default: { mode: 'id', value: '' },
		required: true,
		description: 'The tweet to unlike',
		displayOptions: {
			show: {
				operation: ['unlike'],
				resource: ['tweet'],
			},
		},
		modes: [
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				validation: [],
				placeholder: 'e.g. 1187836157394112513',
				url: '',
			},
			{
				displayName: 'By URL',
				name: 'url',
				type: 'string',
				validation: [],
				placeholder: 'e.g. https://twitter.com/n8n_io/status/1187836157394112513',
				url: '',
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:unretweet                             */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Tweet',
		name: 'tweetId',
		type: 'resourceLocator',
		default: { mode: 'id', value: '' },
		required: true,
		description: 'The tweet to unretweet',
		displayOptions: {
			show: {
				operation: ['unretweet'],
				resource: ['tweet'],
			},
		},
		modes: [
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				validation: [],
				placeholder: 'e.g. 1187836157394112513',
				url: '',
			},
			{
				displayName: 'By URL',
				name: 'url',
				type: 'string',
				validation: [],
				placeholder: 'e.g. https://twitter.com/n8n_io/status/1187836157394112513',
				url: '',
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:delete                                */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Tweet',
		name: 'tweetId',
		type: 'resourceLocator',
		default: { mode: 'id', value: '' },
		required: true,
		description: 'The tweet to delete',
		displayOptions: {
			show: {
				operation: ['delete'],
				resource: ['tweet'],
			},
		},
		modes: [
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				validation: [],
				placeholder: 'e.g. 1187836157394112513',
				url: '',
			},
			{
				displayName: 'By URL',
				name: 'url',
				type: 'string',
				validation: [],
				placeholder: 'e.g. https://twitter.com/n8n_io/status/1187836157394112513',
				url: '',
			},
		],
	},

	/* -------------------------------------------------------------------------- */
	/*                                tweet:search                                */
	/* -------------------------------------------------------------------------- */
	{
		displayName: 'Search Text',
		name: 'searchText',
		type: 'string',
		default: '',
		placeholder: 'e.g. automation',
		displayOptions: {
			show: {
				operation: ['search'],
				resource: ['tweet'],
			},
		},
		description: 'The text to search for',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		description: 'Max number of results to return',
		type: 'number',
		// eslint-disable-next-line n8n-nodes-base/node-param-default-wrong-for-limit
		default: 20,
		typeOptions: {
			minValue: 1,
		},
		displayOptions: {
			show: {
				resource: ['tweet'],
				operation: ['search'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				operation: ['search'],
				resource: ['tweet'],
			},
		},
		options: [
			{
				displayName: 'After',
				name: 'startTime',
				type: 'dateTime',
				default: '',
				description: 'Tweets before this date will not be returned',
			},
			{
				displayName: 'Before',
				name: 'endTime',
				type: 'dateTime',
				default: '',
				description: 'Tweets after this date will not be returned',
			},
			{
				displayName: 'Exclude Words',
				name: 'excludeWords',
				type: 'string',
				default: '',
				description: 'A comma-separated list of words to exclude from search',
			},
			{
				displayName: 'From Users',
				name: 'fromUsers',
				type: 'string',
				default: '',
				description: 'A comma-separated list of usernames, without the @ symbol',
			},
			{
				displayName: 'Hashtags',
				name: 'hashtags',
				type: 'string',
				default: '',
				description: 'A comma-separated list of hashtags to search, without the # symbol',
			},
			{
				displayName: 'Include Words',
				name: 'includeWords',
				type: 'string',
				default: '',
				description: 'A comma-separated list of words that must be present',
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'string',
				default: '',
				placeholder: 'e.g. en',
				description: 'Language of the tweets to search (ISO language code)',
			},
			{
				displayName: 'Mentions',
				name: 'mentions',
				type: 'string',
				default: '',
				description: 'A comma-separated list of usernames mentioned, without the @ symbol',
			},
			{
				displayName: 'Min Likes',
				name: 'minLikes',
				type: 'number',
				default: 0,
				description: 'Minimum number of likes',
			},
			{
				displayName: 'Min Replies',
				name: 'minReplies',
				type: 'number',
				default: 0,
				description: 'Minimum number of replies',
			},
			{
				displayName: 'Min Retweets',
				name: 'minRetweets',
				type: 'number',
				default: 0,
				description: 'Minimum number of retweets',
			},
			{
				displayName: 'Only Links',
				name: 'onlyLinks',
				type: 'boolean',
				default: false,
				description:
					'Whether to search only posts that contain links (media, quotes, retweets, etc.)',
			},
			{
				displayName: 'Only Original',
				name: 'onlyOriginal',
				type: 'boolean',
				default: false,
				description: 'Whether to search only original posts (no retweets/replies)',
			},
			{
				displayName: 'Only Replies',
				name: 'onlyReplies',
				type: 'boolean',
				default: false,
			},
			{
				displayName: 'Only Text',
				name: 'onlyText',
				type: 'boolean',
				default: false,
			},
			{
				displayName: 'Optional Words',
				name: 'optionalWords',
				type: 'string',
				default: '',
				description: 'A comma-separated list of optional words',
			},
			{
				displayName: 'Search Top Tweets',
				name: 'top',
				type: 'boolean',
				default: true,
				description: 'Whether to search for top (most popular) tweets instead of recent tweets',
			},
			{
				displayName: 'To Users',
				name: 'toUsers',
				type: 'string',
				default: '',
				description:
					'A comma-separated list of usernames the tweet is addressed to, without the @ symbol',
			},
		],
	},
];
