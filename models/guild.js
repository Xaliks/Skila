const { model, Schema } = require("mongoose");

module.exports.schema = model(
	"Guild",
	new Schema({
		id: { required: true, type: String },
		prefix: { type: String, default: process.env.BOT_PREFIX },
	}),
);

module.exports.default = {
	prefix: process.env.BOT_PREFIX,
};
