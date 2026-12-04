import { execFileSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';

const script = fileURLToPath(
  new URL('../../scripts/prepublish.js', import.meta.url),
);

test('writes declarations for the module format of each core JS entry', () => {
  const directory = mkdtempSync(join(tmpdir(), 'react95-publish-'));
  try {
    const write = (name: string, contents: string) => {
      const file = join(directory, name);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, contents);
    };
    const root = {
      import: { types: './types/index.d.ts', default: './esm/index.mjs' },
      require: { types: './types/index.d.ts', default: './cjs/index.cjs' },
    };
    const tokens = {
      types: './types/tokens/*.d.ts',
      import: './esm/tokens/*.mjs',
      require: './cjs/tokens/*.cjs',
    };
    const style = {
      types: './types/style.d.ts',
      import: './esm/style.css',
      require: './cjs/style.css',
    };
    write(
      'package.json',
      JSON.stringify({
        name: '@react95/core',
        type: 'module',
        exports: { '.': root, './tokens/*': tokens, './style.css': style },
      }),
    );
    write('README.md', '# React95\n');
    write('dist/esm/index.mjs', 'export const Button = 1;\n');
    write('dist/cjs/index.cjs', 'exports.Button = 1;\n');
    write('dist/types/index.d.ts', 'export declare const Button: number;\n');
    write(
      'dist/types/tokens/win95.d.ts',
      'export declare const win95: string;\n',
    );
    write('dist/types/style.d.ts', 'export {};\n');

    execFileSync(process.execPath, [script, '--types'], { cwd: directory });

    const read = (file: string) =>
      readFileSync(join(directory, 'dist', file), 'utf8');
    const published = JSON.parse(read('package.json'));
    expect(published.type).toBeUndefined();
    expect(published.exports).toEqual({
      '.': {
        import: { types: './types/index.d.mts', default: './esm/index.mjs' },
        require: root.require,
      },
      './tokens/*': {
        import: { types: './types/tokens/*.d.mts', default: tokens.import },
        require: { types: tokens.types, default: tokens.require },
      },
      './style.css': style,
    });
    expect(read('types/index.d.mts')).toBe('export * from "./index.js";\n');
    expect(read('types/tokens/win95.d.mts')).toBe(
      'export * from "./win95.js";\n',
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
