const path = require('path');
const fs = require('fs-extra');

const pkg = require(path.resolve('./package.json'));
const args = require('minimist')(process.argv.slice(2));

const outDir = './dist';

function findIndexFile(dir) {
  for (const ext of ['index.cjs', 'index.mjs', 'index.js']) {
    if (fs.existsSync(path.resolve(outDir, dir, ext))) return `${dir}/${ext}`;
  }
  return dir;
}

const cjs = findIndexFile('cjs');
const esm = findIndexFile('esm');

const copyFile = file => {
  const buildPath = path.resolve(outDir, path.basename(file));

  fs.copy(file, buildPath);

  return file;
};

const createEsmDeclarations = types => {
  const declarationPath = path.resolve(outDir, types);
  const dir = path.dirname(declarationPath);
  const name = path.basename(declarationPath);
  const files = fs
    .readdirSync(dir)
    .filter(file =>
      name === '*.d.ts' ? file.endsWith('.d.ts') : file === name,
    );

  if (files.length === 0) {
    throw new Error(`No emitted declarations match ${types}`);
  }

  // Core's JavaScript entry points expose named exports.
  for (const file of files) {
    const baseName = file.slice(0, -'.d.ts'.length);
    const specifier = JSON.stringify(`./${baseName}.js`);

    fs.writeFileSync(
      path.join(dir, `${baseName}.d.mts`),
      `export * from ${specifier};\n`,
    );
  }

  return types.replace(/\.d\.ts$/, '.d.mts');
};

const createCoreExports = exports => {
  return Object.fromEntries(
    Object.entries(exports).map(([name, entry]) => {
      const { types, import: esm, require: cjs, ...conditions } = entry;
      const esmRuntime = typeof esm === 'string' ? esm : esm?.default;
      const cjsRuntime = typeof cjs === 'string' ? cjs : cjs?.default;
      const esmTypes = types ?? esm?.types;
      const cjsTypes = types ?? cjs?.types;

      if (
        !esmRuntime?.endsWith('.mjs') ||
        !cjsRuntime?.endsWith('.cjs') ||
        !esmTypes?.endsWith('.d.ts') ||
        !cjsTypes
      ) {
        return [name, entry];
      }

      return [
        name,
        {
          ...conditions,
          import: {
            types: createEsmDeclarations(esmTypes),
            default: esmRuntime,
          },
          require: { types: cjsTypes, default: cjsRuntime },
        },
      ];
    }),
  );
};

const createPackageJson = () => {
  const {
    scripts,
    devDependencies,
    'lint-staged': lintStaged,
    release,
    config,
    type,
    ...packageDataOther
  } = pkg;

  const newPackageData = {
    ...packageDataOther,
    main: cjs,
    module: esm,
    private: false,
    ...(args.types && { types: 'types/index.d.ts' }),
    ...(args.types &&
      pkg.name === '@react95/core' && {
        exports: createCoreExports(pkg.exports),
      }),
  };

  const buildPath = path.resolve(`${outDir}/package.json`);

  fs.writeFileSync(buildPath, JSON.stringify(newPackageData, null, 2), 'utf8');

  return 'package.json';
};

const run = () => {
  const distFiles = [...['README.md'].map(copyFile), createPackageJson()];

  console.log(
    `Created ${distFiles.map(file => file).join(', ')} in ${
      pkg.name
    }${outDir.replace('.', '')}`,
  );
};

run();
