/**
 * ESLint flat config. Extends the `@wordpress/scripts` default config.
 */

/**
 * WordPress dependencies
 */
import defaultConfig from '@wordpress/scripts/config/eslint.config.cjs';

export default [
	{
		ignores: [
			'artifacts/**',
			'build/**',
			'dist/**',
			'node_modules/**',
			'release/**',
			'vendor/**',
		],
	},
	...defaultConfig,
	{
		files: [ 'src/**/*.js' ],
		languageOptions: {
			globals: {
				// Localized by inc/plugin.php.
				tenupIscVars: 'readonly',
				tenupIscAdminVars: 'readonly',
				// Browser and WordPress globals.
				jQuery: 'readonly',
				Node: 'readonly',
			},
		},
		settings: {
			// Provided by WordPress at runtime (the build marks them as externals).
			'import/core-modules': [
				'@wordpress/block-editor',
				'@wordpress/components',
				'@wordpress/element',
				'@wordpress/hooks',
				'@wordpress/i18n',
				'@wordpress/keycodes',
				'@wordpress/rich-text',
			],
		},
	},
];
