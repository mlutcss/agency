import ejsPlugin from "@11ty/eleventy-plugin-ejs";
import { eleventy } from '@mlut/plugins';

export default function (config) {
	config.addPlugin(ejsPlugin, {
		_with: false,
		localsName: "it",
	});

	config.addPassthroughCopy("src/assets");
	config.addPlugin(eleventy, {
		input: 'src/assets/style/style.scss',
	});

	return {
		dir: {
			input: "src",
			output: "dist",
			includes: "_includes",
			layouts: "layouts",
			data: "_data",
		},
	};
}
