const { fetch } = require("undici");
const shuffleArray = require("./shuffleArray");

module.exports = async (urls) => {
	shuffleArray(urls);
	let req;

	for (const [url, path] of urls) {
		req = await fetch(url)
			.then((data) => data.json())
			.catch(() => null);
		if (!req) continue;

		path.split(".").forEach((path) => {
			req = req[path];
		});

		break;
	}

	return req;
};
