import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages는 https://아이디.github.io/sscns/ 처럼 하위 경로에 배포됩니다.
const base = '/sscns/';

// 코드의 "/images/..." 경로 앞에 base를 붙여 줍니다.
const imagePath = {
    name: 'image-path',
    enforce: 'pre',
    transform(code, id) {
        if (!/\/src\/.*\.jsx$/.test(id)) return null;
        return code.replace(/(["'])\/(images|files)\//g, `$1${base}$2/`);
    },
};

export default defineConfig({ base, plugins: [imagePath, react()] });