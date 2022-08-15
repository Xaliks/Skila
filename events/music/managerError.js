const Logger = require("../../system/structures/Logger");

module.exports = (...errors) => {
	Logger.error("MUSIC", ...errors);
};
