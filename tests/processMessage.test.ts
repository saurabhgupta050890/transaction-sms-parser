import { expect, test } from "vitest";

import { getTransactionInfo } from "../src/index";

const upiAddresses = [
	{
		name: "x in the user name",
		message:
			"Rs.500 debited from A/c XX1234 to VPA alex@oksbi on 01-01-24. UPI Ref:303418985561",
		merchant: "alex@oksbi",
	},
	{
		name: "x before digits in the user name",
		message:
			"Rs.500 debited from A/c XX1234 to VPA alex99@oksbi on 01-01-24. UPI Ref:303418985561",
		merchant: "alex99@oksbi",
	},
	{
		name: "user name that starts with x",
		message:
			"Rs.500 debited from A/c XX1234 to VPA x99@oksbi on 01-01-24. UPI Ref:303418985561",
		merchant: "x99@oksbi",
	},
	{
		name: "handle that ends in 'is'",
		message:
			"Rs.500 debited from A/c XX1234 to VPA rahul@okaxis on 01-01-24. UPI Ref:303418985561",
		merchant: "rahul@okaxis",
	},
	{
		name: "@okaxis without the VPA keyword",
		message:
			"Rs.500 sent to rahul@okaxis from A/c XX1234. UPI Ref:303418985561",
		merchant: "rahul@okaxis",
	},
	{
		name: "@axl without the VPA keyword",
		message: "Rs.500 sent to rahul@axl from A/c XX1234. UPI Ref:303418985561",
		merchant: "rahul@axl",
	},
];

for (const { name, message, merchant } of upiAddresses) {
	test(`UPI address: ${name}`, () => {
		const { account, transaction } = getTransactionInfo(message);

		expect(transaction.merchant).toBe(merchant);
		expect(transaction.referenceNo).toBe("303418985561");
		expect(account.number).toBe("1234");
	});
}

const maskedAccounts = [
	"A/c XX1234",
	"A/cXX1234",
	"A/c no. XX1234",
	"Acct x1234",
	"account 4334XXXXX1234",
	"A/c XX XX 1234",
	"A/c X*X*1234",
	"A/c **1234",
	"Credit Card XX1234",
];

for (const masked of maskedAccounts) {
	test(`account mask: ${masked}`, () => {
		const { account } = getTransactionInfo(
			`INR 2000 debited from ${masked} on 01-01-24. Avl Bal INR 2343.23`,
		);

		expect(account.number).toBe("1234");
	});
}
