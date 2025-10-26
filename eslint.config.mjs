import globals from 'globals';
import pluginJs from '@eslint/js';
import securityRules from 'eslint-plugin-security';
import prettierRules from 'eslint-plugin-prettier';
// add eslint-plugin-node when their rules are updated

export default [
    { languageOptions: { globals: globals.node } },
    {
        files: ['**/*.js'],
        plugins: {
            securityRules,
            prettierRules,
        },
        rules: {
            ...pluginJs.configs.recommended.rules,
            'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
            'no-unused-vars': ['error', { vars: 'all', args: 'after-used', ignoreRestSiblings: false }],
            'no-magic-numbers': ['error', { ignore: [0, 1], ignoreArrayIndexes: true }],
            'no-multiple-empty-lines': ['error', { max: 2, maxBOF: 0, maxEOF: 1 }],
            camelcase: ['error', { properties: 'always' }],
            'no-var': ['error'],
            'prefer-const': ['error'],
            'arrow-spacing': ['error', { before: true, after: true }],
            'consistent-return': ['error'],
            'prefer-template': ['error'],
            'no-shadow': ['error'],
            'max-len': ['error', { code: 250 }],
            'object-curly-spacing': ['error', 'always'],
            'securityRules/detect-non-literal-fs-filename': 'error',
            'securityRules/detect-object-injection': 'error',
            'prettierRules/prettier': ['error', { usePrettierrc: true }],
        },
        settings: {
            'prettierRules/config': './.prettierrc.json',
        },
    },
];
