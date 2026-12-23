import { expect, test } from "vitest";

import { getTransactionInfo } from "../src/index";

const balances = [
	{ text: "Avl Bal: INR -500.00", available: "-500.00" },
	{ text: "Avl Bal Rs.-500.00", available: "-500.00" },
	{ text: "Avl Bal Rs -1,234.50", available: "-1234.50" },
	{ text: "Avl Bal Rs.-500", available: "-500.00" },
	{ text: "Avl Bal INR 500.00", available: "500.00" },
	{ text: "Avl Bal- INR 2,343.23", available: "2343.23" },
	{ text: "Avl Bal Rs.500.00-Call 18001234567", available: "500.00" },
];

for (const { text, available } of balances) {
	test(`balance: ${text}`, () => {
		const { balance, transaction } = getTransactionInfo(
			`Your A/c XX1234 debited for Rs.2,500 on 01Jan. ${text}`,
		);

		expect(balance.available).toBe(available);
		expect(transaction.amount).toBe("2500.00");
	});
}
