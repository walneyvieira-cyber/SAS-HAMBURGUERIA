import neostandard from 'neostandard'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'

export default [
  // JavaScript Standard Style (sem ponto e vírgula, aspas simples, 2 espaços),
  // já com as regras de JSX do eslint-plugin-react
  ...neostandard({
    ignores: ['dist'],
    globals: globals.browser
  }),

  {
    files: ['**/*.{js,jsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }]
    }
  }
]
