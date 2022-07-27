const { ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = (
	channel,
	messageOptions,
	{
		collectorTime = 10000,
		restrictToId,
		confirmText = "Подтвердить действие",
		cancelText = "Отменить действие",
	} = {},
) => {
	return new Promise((resolve) => {
		const now = Date.now();

		channel
			.send({
				...messageOptions,
				components: [
					{
						type: 1,
						components: [
							new ButtonBuilder()
								.setStyle(ButtonStyle.Success)
								.setLabel(confirmText)
								.setCustomId(`confirm:${now}`),
							new ButtonBuilder()
								.setStyle(ButtonStyle.Danger)
								.setLabel(cancelText)
								.setCustomId(`cancel:${now}`),
						],
					},
				],
			})
			.then((message) => {
				const collector = message.createMessageComponentCollector({ time: collectorTime });
				collector.on("collect", (interaction) => {
					if (restrictToId && restrictToId !== interaction.user.id) {
						interaction.reply({ content: "Вы не можете выполнить это действие!", ephemeral: true });
					} else {
						if (interaction.customId === `confirm:${now}`) {
							message.delete().catch(() => null);
							resolve(true);
						} else if (interaction.customId === `cancel:${now}`) {
							message.delete().catch(() => null);
							resolve(false);
						}
					}
				});
				collector.on("end", () => {
					message.delete().catch(() => null);
					resolve(false);
				});
			});
	});
};
