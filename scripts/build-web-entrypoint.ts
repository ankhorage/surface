import { dirname, resolve } from 'node:path';

const sharedOptions = {
  external: [
    'react',
    'react-dom',
    'react-dom/client',
    'react/jsx-dev-runtime',
    'react/jsx-runtime',
    'react-native-web',
  ],
  format: 'esm',
  jsx: {
    development: false,
    runtime: 'automatic',
  },
  plugins: [
    {
      name: 'surface-web-platform',
      setup(build) {
        build.onResolve({ filter: /^react-native$/u }, () => ({
          path: 'react-native-web',
          external: true,
        }));
        build.onResolve({ filter: /^react-native-safe-area-context$/u }, (arguments_) =>
          arguments_.importer.endsWith('/features/app-bar/adapters/inbound/AppBar.tsx')
            ? {
                path: resolve(dirname(arguments_.importer), './SafeAreaInsetsContext.web.ts'),
              }
            : undefined,
        );
        build.onResolve({ filter: /^\.\/adapters\/inbound\/Icon\.js$/u }, (arguments_) =>
          arguments_.importer.endsWith('/features/icon/public.ts')
            ? { path: resolve(dirname(arguments_.importer), './adapters/inbound/Icon.web.tsx') }
            : undefined,
        );
        build.onResolve(
          { filter: /^(\.\.\/){4}internal\/overlay\/OverlayProvider\.js$/u },
          (arguments_) =>
            arguments_.importer.endsWith('/features/theme/adapters/inbound/ThemeProvider.tsx')
              ? {
                  path: resolve(
                    dirname(arguments_.importer),
                    '../../../../internal/overlay/OverlayProvider.web.tsx',
                  ),
                }
              : undefined,
        );
      },
    },
  ],
  sourcemap: 'external' as const,
  target: 'browser' as const,
};

const results = [
  await Bun.build({ ...sharedOptions, entrypoints: ['src/web.ts'], outdir: 'web-dist' }),
  await Bun.build({
    ...sharedOptions,
    entrypoints: ['src/features/bottom-sheet/browser.ts'],
    naming: 'bottom-sheet.js',
    outdir: 'web-dist',
  }),
];

if (results.some((result) => !result.success)) process.exit(1);
