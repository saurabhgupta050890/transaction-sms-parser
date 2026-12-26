import { expect, test } from "vitest";

import { getMerchantInfo } from "../src/index";

const references = [
	"UPI Ref:303418985561",
	"UPI Ref 303418985561",
	"UPI Ref No 303418985561",
	"UPI Ref No. 303418985561",
	"(UPI Ref No 303418985561)",
	"UPI Ref No UPI303418985561",
	"Ref No 303418985561",
	"Ref RRN303418985561",
];

for (const reference of references) {
	test(`reference number: ${reference}`, () => {
		const { merchant, referenceNo } = getMerchantInfo(
			`Rs.500 debited from A/c XX1234 to VPA shop@okaxis on 01-01-24. ${reference}`,
		);

		expect(merchant).toBe("shop@okaxis");
		expect(referenceNo).toBe("303418985561");
	});
}
