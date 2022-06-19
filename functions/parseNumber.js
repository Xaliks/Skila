module.exports = (number) => {
	return Number(String(number).replace(/,| /g, ""));
};
