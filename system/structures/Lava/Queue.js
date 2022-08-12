class Queue extends Array {
	constructor(node) {
		super();
		this.node = node;

		this.manager.emit("queueCreate", this);
	}

	clear() {
		this.splice(0);
	}

	shuffle() {
		for (let i = this.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[this[i], this[j]] = [this[j], this[i]];
		}
	}

	get manager() {
		return this.node.manager;
	}
}

module.exports = Queue;
