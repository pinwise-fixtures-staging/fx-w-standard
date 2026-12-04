const esbuild = require('esbuild');

/** Turns modern JavaScript into code for the given target, minified. */
const compile = (source, target = 'es2017') => esbuild.transformSync(source, { loader: 'js', target, minify: true }).code.trim();

/** Turns TypeScript into JavaScript, types removed. */
const stripTypes = (source) => esbuild.transformSync(source, { loader: 'ts' }).code.trim();

module.exports = { compile, stripTypes };
