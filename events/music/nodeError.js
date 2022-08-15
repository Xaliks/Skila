const Logger = require("../../system/structures/Logger");

module.exports = (node, ...errors) => {
	Logger.error(`MUSIC | NODE | ${node.id}`, ...errors);
};
