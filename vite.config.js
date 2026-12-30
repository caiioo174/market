import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Porta fixa: o IndexedDB é separado por endereço. Mudar a porta abre um banco vazio.
export default defineConfig({ plugins: [react()], server: { port: 5173, strictPort: true, open: true } });
