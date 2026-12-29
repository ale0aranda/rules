/** @type {import('lint-staged').Configuration} */
const config = {
	"{biome.json,commitlint.config.mjs,lint-staged.config.mjs,package.json}":
		"pnpm --filter @ale0aranda/rules exec biome check --write --no-errors-on-unmatched",
};

export default config;
