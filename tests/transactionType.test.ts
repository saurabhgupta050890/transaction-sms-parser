import { expect, test } from "vitest";

import { getTransactionInfo, getTransactionType } from "../src/index";

const sentDebits = [
	{
		name: "HDFC UPI sent",
		message:
			"Sent Rs.250.00\nFrom HDFC Bank A/C *1234\nTo SHARMA TEA STALL\nOn 08/12/26\nRef 634212345601\nNot You?\nCall 18002586161/SMS BLOCK UPI to 7308080808",
		amount: "250.00",
	},
	{
		name: "HDFC UPI sent with a comma in the amount",
		message:
			"Sent Rs.2,000.00\nFrom HDFC Bank A/C *1234\nTo ANKIT VERMA\nOn 07/12/26\nRef 634212345606\nNot You?\nCall 18002586161/SMS BLOCK UPI to 7308080808",
		amount: "2000.00",
	},
	{
		name: "Kotak UPI sent",
		message:
			"Sent Rs.799.00 from Kotak Bank AC X4410 to bookhouse.store@okhdfcbank on 08-12-26.UPI Ref 634212345605. Not you, https://kotak.com/KBANKT/Fraud",
		amount: "799.00",
	},
	{
		name: "Kotak UPI sent, small amount",
		message:
			"Sent Rs.49.00 from Kotak Bank AC X4410 to metro.recharge@axl on 08-12-26.UPI Ref 634212345610. Not you, https://kotak.com/KBANKT/Fraud",
		amount: "49.00",
	},
];

const credits = [
	{
		name: "Kotak UPI received",
		message:
			"Received Rs.1,000.00 in your Kotak Bank AC X4410 from arjun.m@okaxis on 08-12-26.UPI Ref:634212345615.",
		amount: "1000.00",
	},
	{
		name: "credit that says sent Rs. after the start",
		message:
			"RAHUL SHARMA has sent Rs.500.00 to your A/c XX1234. Amount credited on 08-12-26. UPI Ref 634212345612",
		amount: "500.00",
	},
];

for (const { name, message, amount } of sentDebits) {
	test(`debit: ${name}`, () => {
		const { transaction } = getTransactionInfo(message);

		expect(transaction.type).toBe("debit");
		expect(transaction.amount).toBe(amount);
	});
}

for (const { name, message, amount } of credits) {
	test(`credit: ${name}`, () => {
		const { transaction } = getTransactionInfo(message);

		expect(transaction.type).toBe("credit");
		expect(transaction.amount).toBe(amount);
	});
}

test("debit: Sent INR and Sent ₹ at the start", () => {
	expect(getTransactionType("Sent INR 250.00 From HDFC Bank A/C *1234")).toBe(
		"debit",
	);
	expect(getTransactionType("Sent ₹250.00 From HDFC Bank A/C *1234")).toBe(
		"debit",
	);
});
