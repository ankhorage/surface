import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const packageJson = (await Bun.file('package.json').json()) as {
  exports: Record<string, { 'react-native'?: string }>;
};

const componentEntrypoints = await Promise.all(
  Object.entries(packageJson.exports).flatMap(([subpath, exportDefinition]) => {
    const entrypoint = subpath.slice(2);

    return exportDefinition['react-native'] === undefined
      ? []
      : [
          (async () => {
            const browserEntrypoint = `src/${entrypoint}.browser.ts`;
            const universalEntrypoint = `src/${entrypoint}.ts`;
            const source = (await Bun.file(browserEntrypoint).exists())
              ? browserEntrypoint
              : universalEntrypoint;

            return (await Bun.file(source).exists()) ? { entrypoint, source } : undefined;
          })(),
        ];
  }),
);

const sharedContextModules = new Map([
  [
    resolve(import.meta.dir, '../src/features/layout/adapters/inbound/SafeAreaEdgesContext.js'),
    './SafeAreaEdgesContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/features/theme/adapters/inbound/ThemeRuntimeContext.js'),
    '../dist/features/theme/adapters/inbound/ThemeRuntimeContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/core/responsive/ResponsiveContext.js'),
    '../dist/core/responsive/ResponsiveContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/features/font/adapters/inbound/FontRuntimeContext.js'),
    '../dist/features/font/adapters/inbound/FontRuntimeContext.js',
  ],
  [
    resolve(
      import.meta.dir,
      '../src/features/background/adapters/inbound/GradientRendererContext.js',
    ),
    '../dist/features/background/adapters/inbound/GradientRendererContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/features/toast/composition/ToastContext.js'),
    '../dist/features/toast/composition/ToastContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/features/bottom-sheet/BottomSheetContext.js'),
    '../dist/features/bottom-sheet/BottomSheetContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/features/accordion/adapters/inbound/AccordionContext.js'),
    '../dist/features/accordion/adapters/inbound/AccordionContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/features/accordion/adapters/inbound/AccordionItemContext.js'),
    '../dist/features/accordion/adapters/inbound/AccordionItemContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/features/tabs/composition/TabsContext.js'),
    '../dist/features/tabs/composition/TabsContext.js',
  ],
  [
    resolve(import.meta.dir, '../src/internal/overlay/useOverlayStack.js'),
    '../dist/internal/overlay/useOverlayStack.js',
  ],
  [
    resolve(import.meta.dir, '../src/internal/overlay/pushEscapeLayer.js'),
    '../dist/internal/overlay/pushEscapeLayer.js',
  ],
]);

const sharedOptions = {
  external: [
    'react',
    'react-dom',
    'react-dom/client',
    'react/jsx-dev-runtime',
    'react/jsx-runtime',
    'react-native-web',
    'react-native-safe-area-context',
  ],
  format: 'esm',
  jsx: {
    development: false,
    runtime: 'automatic',
  },
  plugins: [
    createEmbeddedFontPlugin(),
    {
      name: 'surface-web-platform',
      setup(build) {
        build.onResolve({ filter: /\.js$/u }, (arguments_) => {
          const path = sharedContextModules.get(
            resolve(dirname(arguments_.importer), arguments_.path),
          );

          return path === undefined ? undefined : { path, external: true };
        });
        build.onResolve({ filter: /^react-native$/u }, () => ({
          path: 'react-native-web',
          external: true,
        }));
        build.onResolve({ filter: /^\.\/useSafeAreaPadding\.js$/u }, (arguments_) =>
          arguments_.importer.endsWith('/features/layout/adapters/inbound/View.tsx')
            ? { path: resolve(dirname(arguments_.importer), './useSafeAreaPadding.web.ts') }
            : undefined,
        );
        build.onResolve({ filter: /^\.\/adapters\/inbound\/Icon\.js$/u }, (arguments_) =>
          arguments_.importer.endsWith('/features/icon/public.ts')
            ? { path: resolve(dirname(arguments_.importer), './adapters/inbound/Icon.web.tsx') }
            : undefined,
        );
        build.onResolve(
          { filter: /^\.\/adapters\/inbound\/RuntimeFontGlyph\.js$/u },
          (arguments_) =>
            arguments_.importer.endsWith('/features/font/public.ts')
              ? {
                  path: resolve(
                    dirname(arguments_.importer),
                    './adapters/inbound/RuntimeFontGlyph.web.tsx',
                  ),
                }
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

/*** Embed TrueType fonts so published browser artifacts never resolve relative font assets. */
function createEmbeddedFontPlugin() {
  return {
    name: 'surface-web-embedded-fonts',
    setup(
      build: Parameters<
        NonNullable<Parameters<typeof Bun.build>[0]['plugins']>[number]['setup']
      >[0],
    ) {
      build.onLoad({ filter: /\.ttf$/u }, async (arguments_) => {
        const font = await readFile(arguments_.path);
        const dataUrl = `data:font/ttf;base64,${font.toString('base64')}`;
        return { contents: `export default ${JSON.stringify(dataUrl)};`, loader: 'js' as const };
      });
    },
  };
}

const results = [
  await Bun.build({
    ...sharedOptions,
    entrypoints: ['src/features/layout/adapters/inbound/SafeAreaEdgesContext.ts'],
    naming: 'SafeAreaEdgesContext.js',
    outdir: 'web-dist',
  }),
  await Bun.build({ ...sharedOptions, entrypoints: ['src/web.ts'], outdir: 'web-dist' }),
  await Bun.build({
    ...sharedOptions,
    entrypoints: ['src/features/bottom-sheet/browser.ts'],
    naming: 'bottom-sheet.js',
    outdir: 'web-dist',
  }),
  ...(await Promise.all(
    componentEntrypoints.flatMap((componentEntrypoint) =>
      componentEntrypoint === undefined
        ? []
        : [
            Bun.build({
              ...sharedOptions,
              entrypoints: [componentEntrypoint.source],
              naming: `${componentEntrypoint.entrypoint}.js`,
              outdir: 'web-dist',
            }),
          ],
    ),
  )),
];

if (results.some((result) => !result.success)) process.exit(1);
