import { expect, test } from "vitest";

import { getTransactionAmount, getTransactionInfo } from "../src/index";

const messages = [
	{ message: "Rs. 100 debited from a/c XX1234", amount: "100.00" },
	{ message: "Rs 1,234.50 debited from a/c XX1234", amount: "1234.50" },
	{ message: "INR 500.00 credited to your a/c 1234", amount: "500.00" },
	{ message: "Your a/c 1234 debited by Rs.250", amount: "250.00" },
];

for (const { message, amount } of messages) {
	test(`getTransactionAmount reads the amount from a string: ${message}`, () => {
		expect(getTransactionAmount(message)).toBe(amount);
	});

	test(`getTransactionAmount agrees with getTransactionInfo: ${message}`, () => {
		expect(getTransactionInfo(message).transaction.amount).toBe(amount);
	});
}
