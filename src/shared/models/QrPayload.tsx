import { useState } from "react";
import { Say } from "./parts";

type Field = { id: string; value: string };

const NAMES: Record<string, string> = {
    "00": "Payload format",
    "01": "Dynamic code, for one payment",
    "26": "Merchant account, with its own fields inside",
    "52": "Merchant category",
    "53": "Currency, TZS",
    "54": "Amount",
    "58": "Country",
    "59": "Merchant name",
    "60": "Merchant city",
    "63": "Checksum of everything before it",
};

const lengthOf = (value: string) => String(value.length).padStart(2, "0");
/** Tag, length, value: how EMV QR writes every field. */
const tlv = (id: string, value: string) => id + lengthOf(value) + value;

/** CRC-16/CCITT-FALSE, as EMV QR asks for. */
function checksum(text: string) {
    let crc = 0xffff;
    for (const ch of text) {
        crc ^= ch.charCodeAt(0) << 8;
        for (let i = 0; i < 8; i++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
}

function payload(amount: string, merchant: string): Field[] {
    const fields: Field[] = [
        { id: "00", value: "01" },
        { id: "01", value: "12" },
        { id: "26", value: tlv("00", "com.example.wallet") + tlv("01", "MERCHANT-001") },
        { id: "52", value: "5411" },
        { id: "53", value: "834" },
        ...(amount ? [{ id: "54", value: amount }] : []),
        { id: "58", value: "TZ" },
        ...(merchant ? [{ id: "59", value: merchant }] : []),
        { id: "60", value: "DAR ES SALAAM" },
    ];
    // The checksum covers its own tag and length, but not its value.
    const before = `${fields.map((f) => tlv(f.id, f.value)).join("")}6304`;
    return [...fields, { id: "63", value: checksum(before) }];
}

/** An EMV QR payload that rewrites itself as you type. */
export default function QrPayload() {
    const [amount, setAmount] = useState("25000.00");
    const [merchant, setMerchant] = useState("ANEES STORE");
    const [picked, setPicked] = useState("54");
    const fields = payload(amount, merchant);
    const field = fields.find((f) => f.id === picked) ?? fields[fields.length - 1];

    return (
        <>
            <div className="wm-in">
                <label>
                    Amount
                    <input
                        type="text"
                        inputMode="decimal"
                        maxLength={12}
                        autoComplete="off"
                        value={amount}
                        onChange={(e) => {
                            setAmount(e.target.value.replace(/[^\d.]/g, ""));
                            setPicked("54");
                        }}
                    />
                </label>
                <label>
                    Merchant name
                    <input
                        type="text"
                        maxLength={25}
                        autoComplete="off"
                        spellCheck={false}
                        value={merchant}
                        onChange={(e) => {
                            // EMV's basic names are printable ASCII.
                            setMerchant(e.target.value.replace(/[^\x20-\x7e]/g, "").toUpperCase());
                            setPicked("59");
                        }}
                    />
                </label>
            </div>
            <div className="wm-pl" role="group" aria-label="The payload, field by field">
                {fields.map((f) => (
                    <button key={f.id} type="button" className="wm-f" aria-pressed={f === field} onClick={() => setPicked(f.id)}>
                        <i>{f.id}</i>
                        <u>{lengthOf(f.value)}</u>
                        <span>{f.value}</span>
                    </button>
                ))}
            </div>
            <Say strong={`${field.id}, ${NAMES[field.id]}.`}>
                {lengthOf(field.value)} means the value is {field.value.length} characters long.
            </Say>
        </>
    );
}
