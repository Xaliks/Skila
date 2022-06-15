module.exports = async (message, query) => {
	if (!query) return;

	const mention = message.mentions.roles.first();
	if (mention) return mention;

	query = query.replace(/@/g, "");

	if (/\d{17,19}/.test(query)) {
		return await message.guild.roles.fetch(query.match(/\d{17,19}/)[0], { force: true });
	} else {
		return message.guild.roles.cache.find((role) => {
			return role.name.toLocaleLowerCase().startsWith(query.toLocaleLowerCase());
		});
	}
};
