class Queue extends Array {
	constructor(node) {
		super();
		this.node = node;

		this.manager.emit("queueCreate", this);
	}

	clear() {
		this.splice(0);
	}

	get manager() {
		return this.node.manager;
	}
}

module.exports = Queue;
