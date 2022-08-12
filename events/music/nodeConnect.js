const Logger = require("../../system/structures/Logger");

module.exports = async (node) => {
	Logger.log("MUSIC | NODE", `Нода ${Logger.color([36, 39])(node.id)} подключена!`);
};
