const { EventEmitter } = require("node:events");
const Node = require("./Node");
const Player = require("./Player");

class Manager extends EventEmitter {
	constructor(options) {
		super();

		this.options = options;

		this.nodes = new Map();
		this.players = new Map();

		for (const node of options.nodes) this.createNode(node);
	}

	get idealNodes() {
		return [...this.nodes.values()]
			.filter((node) => node.connected)
			.sort((a, b) => {
				const aload = a.stats.cpu ? (a.stats.cpu.systemLoad / a.stats.cpu.cores) * 100 : 0;
				const bload = b.stats.cpu ? (b.stats.cpu.systemLoad / b.stats.cpu.cores) * 100 : 0;
				return aload - bload;
			});
	}

	updateVoiceState(data) {
		if (!["VOICE_STATE_UPDATE", "VOICE_SERVER_UPDATE"].includes(data.t)) return;

		const update = "d" in data ? data.d : data;
		if (!update || (!("token" in update) && !("session_id" in update))) return;

		const player = this.players.get(update.guild_id);
		if (!player) return;

		if ("token" in update) {
			// voice server update
			player.voiceState.event = update;
		} else {
			// voice state update
			if (update.user_id !== this.options.clientId) return;

			if (update.channel_id) {
				if (player.voiceChannel !== update.channel_id) {
					// we moved voice channels.
					this.emit("playerMove", player, player.voiceChannel, update.channel_id);
				}

				player.voiceState.sessionId = update.session_id;
				player.voiceChannel = update.channel_id;
			} else {
				// player got disconnected.
				this.emit("playerDisconnect", player, player.voiceChannel);
				this.players.delete(update.guild_id);
			}
		}

		if (["event", "guildId", "op", "sessionId"].every((key) => key in player.voiceState)) {
			player.node.send(player.voiceState);
		}
	}

	join(options = { selfMute: false, selfDeaf: true }) {
		this.options.send({
			op: 4,
			d: {
				guild_id: options.guildId,
				channel_id: options.channelId,
				self_mute: options.selfMute,
				self_deaf: options.selfDeaf,
			},
		});

		this.spawnPlayer(options);
	}

	spawnPlayer(options) {
		const exists = this.players.get(options.guildId);
		if (exists) return exists;

		const [node] = this.idealNodes;
		if (!node) return this.emit("managerError", "Нет доступных нод!");

		const player = new Player(node, options.guildId);
		this.players.set(options.guildId, player);

		return player;
	}

	connect() {
		return Promise.all([...this.nodes.values()].map((node) => node.connect()));
	}

	createNode(node) {
		return new Node(this, node);
	}
}

module.exports = Manager;
