"use client";

import { useState } from "react";

type Props = {
  beneficiary: string;
  accountNumber: string;
  amountVnd: number;
  reference: string;
  locale?: "en" | "ru";
};

export default function CopyTransferDetails({ beneficiary, accountNumber, amountVnd, reference, locale = "en" }: Props) {
  const [copied, setCopied] = useState(false);
  const ru = locale === "ru";

  async function copyDetails() {
    const details = (ru ? [
      "GoVietStay — Реквизиты для проверки международного перевода",
      "Получатель: " + beneficiary,
      "Банк: MB Bank (Military Commercial Joint Stock Bank)",
      "Номер счёта: " + accountNumber,
      "SWIFT/BIC: MSCBVNVX",
      "Адрес получателя: 01 Le Thanh Nghi Street",
      "Почтовый индекс: 50000",
      "Город / регион: Da Nang",
      "Страна: Vietnam",
      "Валюта зачисления: VND",
      "Сумма к зачислению: " + new Intl.NumberFormat("ru-RU").format(amountVnd) + " VND",
      "Номер бронирования / назначение платежа: " + reference,
    ] : [
      "GoVietStay – Revolut / International bank transfer",
      "Recipient name: " + beneficiary,
      "Bank: MB Bank (Military Commercial Joint Stock Bank)",
      "Account number: " + accountNumber,
      "SWIFT/BIC: MSCBVNVX",
      "Address line 1: 01 Le Thanh Nghi Street",
      "Address line 2: (leave blank)",
      "Postcode: 50000",
      "City: Da Nang",
      "Region: Da Nang",
      "Country: Vietnam",
      "Currency: VND",
      "Amount: " + new Intl.NumberFormat("en-US").format(amountVnd) + " VND",
      "Transfer reference: " + reference,
    ]).join("\n");

    try {
      await navigator.clipboard.writeText(details);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="transferCopy">
      <button type="button" className="copyTransferButton" onClick={copyDetails}>
        {ru ? (copied ? "Реквизиты скопированы" : "Скопировать банковские реквизиты") : (copied ? "Transfer details copied" : "Copy Revolut transfer details")}
      </button>
      <span className="copyNotice" role="status" aria-live="polite">
        {copied ? (ru ? "Проверьте доступность перевода по этим реквизитам в вашем банке." : "Paste these details into your Revolut bank transfer.") : ""}
      </span>
    </div>
  );
}
