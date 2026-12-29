/** @type {import('lint-staged').Configuration} */
const config = {
	"*.{js,jsx,ts,tsx,mjs,cjs,json,jsonc,css,html,graphql,gql,astro,vue,svelte}":
		"pnpm --filter @ale0aranda/rules exec biome check --write --no-errors-on-unmatched",
};

export default config;
