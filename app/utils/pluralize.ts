export function pluralize(num: number, word: string, plural = `${word}s`) {
	return [1, -1].includes(Number(num)) ? word : plural;
}
