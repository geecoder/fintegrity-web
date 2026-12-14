import coreWebVitals from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'

const config = [
  ...coreWebVitals,
  ...typescript,
  { ignores: ['.claude/**', '.next/**', 'node_modules/**', 'handoff/**', '.shots/**', 'next-env.d.ts', 'public/**'] },
]

export default config
