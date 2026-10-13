import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],server:{port:3000,host:'127.0.0.1'},preview:{host:'127.0.0.1'},build:{rollupOptions:{output:{manualChunks(id){if(id.includes('node_modules'))return 'vendor';if(id.replaceAll('\\','/').includes('/game/')&&id.endsWith('.json'))return 'world-content';}}}}});
