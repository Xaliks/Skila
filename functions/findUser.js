module.exports = async (message, query, returnAuthor = false) => {
	if (!query && returnAuthor) return [message.member, message.author];
	let member = message.mentions.members.first();

	if (!member && query) {
		if (/\d{16,18}/.test(query)) {
			member = await message.guild.members
				.fetch({ user: query.match(/\d{16,18}/)[0], force: true, withPresences: true })
				.then((colection) => (colection.get ? undefined : colection));
		} else if (/\S+#\d{4}$/.test(query)) {
			member = await message.guild.members
				.fetch({ force: true, withPresences: true })
				.then((colection) => colection.find((member) => member.user.tag.toLowerCase() === query.toLowerCase()));
		} else {
			member = await message.guild.members
				.fetch({ query, limit: 1, force: true, withPresences: true })
				.then((collection) => collection.first());
		}
	}

	let user =
		member?.user ||
		message.mentions.users.first() ||
		(await bot.users.fetch(query, { force: true }).catch(() => undefined));

	if (!user && !member && returnAuthor) return [message.member, message.author];
	return [member, user];
};
