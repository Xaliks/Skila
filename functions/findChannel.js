module.exports = async (message, query, returnAuthorChannel = false) => {
	if (!query) {
		if (returnAuthorChannel) return message.channel;
		return;
	}

	const mention = message.mentions.channels.first();
	if (mention) return mention;

	query = query.replace(/#/g, "");

	if (/\d{17,19}/.test(query)) {
		return message.guild.channels.fetch(query.match(/\d{17,19}/)[0], { force: true });
	}

	return message.guild.channels.cache.find((channel) => {
		return channel.name.toLocaleLowerCase().startWith(query.toLocaleLowerCase());
	});
};
