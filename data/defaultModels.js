const { botPrefix } = require("../config.json");

module.exports = {
	Guild: {
		prefix: botPrefix,
		disabledCommands: [],
		disabledCategories: [],
	},
	Member: {},
};
