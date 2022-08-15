const Logger = require("../../system/structures/Logger");

module.exports = (node, ...data) => {
	if (process.env.DEBUG_MODE === "true") Logger.log(`MUSIC | NODE / ${node.id}`, ...data);
};
