const WebSocket = require("ws");
const { Pool } = require("undici");

class Node {
	constructor(manager, options) {
		this.manager = manager;

		this.id = options.id;
		this.host = options.host;
		this.password = options.password;
		this.port = options.port || 80;
		this.reconnectInterval = options.reconnectInterval || 5000;
		this.resumeTimeout = options.resumeTimeout || 120;
		this._sendWS = options.send;

		this.stats = {
			playingPlayers: 0,
			memory: {
				reservable: 0,
				used: 0,
				free: 0,
				allocated: 0,
			},
			players: 0,
			cpu: {
				cores: 0,
				systemLoad: 0,
				lavalinkLoad: 0,
			},
			uptime: 0,
		};

		this.connected = false;
		this.socket = null;
		this.http = new Pool(`http://${this.host}:${this.port}`);

		this.manager.nodes.set(this.id, this);
		this.manager.emit("nodeCreate", this);
	}

	connect() {
		if (this.connected) return;

		this.socket = new WebSocket(`ws://${this.host}:${this.port}`, {
			headers: {
				Authorization: this.password,
				"Num-Shards": String(this.manager.options.shardCount),
				"User-Id": this.manager.options.clientId,
				"Client-Name": this.manager.options.clientName,
			},
		});

		this.socket
			.on("open", () => {
				if (this.reconnectTimeout) clearTimeout(this.reconnectTimeout);

				this.connected = true;

				this.manager.emit("nodeConnect", this);
			})
			.on("error", (error) => {
				this.manager.emit("nodeError", this, error);
			})
			.on("close", () => {
				this.manager.emit("nodeClose", this);
			})
			.on("message", (data) => {
				if (Array.isArray(data)) data = Buffer.concat(data);
				else if (data instanceof ArrayBuffer) data = Buffer.from(data);

				const payload = JSON.parse(data.toString());
				console.log(payload);
				if (!payload.op) return;

				if (payload.op === "stats") {
					delete payload.op;
					this.stats = payload;
				}

				delete payload.op;

				this.manager.emit("nodeRaw", payload);
				if (payload.guildId && this.manager.players.has(payload.guildId)) {
					this.manager.players.get(payload.guildId).emit(payload.op, payload);
				}
			});
	}

	reconnect() {
		this.reconnectTimeout = setTimeout(() => {
			this.socket.removeAllListeners();
			this.socket = null;
			this.manager.emit("nodeReconnect", this);
			this.connect();
		}, this.reconnectInterval);
	}

	_send({ data }) {
		this.socket.send(data);
	}

	request(path = "/", options = {}) {
		return this.http
			.request({
				path,
				method: "GET",
				headers: {
					Authorization: this.password,
				},
				...options,
			})
			.then((response) => response.body.json());
	}
}

module.exports = Node;
