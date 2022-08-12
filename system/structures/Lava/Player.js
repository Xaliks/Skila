const { EventEmitter } = require("node:events");
const Queue = require("./Queue");

class Player extends EventEmitter {
	constructor(node, options) {
		super();
		this.node = node;

		this.queue = new Queue(node);

		this.playing = false;
		this.paused = false;
		this.volume = options.volume || 100;

		this.voiceState = {};
		this.manager.emit("playerCreate", this);
	}

	get manager() {
		return this.node.manager;
	}
}

module.exports = Player;
