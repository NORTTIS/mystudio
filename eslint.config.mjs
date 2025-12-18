import antfu from '@antfu/eslint-config'
import nextPlugin from '@next/eslint-plugin-next'

export default antfu(
  {
    files: ['**/*.ts', '**/*.tsx'],
    typescript: true,
    react: true,
    vue: false,
    ignores: ['**/*.md', '**/*.mdx'],
    
    // --- 2. Config Stylistic (Code Convention) ---
    stylistic: {
      indent: 2,      // Tab width = 2
      quotes: 'single', // Use single quote ' '
      semi: false,
      jsx: true,
    },

    // --- 3. Custom Rules ---
    rules: {
      // 'no-console': 'warn',
      // 'react/prop-types': 'off',
      // 'react/react-in-jsx-scope': 'off',
      // // Code length: Warn if line exceeds 100 characters
      'max-len': ['warn', { code: 100, ignoreUrls: true, ignoreStrings: true }],
      // 'style/quotes': 'warn',
      // 'style/semi': 'warn',
      // 'style/no-multi-spaces': 'warn',
      // 'style/eol-last': 'warn',
      // 'style/no-trailing-spaces': 'warn',
      // 'style/member-delimiter-style': 'warn',
      // 'style/comma-dangle': 'warn',
      // 'import/first': 'warn',
      // 'node/prefer-global/process': 'off',
      // // Enforce sorting of props in components for readability
      // // 'react/jsx-sort-props': ['warn', { callbacksLast: true, shorthandFirst: true }],
    },
  },
  
  // --- 4. Integrate Next.js & Web Vitals ---
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      '@next/next': nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
    },
  },

)