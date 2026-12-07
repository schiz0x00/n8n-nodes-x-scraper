const baseConfig = require('./eslint.config.js');

/** @type {import('eslint').Linter.Config[]} */
module.exports = [
	...baseConfig,
	{
		files: ['package.json'],
		rules: {
			'n8n-nodes-base/community-package-json-name-still-default': 'error',
		},
	},
];
