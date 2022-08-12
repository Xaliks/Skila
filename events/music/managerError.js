const Logger = require("../../system/structures/Logger");

module.exports = async (...errors) => {
	Logger.error("MUSIC", ...errors);
};
