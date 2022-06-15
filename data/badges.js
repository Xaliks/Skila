const { UserFlagsBitField } = require("discord.js");

const userFlags = {
	Staff: "<a:badge_staff:984494713740607570>",
	Partner: "<a:badge_partner:984494712633311303>",
	Hypesquad: "<a:badge_hypesquad_events:984494710922047489>",
	BugHunterLevel1: "<a:badge_bugHunter:984494701925240912>",
	HypeSquadOnlineHouse1: "<a:badge_hypesquad_bravery:984494708166365275>",
	HypeSquadOnlineHouse2: "<a:badge_hypesquad_brilliance:984494709433049150>",
	HypeSquadOnlineHouse3: "<a:badge_hypesquad_balance:984494707084234792>",
	PremiumEarlySupporter: "<a:badge_earlySupporter:984494705612062842>",
	TeamPseudoUser: "",
	BugHunterLevel2: "<a:badge_bugHunterGolden:984494703229685920>",
	VerifiedBot: "<:bot_1:984563387902066690><:bot_2:984563389739175976>",
	VerifiedDeveloper: "<a:badge_botDev:984494700474023967>",
	CertifiedModerator: "<a:badge_certifiedMod:984494704487972874>",
	BotHTTPInteractions: "",
	Spammer: "",
};

for (const userFlag in UserFlagsBitField.Flags) {
	if (!(userFlag in userFlags)) userFlags[userFlag] = userFlags[UserFlagsBitField.Flags[userFlag]];
}

module.exports = {
	...userFlags,
	Flags: UserFlagsBitField.Flags,
};
