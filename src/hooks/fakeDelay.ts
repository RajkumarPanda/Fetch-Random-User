export const fakeDelay = async (duration: number) => {
	await new Promise<void>((r) => setTimeout(r, duration));
};
