module.exports = (number) => {
	return Number(String(number).replace(/,|_| /g, ""));
};
