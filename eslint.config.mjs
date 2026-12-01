import createConfig from '@juuso.piikkila/eslint-config-typescript';

export default createConfig(
    {
        ignores: [
            'coverage/',
        ],
    },
    {
        rules: {
            'no-console': 'off',
            'canonical/filename-match-exported': 'off',
            'unicorn/no-array-reduce': 'off',
            'no-implicit-coercion': 'off',
            '@stylistic/line-comment-position': 'off',
            'no-inline-comments': 'off',
        },
    },
    {
        files: ['template/*.ts'],
        rules: {
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': 'off',
        },
    },
);
