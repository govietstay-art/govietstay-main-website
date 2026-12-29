"use client";
import { useState } from "react";
import css from "./Market.module.css";
export default function Message({ text }: { text: string }) {
  const [copied, setCopied] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      window.setTimeout(() => setCopied(""), 2200);
    } catch {
      window.prompt("长按复制以下内容，粘贴到微信", text);
    }
  }
  return (
    <div className={css.message}>
      <p>{text}</p>
      <button type="button" onClick={copy} aria-live="polite">
        {copied === text ? "已复制，请粘贴到微信" : "复制询价内容"}
      </button>
      <a href="#wechat">查看微信号</a>
      <a
        href={"https://wa.me/84937762607?text=" + encodeURIComponent(text)}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp ↗
      </a>
    </div>
  );
}
