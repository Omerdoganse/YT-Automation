import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';
export default defineConfig({plugins: [motionCanvas()], server: {port: 9000, host: '127.0.0.1'}});
