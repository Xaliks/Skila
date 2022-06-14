module.exports = (client) => {
	process.on("unhandledRejection", (error) => bot.functions.sendErrorLog(error));
	Logger.log("BOT", `Зашёл как ${client.user.tag}!`);
};
