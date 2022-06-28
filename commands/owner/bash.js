module.exports.run = async (message, args) => {
	try {
		message.channel.send({
			content: `\`\`\`bash\n${require("node:child_process")
				.execSync(`chcp 65001 | ${args.join(" ")}`)
				.toString()}\`\`\``,
		});
	} catch (e) {
		message.channel.send({
			content: `\`\`\`bash\n${e}\`\`\``,
		});
	}
};

module.exports.help = {
	name: "bash",
	category: "owner",
};
