const emojis = require("./emojis.json");
const { UserFlags } = require("discord.js");

const userFlags = {
	Staff: emojis.badge_staff,
	Partner: emojis.badge_partner,
	Hypesquad: emojis.badge_hypesquad,
	BugHunterLevel1: emojis.badge_bugHunter_level_1,
	HypeSquadOnlineHouse1: emojis.badge_hypesquad_bravery,
	HypeSquadOnlineHouse2: emojis.badge_hypesquad_brilliance,
	HypeSquadOnlineHouse3: emojis.badge_hypesquad_balance,
	PremiumEarlySupporter: emojis.badge_earlySupported,
	TeamPseudoUser: "**Команда**",
	BugHunterLevel2: emojis.badge_bugHunter_level_2,
	VerifiedBot: emojis.badge_verified_bot_1 + emojis.badge_verified_bot_2,
	VerifiedDeveloper: emojis.badge_verified_developer,
	CertifiedModerator: emojis.badge_certifiedModerator,
	BotHTTPInteractions: emojis.badge_supportsCommands,
	Spammer: "**Спаммер**",
};

for (const userFlag in UserFlags) {
	if (!(userFlag in userFlags)) userFlags[userFlag] = userFlags[UserFlags[userFlag]];
}

module.exports = {
	...userFlags,
	Flags: UserFlags,
};
