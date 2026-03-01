import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
var base = '/riji-study-calendar/';
export default defineConfig(function (_a) {
    var command = _a.command;
    return ({
        base: command === 'build' ? base : '/',
        plugins: [
            react(),
            VitePWA({
                registerType: 'autoUpdate',
                includeAssets: ['favicon.svg'],
                manifest: {
                    name: '日积 - 学习打卡日历',
                    short_name: '日积',
                    description: '记录每一步成长，收藏每一句智慧',
                    theme_color: '#8BC34A',
                    background_color: '#FAFBFA',
                    display: 'standalone',
                    start_url: base,
                    icons: [
                        {
                            src: "".concat(base, "favicon.svg"),
                            sizes: 'any',
                            type: 'image/svg+xml',
                            purpose: 'any maskable',
                        },
                    ],
                },
                workbox: {
                    globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
                },
            }),
        ],
        server: {
            port: 3000,
        },
    });
});
