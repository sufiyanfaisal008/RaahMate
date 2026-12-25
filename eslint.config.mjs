import tseslint from 'typescript-eslint';export default [{ignores:['**/.next/**','**/out/**','dist-api/**','node_modules/**','apps/web/public/map-worker/**']},...tseslint.configs.recommended,{rules:{'@typescript-eslint/no-unused-vars':'off'}}];

