/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { KOREA_CONTACT } from "../../../../lib/korea/channels";
import { chinaMarketConfig } from "../../../../lib/chinaMarketConfig";
import WeChatContact from "../../../../app/cn/_components/WeChatContact";

/**
 * KakaoTalk (Korean travellers) and WeChat (mainland China) on /social.
 * Both values come from the /ko and /cn sources, never typed here. The WeChat QR is for contact only.
 */
export default function AsiaChannels() {
  return (
    <div className="asia" aria-label="For travellers from Korea and mainland China">
      <article className="card asia-c" id="kakao" lang="en">
        <div className="asia-t">
          <small>For travellers from Korea</small>
          <b>KakaoTalk · 카카오톡</b>
          <p className="h">Korean travel chat / <span lang="ko">한국어 상담방</span></p>
          <p>Ask travel questions in Korean. This is a group chat invite, not a private 1:1 chat, so please don&apos;t post passport or payment details there.</p>
          <p className="asia-b">
            <a className="btn kk" href={KOREA_CONTACT.kakao} target="_blank" rel="noopener noreferrer">Open KakaoTalk ↗</a>
            <Link className="go" href="/ko" hrefLang="ko"><span lang="ko">한국어 페이지</span></Link>
          </p>
        </div>
        <figure className="asia-q">
          <QRCodeSVG value={KOREA_CONTACT.kakao} size={132} includeMargin bgColor="#ffffff" fgColor="#3c1e1e" title="QR code for the GoVietStay KakaoTalk travel chat" />
          <figcaption>Scan with the KakaoTalk camera</figcaption>
        </figure>
      </article>

      <article className="card asia-c" id="wechat" lang="en">
        <div className="asia-t">
          <small>For travellers from mainland China</small>
          <b>WeChat · <span lang="zh-CN">微信</span></b>
          <p className="h">{chinaMarketConfig.wechatName} · ID {chinaMarketConfig.wechatId}</p>
          <p>This QR code is for contact only, never for payment.</p>
          <div lang="zh-CN"><WeChatContact compact /></div>
          <p className="asia-b"><Link className="go" href="/cn#wechat" hrefLang="zh-CN"><span lang="zh-CN">中文页面</span></Link></p>
        </div>
        <figure className="asia-q">
          <img src={chinaMarketConfig.wechatQr} alt="WeChat contact QR code for Go Viet Station" width={148} height={199} loading="lazy" />
          <figcaption><span lang="zh-CN">联系二维码 · 非付款码</span><br />Contact QR, not a payment code</figcaption>
        </figure>
      </article>
    </div>
  );
}
