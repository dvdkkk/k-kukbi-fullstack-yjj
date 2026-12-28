import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

function serveCourseHubPhpRoute(): Plugin {
  const isHubPath = (url?: string) => {
    if (!url) return false;
    const pathname = url.split('?')[0];
    return pathname === '/renew_course_unemp/ingcourse.php';
  };

  return {
    name: 'serve-course-hub-php-route',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!isHubPath(req.url)) return next();
        try {
          const templatePath = path.resolve(__dirname, 'index.html');
          const rawHtml = fs.readFileSync(templatePath, 'utf-8');
          const html = await server.transformIndexHtml(req.url!, rawHtml);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (err) {
          next(err);
        }
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!isHubPath(req.url)) return next();
        const builtIndexPath = path.resolve(__dirname, 'dist/index.html');
        if (!fs.existsSync(builtIndexPath)) return next();
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fs.readFileSync(builtIndexPath, 'utf-8'));
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), serveCourseHubPhpRoute()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          courses: path.resolve(__dirname, 'courses.html'),
          fullstack: path.resolve(__dirname, 'fullstack.html'),
          cloud: path.resolve(__dirname, 'cloud.html'),
          goodmitCloud: path.resolve(__dirname, 'goodmit-cloud.html'),
          t3qMobility: path.resolve(__dirname, 't3q-mobility.html'),
        },
      },
    },
  };
});
