module.exports = {
	apps: [
		{
			name: "Vinglet Client Landing Page",
			script: "pnpm",
			args: "run start",
			env: {
				PORT: 5050,
			},
		},
	],
};
