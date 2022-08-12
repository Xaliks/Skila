const Logger = require("../../system/structures/Logger");

module.exports = async (node, ...errors) => {
	Logger.error(`MUSIC | NODE | ${node.id}`, ...errors);
};
