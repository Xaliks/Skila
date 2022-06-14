const { model, Schema } = require("mongoose");

module.exports.schema = model(
	"Member",
	new Schema({
		id: { required: true, type: String },
		guildId: { required: true, type: String },
	}),
);

module.exports.default = {};
