module.exports = async (
	message,
	query,
	{
		findMember = true,
		returnAuthorIfNotFound = false,
		returnAuthorIfNoQuery = returnAuthorIfNotFound,
	} = {},
) => {
	let user;
	let member;

	if (!query) {
		if (returnAuthorIfNoQuery) {
			user = await message.author.fetch(true);
			if (findMember) member = await message.member.fetch(true);
		}

		return { member, user };
	}

	if (/\d{17,19}/.test(query)) {
		const [id] = query.match(/\d{17,19}/);

		user = await bot.users.fetch(id, { force: true }).catch(() => undefined);

		if (findMember && user) {
			member = await message.guild.members
				.fetch({ user: id, force: true, withPresences: true })
				.then((collection) => (collection.get ? undefined : collection));
		}

		return { user, member };
	}

	if (findMember && !member) {
		if (/\S+#\d{4}$/.test(query)) {
			member = await message.guild.members
				.fetch({ force: true, withPresences: true })
				.then((collection) =>
					collection.find((member) => member.user.tag.toLowerCase() === query.toLowerCase()),
				);
		} else {
			member = await message.guild.members
				.fetch({ query, limit: 1, force: true, withPresences: true })
				.then((collection) => collection.first());
		}

		if (member) user = member.user;
	}

	if (!user && !member && returnAuthorIfNotFound) {
		user = await message.author.fetch(true);
		member = await message.member.fetch(true);
	}

	return { user, member };
};
