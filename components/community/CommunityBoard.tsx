"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createClient, type User } from "@supabase/supabase-js";
import styles from "./CommunityBoard.module.css";

const url = process.env.NEXT_PUBLIC_GVS_COMMUNITY_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_GVS_COMMUNITY_SUPABASE_KEY;
const db = url && key ? createClient(url, key) : null;
const BUCKET = "gvs-community-images";
const PLACES = ["Da Nang", "Hoi An", "Hue", "Phu Quoc", "Other Vietnam"] as const;
const WHATSAPP = "https://wa.me/84937762607";
/* GoVietStay's own verified Google Business Profile, the same short link the rest of the
   site already uses. It opens the public profile — it does not claim to be a review form,
   and nothing is ever posted to Google from here. */
const kazakhstanMapsProfile = "https://maps.app.goo.gl/znWBmL8zPKEJqnoW6?g_st=ic";

/** Real GoVietStay editorial, passed in from the server page. Never a member post. */
export type HiddenSpot = { slug: string; number: string; title: string; subtitle: string; area: string; image: string };

type Post = {
  id: string;
  author_id: string;
  author_name: string;
  body: string;
  kind: "story" | "question";
  place: string | null;
  language: string;
  image_path: string | null;
  status: "pending" | "published" | "rejected";
  created_at: string;
};
type Comment = {
  id: string;
  post_id: string;
  author_id: string;
  author_name: string;
  body: string;
  status: "pending" | "published" | "rejected";
  created_at: string;
};
type Like = { post_id: string; user_id: string };
type Lang = "vi" | "en";
const copy = {
  vi: {
    title: "GoVietStay Stories", subtitle: "Người thật. Câu chuyện thật. Việt Nam thật.",
    eyebrow: "VIỆT NAM, QUA NGƯỜI ĐÃ SỐNG Ở ĐÂY", lead: "Mọi chuyến đi đều có một câu chuyện.",
    leadEm: "Hỏi người địa phương. Kể một khoảnh khắc. Tìm điều sách hướng dẫn bỏ qua.",
    intro: "Viết vài dòng, chia sẻ một tấm ảnh hoặc hỏi điều bạn đang tò mò. Không cần viết hay. Cứ là chính mình.",
    compose: "Hôm nay bạn muốn chia sẻ điều gì?", question: "Bạn muốn hỏi mọi người điều gì?",
    stories: "Chia sẻ", questions: "Hỏi mọi người", all: "Tất cả", place: "Địa điểm (không bắt buộc)",
    name: "Tên hiển thị", photo: "Thêm ảnh", post: "Đăng bài", publish: "Gửi duyệt",
    pending: "Chờ duyệt", live: "Đã đăng", reply: "Bình luận", like: "Thích", share: "Chia sẻ",
    submitReply: "Gửi bình luận", replyHint: "Bạn muốn nói gì?", cancel: "Hủy", signIn: "Đăng nhập",
    signOut: "Đăng xuất", email: "Địa chỉ email", sendLink: "Gửi liên kết đăng nhập",
    emailHelp: "Bạn chỉ cần xác nhận email một lần. Bản nháp vẫn được giữ lại.",
    google: "Tiếp tục với Google", sent: "Hãy kiểm tra email và bấm vào liên kết đăng nhập.",
    postSuccess: "Đã gửi bài. Nội dung sẽ xuất hiện sau khi được duyệt.",
    replySuccess: "Đã gửi bình luận để kiểm duyệt.", approval: "Bài của thành viên mới sẽ được duyệt trước khi hiển thị công khai.",
    signed: "Đã đăng nhập", empty: "Chưa có câu chuyện nào. Hãy là người đầu tiên chia sẻ.",
    emptyFilter: "Không tìm thấy bài phù hợp với bộ lọc.",
    community: "Cộng đồng", back: "Xem tất cả bài viết", tips: "Gợi ý để bắt đầu",
    tip1: "Lần đầu đến Việt Nam, điều gì khiến bạn bất ngờ?", tip2: "Một món ăn mà bạn luôn nhớ",
    tip3: "Điều bạn muốn hỏi người địa phương", moderator: "Duyệt bài",
    adminTitle: "Quản lý bài viết và bình luận", adminDenied: "Tài khoản này chưa có quyền duyệt bài.",
    approve: "Duyệt", reject: "Từ chối", moderationEmpty: "Không có nội dung đang chờ duyệt.",
    setup: "Cộng đồng đang được cấu hình. Chức năng đăng bài sẽ sớm mở.",
    smallFile: "Chỉ nhận JPG, PNG, WEBP dưới 5 MB.", generalError: "Có lỗi xảy ra. Vui lòng thử lại.",
    uploadError: "Không thể tải ảnh lên.", loading: "Đang tải...", working: "Đang gửi...",
    loginRequired: "Đăng nhập để chia sẻ hoặc bình luận.", needText: "Hãy viết ít nhất 3 ký tự.",
    tooLong: "Bài viết tối đa 10.000 ký tự.", comments: "Bình luận", view: "Đọc tiếp",
    noTitle: "Không cần đặt tiêu đề, không cần hashtag.", allPlaces: "Mọi địa điểm",
    autoDraft: "Bản nháp tự lưu trên điện thoại này.", startQuestion: "Tôi muốn hỏi...",
    doorMoment: "Khoảnh khắc Việt Nam", doorMomentSub: "Một tấm ảnh, một dòng chữ. Chỉ mất 30 giây.",
    doorAsk: "Hỏi người địa phương", doorAskSub: "Đội ngũ ở Đà Nẵng và Phú Quốc trả lời bạn.",
    doorHidden: "Việt Nam ít người biết", doorHiddenSub: "Những nơi yên tĩnh, kèm lời khuyên thật.",
    hiddenTitle: "Việt Nam ít người biết", hiddenSub: "Nội dung biên tập của GoVietStay, không phải bài của khách.",
    hiddenCta: "Xem điểm đến", editorial: "Biên tập GoVietStay",
    filmTitle: "Việt Nam, trong 21 giây", filmPlay: "Xem video chào mừng",
    filmSub: "21 giây · bấm mới phát, không tự chạy, không có tiếng cho đến khi bạn chọn",
    filmIntro: "Hội An lên đèn, Cầu Vàng trong sương, thuyền thúng, lồng đèn thả trên sông — và những người bạn gặp trên đường.",
    filmNote: "Video do GoVietStay thực hiện bằng hình ảnh của chính mình. Chỉ tải khi bạn bấm phát.",
    filmPending: "Video giới thiệu đang chờ duyệt bản quyền. Khi sẵn sàng sẽ hiện ở đây.",
    feedTitle: "Cộng đồng đang nói gì", feedSub: "Bài của thành viên hiển thị sau khi được duyệt.",
    helpTitle: "Cần người thật, không phải bài đăng?", helpSub: "Nhắn cho đội ngũ địa phương trên WhatsApp. Miễn phí, kể cả khi bạn chưa đặt gì.",
    heroPoint1: "Người thật ở Việt Nam", heroPoint2: "Duyệt trước khi đăng", heroPoint3: "Miễn phí, không cần đặt tour",
    fab: "Chia sẻ khoảnh khắc", consent: "Tôi chụp tấm ảnh này (hoặc được phép dùng) và người xuất hiện rõ mặt đã đồng ý. Không có mặt trẻ em.",
    consentNeeded: "Hãy xác nhận ô đồng ý trước khi gửi ảnh.", preview: "Xem trước ảnh",
    emptyTitle: "Chưa có bài nào", askLocal: "Hỏi người địa phương",
    boardTitle: "Những câu hỏi khách hỏi chúng tôi nhiều nhất",
    boardSub: "Câu trả lời ngắn lấy từ chính các trang hướng dẫn của GoVietStay. Bạn hỏi thêm, đội ngũ địa phương trả lời ngay trong bài.",
    boardAsk: "Hỏi về điều này", boardGuide: "Mở hướng dẫn",
    boardQ1: "Tôi có cần visa vào Việt Nam không?",
    boardA1: "Điều kiện nhập cảnh tùy theo hộ chiếu và có thể thay đổi. Trang visa của GoVietStay giữ điều kiện hiện hành kèm liên kết tới nguồn chính thức để bạn kiểm tra lại trước khi bay.",
    boardQ2: "Nên dùng SIM hay eSIM, và đăng ký thế nào?",
    boardA2: "Chúng tôi gom các lựa chọn eSIM và yêu cầu đăng ký vào một trang, để bạn chọn trước khi hạ cánh thay vì xếp hàng ở sân bay.",
    boardQ3: "Từ sân bay về khách sạn thì đi bằng gì?",
    boardA3: "Hãy cho chúng tôi số hiệu chuyến bay và tên khách sạn. Đội ngũ ở Đà Nẵng và Phú Quốc sẽ nói rõ cách đón, thời gian và chi phí trước khi bạn đặt.",
    boardQ4: "Ăn gì ở Đà Nẵng và Hội An?",
    boardA4: "Trang ẩm thực địa phương của chúng tôi liệt kê những món và quán mà đội ngũ ở đây thực sự ăn, không phải danh sách chép lại.",
    unseenPhoto: "Bài này có ảnh nhưng tài khoản của bạn không mở được ảnh đang chờ duyệt. Không duyệt khi chưa xem được ảnh.",
    mapsTitle: "Bạn đã đi cùng GoVietStay?",
    mapsLead: "Nếu muốn, bạn có thể chia sẻ trải nghiệm thật của mình trên Google Maps. Viết gì là tùy bạn, khen hay chê đều được.",
    mapsRule1: "Hoàn toàn tự nguyện và không liên quan đến việc bạn đăng bài ở đây.",
    mapsRule2: "Chúng tôi không tặng quà, giảm giá hay bất kỳ ưu đãi nào để đổi lấy đánh giá.",
    mapsRule3: "Bạn tự viết bằng lời của mình và đăng bằng tài khoản Google của bạn. Chúng tôi không đăng thay bạn.",
    mapsOpen: "GoVietStay trên Google Maps",
    mapsCopy: "Sao chép đoạn tôi vừa viết",
    mapsCopied: "Đã sao chép đoạn bạn viết. Bạn có thể dán, sửa lại rồi tự đăng nếu muốn.",
    mapsFine: "Chúng tôi không chuyển bài viết, ảnh hay dữ liệu của bạn sang Google.",
    mapsPolicy: "Chính sách nội dung của Google",
    boardQ5: "Người địa phương đi đâu mà khách du lịch bỏ lỡ?",
    boardA5: "Bộ hướng dẫn Hidden Vietnam ghi lại những nơi yên tĩnh quanh Đà Nẵng kèm lời khuyên thật: đi lúc nào, mang gì và nên tôn trọng điều gì.",
  },
  en: {
    title: "GoVietStay Stories", subtitle: "Real people. Real stories. Real Vietnam.",
    eyebrow: "VIETNAM, THROUGH PEOPLE WHO KNOW IT", lead: "Every journey has a story.",
    leadEm: "Ask a local. Share a moment. Find what the guidebooks skip.",
    intro: "Share a thought, a photo or a question. No perfect writing required. Just be yourself.",
    compose: "What's on your mind today?", question: "What would you like to ask?",
    stories: "Stories", questions: "Questions", all: "All posts", place: "Place (optional)",
    name: "Display name", photo: "Add photo", post: "Post", publish: "Submit for review",
    pending: "Pending review", live: "Published", reply: "Reply", like: "Like", share: "Share",
    submitReply: "Send reply", replyHint: "Join the conversation...", cancel: "Cancel", signIn: "Sign in",
    signOut: "Sign out", email: "Email address", sendLink: "Email me a sign-in link",
    emailHelp: "Sign in once. Your draft will still be here when you return.",
    google: "Continue with Google", sent: "Check your email and follow the sign-in link.",
    postSuccess: "Story submitted. It will appear after review.",
    replySuccess: "Your reply has been sent for review.", approval: "New community posts are reviewed before becoming public.",
    signed: "Signed in", empty: "No stories yet. Be the first to share one.",
    emptyFilter: "No posts match these filters.",
    community: "Community", back: "All stories", tips: "Conversation starters",
    tip1: "What surprised you most about Vietnam?", tip2: "One Vietnamese dish you still think about",
    tip3: "A question for someone who lives here", moderator: "Review posts",
    adminTitle: "Community moderation", adminDenied: "This account does not have moderation access.",
    approve: "Approve", reject: "Reject", moderationEmpty: "Nothing is waiting for review.",
    setup: "Community is being configured. Posting will open shortly.",
    smallFile: "JPG, PNG or WEBP images under 5 MB only.", generalError: "Something went wrong. Please try again.",
    uploadError: "Could not upload photo.", loading: "Loading...", working: "Submitting...",
    loginRequired: "Sign in to post or reply.", needText: "Write at least 3 characters.",
    tooLong: "Up to 10,000 characters per post.", comments: "Replies", view: "Read more",
    noTitle: "No titles or hashtags required.", allPlaces: "Anywhere in Vietnam",
    autoDraft: "Draft saved automatically on this device.", startQuestion: "I'd like to ask...",
    doorMoment: "Vietnam Moments", doorMomentSub: "One photo, one line. It takes 30 seconds.",
    doorAsk: "Ask a Local", doorAskSub: "Our Da Nang and Phu Quoc team answers you.",
    doorHidden: "Hidden Vietnam", doorHiddenSub: "Quiet places, with honest advice.",
    hiddenTitle: "Hidden Vietnam", hiddenSub: "GoVietStay editorial guides, not member posts.",
    hiddenCta: "Open the guide", editorial: "GoVietStay editorial",
    filmTitle: "Vietnam, in 21 seconds", filmPlay: "Play the welcome film",
    filmSub: "21 seconds · tap to play, never autoplay, no sound until you choose",
    filmIntro: "Hoi An after dark, the Golden Bridge in the mist, basket boats, lanterns on the river — and the people you meet along the way.",
    filmNote: "Filmed and edited by GoVietStay from our own footage. Nothing downloads until you press play.",
    filmPending: "The welcome clip is waiting for rights clearance. It will appear here once approved.",
    feedTitle: "What the community is saying", feedSub: "Member posts appear here after review.",
    helpTitle: "Need a person, not a post?", helpSub: "Message the local team on WhatsApp. Free, even before you book anything.",
    heroPoint1: "Real people in Vietnam", heroPoint2: "Reviewed before publishing", heroPoint3: "Free, no booking needed",
    fab: "Share a moment", consent: "I took this photo (or have permission) and anyone clearly shown agrees. No children's faces.",
    consentNeeded: "Please confirm the consent box before sending a photo.", preview: "Photo preview",
    emptyTitle: "No posts yet", askLocal: "Ask a local",
    boardTitle: "The questions guests ask us most",
    boardSub: "Short answers drawn from GoVietStay's own guides. Ask your own and the local team replies in the thread.",
    boardAsk: "Ask about this", boardGuide: "Open the guide",
    boardQ1: "Do I need a visa for Vietnam?",
    boardA1: "Entry conditions depend on your passport and do change. Our visa page keeps the current conditions with links to the official sources, so you can check again before you fly.",
    boardQ2: "SIM or eSIM, and how does registration work?",
    boardA2: "We keep the eSIM options and what registration asks for on one page, so you can sort it out before landing instead of queueing at the airport.",
    boardQ3: "How do I get from the airport to my hotel?",
    boardA3: "Send us your flight number and hotel name. The Da Nang and Phu Quoc team tells you how the pick-up works, how long it takes and what it costs before you book.",
    boardQ4: "What should I eat in Da Nang and Hoi An?",
    boardA4: "Our local food page lists the dishes and places the team here actually eats, not a copied ranking.",
    unseenPhoto: "This post has a photo your account cannot open while it is pending. Do not approve a photo you have not seen.",
    mapsTitle: "Have you travelled with GoVietStay?",
    mapsLead: "If you'd like, you're welcome to share your honest experience on Google Maps. What you write is entirely yours — good or bad.",
    mapsRule1: "Completely optional, and unrelated to whether you post here.",
    mapsRule2: "We never offer gifts, discounts or anything else in return for a review.",
    mapsRule3: "You write it in your own words and publish it with your own Google account. We never post for you.",
    mapsOpen: "GoVietStay on Google Maps",
    mapsCopy: "Copy the text I wrote",
    mapsCopied: "Your own text is copied. Paste it, edit it and publish it yourself if you want to.",
    mapsFine: "We do not send your post, photos or any personal data to Google.",
    mapsPolicy: "Google's content policy",
    boardQ5: "Where do locals go that visitors miss?",
    boardA5: "The Hidden Vietnam guides collect quiet places around Da Nang with honest advice: when to go, what to bring and what to respect.",
  }
};
const fmt = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", {day:"numeric", month:"short", year:"numeric"});
const userName = (user: User | null) => {
  const raw = user?.user_metadata?.full_name || user?.user_metadata?.name;
  return typeof raw === "string" && raw.trim() ? raw.trim().slice(0, 60) : "Traveler";
};

const IconCamera = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.2l1.1-2h8.4l1.1 2h2.2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.4"/></svg>;
const IconChat = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 12.5c0 3.9-3.6 7-8 7a9.5 9.5 0 0 1-2.6-.35L4.5 20.5l1.1-3.3A6.7 6.7 0 0 1 4 12.5c0-3.9 3.6-7 8-7s8 3.1 8 7Z"/></svg>;
const IconCompass = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="8.4"/><path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5z"/></svg>;
const IconHeart = ({filled}: {filled: boolean}) => <svg viewBox="0 0 24 24" width="15" height="15" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 20s-7.2-4.4-7.2-9.3A4.2 4.2 0 0 1 12 8.1a4.2 4.2 0 0 1 7.2 2.6C19.2 15.6 12 20 12 20Z"/></svg>;

/* Fire-and-forget Admin alert for a submission that is waiting for review.
   Never blocks, delays or fails the member's submission. */
async function notifyModeration(type: "post" | "comment", id: string) {
  try {
    if (!db) return;
    const {data} = await db.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch("/api/community/notify-moderation", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ type, id }),
      keepalive: true,
    });
  } catch { /* notification is best-effort */ }
}

export default function CommunityBoard({
  focusPostId,
  moderation = false,
  hidden = [],
  welcomeFilm,
}: {
  focusPostId?: string;
  moderation?: boolean;
  hidden?: HiddenSpot[];
  welcomeFilm?: { src: string; poster: string } | null;
}) {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];
  const [user, setUser] = useState<User | null>(null);
  const [moderator, setModerator] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [likes, setLikes] = useState<Like[]>([]);
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [kind, setKind] = useState<"story" | "question">("story");
  const [kindFilter, setKindFilter] = useState("all");
  const [placeFilter, setPlaceFilter] = useState("all");
  const [place, setPlace] = useState("");
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [picture, setPicture] = useState<File | null>(null);
  const [picturePreview, setPicturePreview] = useState("");
  const [consent, setConsent] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const [replyPost, setReplyPost] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginSent, setLoginSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [pendingComments, setPendingComments] = useState<Comment[]>([]);
  const [unseen, setUnseen] = useState<string[]>([]);
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [composerVisible, setComposerVisible] = useState(true);
  const heroRef = useRef<HTMLElement | null>(null);
  const composerRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    setLang(navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en");
    try {
      const saved = JSON.parse(window.localStorage.getItem("gvs-community-draft") || "{}");
      if (typeof saved.body === "string") setBody(saved.body);
      if (typeof saved.name === "string") setName(saved.name);
      if (saved.kind === "story" || saved.kind === "question") setKind(saved.kind);
      if (typeof saved.place === "string") setPlace(saved.place);
    } catch { /* Private browsing can disable storage. */ }
    setDraftReady(true);
    if (!db) return;
    void db.auth.getUser().then(({data}) => setUser(data.user));
    const {data:{subscription}} = db.auth.onAuthStateChange((_event,session) => {
      setUser(session?.user || null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    try {
      window.localStorage.setItem("gvs-community-draft", JSON.stringify({body, name, kind, place}));
    } catch { /* Draft is optional. */ }
  }, [body, name, kind, place, draftReady]);

  /* Scroll reveals and hero parallax: transform/opacity only, and nothing at all
     when the visitor asks for reduced motion. */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (calm.matches || !("IntersectionObserver" in window)) {
      nodes.forEach(n => { n.dataset.shown = "true"; });
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { (e.target as HTMLElement).dataset.shown = "true"; io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    nodes.forEach(n => io.observe(n));

    let frame = 0;
    const hero = heroRef.current;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!hero) return;
        const y = window.scrollY;
        if (y < hero.offsetHeight + 120) hero.style.setProperty("--py", (y * 0.16).toFixed(1) + "px");
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [loading, posts.length, lang]);

  /* Hide the floating button while the composer itself is on screen. */
  useEffect(() => {
    const node = composerRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setComposerVisible(e.isIntersecting), { threshold: 0.12 });
    io.observe(node);
    return () => io.disconnect();
  }, [moderation, focusPostId, loading]);

  useEffect(() => {
    if (!picture) { setPicturePreview(""); return; }
    const objectUrl = URL.createObjectURL(picture);
    setPicturePreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [picture]);

  useEffect(() => {
    if (!db || !user) { setModerator(false); return; }
    let active = true;
    void db.from("gvs_community_moderators").select("user_id").eq("user_id", user.id).maybeSingle()
      .then(({data}) => { if (active) setModerator(Boolean(data)); });
    return () => { active = false; };
  }, [user]);

  const loadFeed = useCallback(async () => {
    if (!db) { setLoading(false); return; }
    if (moderation && !moderator) { setPosts([]); setPendingComments([]); setLoading(false); return; }
    setLoading(true);
    let q = db.from("gvs_community_posts")
      .select("id,author_id,author_name,body,kind,place,language,image_path,status,created_at")
      .order("created_at", {ascending:false}).limit(60);
    if (focusPostId) q = q.eq("id", focusPostId);
    else if (moderation) q = q.eq("status", "pending");
    else if (user) q = q.or("status.eq.published,author_id.eq." + user.id);
    else q = q.eq("status", "published");
    const {data, error} = await q;
    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }
    const fresh = (data || []) as Post[];
    setPosts(fresh);
    if (moderation) {
      const withImages = fresh.filter(p => p.image_path);
      const signed = await Promise.all(withImages.map(async p => {
        const {data: signedData} = await db!.storage.from(BUCKET).createSignedUrl(p.image_path!,3600);
        return [p.id,signedData?.signedUrl||""] as const;
      }));
      setPhotos(Object.fromEntries(signed));
      /* Fail safe: if the storage policy did not let this moderator open a pending
         photo, say so and block approval. Rejecting stays available. */
      setUnseen(signed.filter(([,u]) => !u).map(([id]) => id));
      const {data: awaiting} = await db.from("gvs_community_comments")
        .select("id,post_id,author_id,author_name,body,status,created_at")
        .eq("status","pending").order("created_at",{ascending:true}).limit(100);
      setPendingComments((awaiting || []) as Comment[]);
      setLoading(false);
      return;
    }
    const ids = fresh.map(p => p.id);
    if (!ids.length) { setComments({}); setLikes([]); setPhotos({}); setLoading(false); return; }
    const [commentResult, likeResult] = await Promise.all([
      db.from("gvs_community_comments").select("id,post_id,author_id,author_name,body,status,created_at").in("post_id",ids).order("created_at",{ascending:true}).limit(250),
      db.from("gvs_community_likes").select("post_id,user_id").in("post_id",ids).limit(3000)
    ]);
    const grouped: Record<string, Comment[]> = {};
    ((commentResult.data || []) as Comment[]).forEach(c => { (grouped[c.post_id] ||= []).push(c); });
    setComments(grouped);
    setLikes((likeResult.data || []) as Like[]);
    const withImages = fresh.filter(p => p.image_path);
    const signed = await Promise.all(withImages.map(async p => {
      const {data: signedData} = await db!.storage.from(BUCKET).createSignedUrl(p.image_path!, 3600);
      return [p.id, signedData?.signedUrl || ""] as const;
    }));
    setPhotos(Object.fromEntries(signed));
    setLoading(false);
  }, [user, focusPostId, moderation, moderator]);

  useEffect(() => { void loadFeed(); }, [loadFeed]);

  const filtered = useMemo(() => posts.filter(p =>
    (kindFilter === "all" || p.kind === kindFilter)
    && (placeFilter === "all" || p.place === placeFilter)
  ), [posts, kindFilter, placeFilter]);

  const requireLogin = () => { setLoginOpen(true); setMessage(t.loginRequired); };

  const openComposer = (next: "story" | "question", seed?: string) => {
    setKind(next);
    if (seed) setBody(seed);
    composerRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    composerRef.current?.querySelector("textarea")?.focus({ preventScroll: true });
  };

  async function signIn(event: FormEvent) {
    event.preventDefault();
    if (!db || !loginEmail.trim()) return;
    setBusy(true); setMessage("");
    const {error} = await db.auth.signInWithOtp({
      email: loginEmail.trim(),
      options: {emailRedirectTo: window.location.origin + "/community"}
    });
    setBusy(false);
    if (error) setMessage(error.message);
    else setLoginSent(true);
  }

  async function googleSignIn() {
    if (!db) return;
    const {error} = await db.auth.signInWithOAuth({
      provider:"google", options:{redirectTo:window.location.origin + "/community"}
    });
    if (error) setMessage(error.message);
  }

  async function publish(event: FormEvent) {
    event.preventDefault();
    if (!db) return;
    if (body.trim().length < 3) { setMessage(t.needText); return; }
    if (body.length > 10000) { setMessage(t.tooLong); return; }
    if (picture && !consent) { setMessage(t.consentNeeded); return; }
    if (!user) { requireLogin(); return; }
    setBusy(true); setMessage("");
    let image_path: string | null = null;
    if (picture) {
      const ext = picture.type === "image/png" ? "png" : picture.type === "image/webp" ? "webp" : "jpg";
      image_path = user.id + "/" + crypto.randomUUID() + "." + ext;
      const {error:uploadError} = await db.storage.from(BUCKET).upload(image_path,picture,{contentType:picture.type,upsert:false});
      if (uploadError) { setMessage(t.uploadError + " " + uploadError.message); setBusy(false); return; }
    }
    const {data: inserted, error} = await db.from("gvs_community_posts").insert({
      author_id:user.id, author_name:(name || userName(user)).trim().slice(0,60),
      body:body.trim(), kind, place:place || null, language:lang, image_path, status:"pending"
    }).select("id").single();
    if (error) {
      if (image_path) await db.storage.from(BUCKET).remove([image_path]);
      setMessage(error.message); setBusy(false); return;
    }
    if (moderator && inserted?.id) {
      await db.from("gvs_community_posts").update({status:"published"}).eq("id",inserted.id);
    }
    if (!moderator && inserted?.id) void notifyModeration("post", inserted.id);
    setBody(""); setPicture(null); setPlace(""); setKind("story"); setConsent(false);
    setMessage(moderator ? t.live : t.postSuccess);
    setBusy(false);
    await loadFeed();
  }

  function pickPhoto(event: ChangeEvent<HTMLInputElement>) {
    const f = event.target.files?.[0];
    if (!f) return;
    if (!["image/jpeg","image/png","image/webp"].includes(f.type) || f.size > 5*1024*1024) {
      setMessage(t.smallFile); event.target.value = ""; return;
    }
    setPicture(f); setConsent(false); setMessage("");
  }

  async function submitComment(postId: string) {
    if (!db) return;
    if (!user) { requireLogin(); return; }
    if (replyText.trim().length < 2 || replyText.length > 2000) return;
    setBusy(true); setMessage("");
    const {data: inserted, error} = await db.from("gvs_community_comments").insert({
      post_id:postId,author_id:user.id,author_name:userName(user),
      body:replyText.trim(),status:"pending"
    }).select("id").single();
    if (error) { setMessage(error.message); setBusy(false); return; }
    if (moderator && inserted?.id) {
      await db.from("gvs_community_comments").update({status:"published"}).eq("id",inserted.id);
    }
    if (!moderator && inserted?.id) void notifyModeration("comment", inserted.id);
    setReplyText(""); setReplyPost(null);
    setMessage(moderator ? t.live : t.replySuccess);
    setBusy(false); await loadFeed();
  }

  async function toggleLike(postId: string) {
    if (!db) return;
    if (!user) { requireLogin(); return; }
    const liked = likes.some(l => l.post_id === postId && l.user_id === user.id);
    const q = db.from("gvs_community_likes");
    const {error} = liked
      ? await q.delete().eq("post_id",postId).eq("user_id",user.id)
      : await q.insert({post_id:postId,user_id:user.id});
    if (error) setMessage(error.message);
    else await loadFeed();
  }

  async function moderate(table: "gvs_community_posts" | "gvs_community_comments", id: string, status: "published" | "rejected") {
    if (!db || !moderator) return;
    setBusy(true); setMessage("");
    const {error} = await db.from(table).update({status}).eq("id",id);
    if (error) setMessage(error.message);
    setBusy(false); await loadFeed();
  }

  /* Copies only what the visitor has written themselves, and only when they ask.
     No template, no rating, no AI text, nothing automatic. */
  async function copyOwnText() {
    const own = body.trim();
    if (!own) return;
    try { await navigator.clipboard.writeText(own); setMessage(t.mapsCopied); }
    catch { window.prompt(t.mapsCopy, own); }
  }

  async function sharePost(id: string) {
    const shareUrl = window.location.origin + "/community/post/" + id;
    try { await navigator.clipboard.writeText(shareUrl); setMessage(lang === "vi" ? "Đã sao chép liên kết bài viết." : "Story link copied."); }
    catch { window.prompt("Copy link",shareUrl); }
  }

  const feedOpen = !moderation && !focusPostId;

  return <main className={styles.page}>
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.logo}>GoVietStay<span> Community</span></Link>
        <div className={styles.headerRight}>
          <div className={styles.langPick}>
            <button type="button" className={lang==="vi"?styles.activeLang:""} onClick={()=>setLang("vi")}>VI</button>
            <span>/</span>
            <button type="button" className={lang==="en"?styles.activeLang:""} onClick={()=>setLang("en")}>EN</button>
          </div>
          {moderator && !moderation && <Link className={styles.moderatorLink} href="/community/moderate">{t.moderator}</Link>}
          {user ? <button className={styles.ghostButton} onClick={()=>void db?.auth.signOut()}>{t.signOut}</button>
            : <button className={styles.ghostButton} onClick={()=>setLoginOpen(true)}>{t.signIn}</button>}
        </div>
      </div>
    </header>

    <section className={styles.hero} ref={heroRef}>
      <div className={styles.heroMedia} aria-hidden="true">
        <img src="/community/hero-da-nang.webp"
          srcSet="/community/hero-da-nang-sm.webp 760w, /community/hero-da-nang.webp 1280w"
          sizes="100vw" alt="" width={1280} height={687} fetchPriority="high" decoding="async" />
      </div>
      <div className={styles.heroVeil} aria-hidden="true" />
      <div className={styles.heroGrain} aria-hidden="true" />
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>{moderation ? t.community : t.eyebrow}</p>
        <h1>{moderation ? t.adminTitle : t.lead}</h1>
        {!moderation && <p className={styles.heroSupport}>{t.leadEm}</p>}
        <p>{moderation ? t.approval : t.intro}</p>
        {feedOpen && <div className={styles.heroActions}>
          <button type="button" className={styles.heroLink} onClick={()=>openComposer("story")}><IconCamera />{t.fab}</button>
          <button type="button" className={styles.heroLinkGhost} onClick={()=>openComposer("question", t.startQuestion + " ")}><IconChat />{t.askLocal}</button>
        </div>}
        {feedOpen && <p className={styles.heroFoot}>
          <span>{t.heroPoint1}</span><span>{t.heroPoint2}</span><span>{t.heroPoint3}</span>
        </p>}
      </div>
    </section>

    {feedOpen && <div className={styles.doors} data-reveal>
      <span className={`${styles.doorsLine} ${styles.reveal}`} data-reveal aria-hidden="true" />
      <button type="button" className={`${styles.door} ${styles.reveal}`} data-reveal onClick={()=>openComposer("story")}>
        <span className={styles.doorMark}><IconCamera /></span>
        <span><b>{t.doorMoment}</b><small>{t.doorMomentSub}</small></span>
      </button>
      <button type="button" className={`${styles.door} ${styles.reveal}`} data-reveal onClick={()=>openComposer("question", t.startQuestion + " ")}>
        <span className={styles.doorMark}><IconChat /></span>
        <span><b>{t.doorAsk}</b><small>{t.doorAskSub}</small></span>
      </button>
      <a className={`${styles.door} ${styles.reveal}`} data-reveal href="#hidden">
        <span className={styles.doorMark}><IconCompass /></span>
        <span><b>{t.doorHidden}</b><small>{t.doorHiddenSub}</small></span>
      </a>
    </div>}

    <div className={styles.layout}>
      <div className={styles.mainColumn}>
        {focusPostId && <Link className={styles.backLink} href="/community">← {t.back}</Link>}
        {moderation && !moderator ? <div className={styles.panel}><p>{user ? t.adminDenied : t.loginRequired}</p><button className={styles.secondaryButton} onClick={()=>setLoginOpen(true)}>{t.signIn}</button></div> : null}

        {feedOpen && <form id="write" ref={composerRef} className={`${styles.composer} ${styles.reveal}`} data-reveal onSubmit={publish}>
          <div className={styles.composerTop}>
            <div className={styles.avatar}>{(name || userName(user)).trim().charAt(0).toUpperCase()}</div>
            <div><strong>{t.compose}</strong><p>{t.noTitle}</p></div>
          </div>
          <div className={styles.switcher} role="group" aria-label="Post type">
            <button type="button" onClick={()=>setKind("story")} className={kind==="story"?styles.selected:""}>{t.stories}</button>
            <button type="button" onClick={()=>setKind("question")} className={kind==="question"?styles.selected:""}>{t.questions}</button>
          </div>
          <textarea aria-label={kind==="story"?t.compose:t.question} value={body}
            onChange={e=>setBody(e.target.value)} maxLength={10000}
            placeholder={kind==="question"?t.question:t.compose} rows={4} />
          <details className={styles.optionalDetails}><summary>{lang === "vi" ? "Thêm tên hoặc địa điểm (tùy chọn)" : "Add name or place (optional)"}</summary>
          <div className={styles.composeOptions}>
            <input className={styles.nameField} aria-label={t.name} placeholder={t.name+" (optional)"} maxLength={60} value={name} onChange={e=>setName(e.target.value)}/>
            <select aria-label={t.place} value={place} onChange={e=>setPlace(e.target.value)}>
              <option value="">{t.place}</option>
              {PLACES.map(p=><option value={p} key={p}>{p}</option>)}
            </select>
          </div></details>
          <div className={styles.composeBottom}>
            <label className={styles.photoButton}>
              <IconCamera />{t.photo}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pickPhoto} />
            </label>
            {picture && <span className={styles.filename}>{picture.name} <button type="button" onClick={()=>{setPicture(null);setConsent(false);}} aria-label={t.cancel}>×</button></span>}
            <span className={styles.count}>{body.length}/10000</span>
            <button className={styles.primaryButton} disabled={busy || body.trim().length < 3} type="submit">{busy?t.working:t.publish}</button>
          </div>
          {picturePreview && <img className={styles.thumb} src={picturePreview} alt={t.preview} />}
          {picture && <label className={styles.consent}>
            <input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} />
            <span>{t.consent}</span>
          </label>}
          <p className={styles.finePrint}>{t.autoDraft} {t.approval}</p>
        </form>}

        {feedOpen && <div className={styles.sectionHead}>
          <h2>{t.feedTitle}</h2>
          <p>{t.feedSub}</p>
        </div>}

        {feedOpen && <div className={styles.filters}>
          <div className={styles.switcher}>
            <button className={kindFilter==="all"?styles.selected:""} onClick={()=>setKindFilter("all")}>{t.all}</button>
            <button className={kindFilter==="story"?styles.selected:""} onClick={()=>setKindFilter("story")}>{t.stories}</button>
            <button className={kindFilter==="question"?styles.selected:""} onClick={()=>setKindFilter("question")}>{t.questions}</button>
          </div>
          <select aria-label={t.place} value={placeFilter} onChange={e=>setPlaceFilter(e.target.value)}>
            <option value="all">{t.allPlaces}</option>
            {PLACES.map(p=><option value={p} key={p}>{p}</option>)}
          </select>
        </div>}

        {message && <div className={styles.notice} role="status">{message}<button type="button" onClick={()=>setMessage("")} aria-label="Close">×</button></div>}
        {!db && <div className={styles.panel}>{t.setup}</div>}
        {db && loading && <div className={styles.panel}>{t.loading}</div>}

        {db && !loading && (!moderation || moderator) && (moderation?posts:filtered).map(post => <article className={`${styles.post} ${styles.reveal}`} data-reveal key={post.id}>
          <div className={styles.postHeading}>
            <div className={styles.avatarSmall}>{post.author_name.charAt(0).toUpperCase()}</div>
            <div className={styles.postAuthor}>
              <strong>{post.author_name}</strong>
              <div className={styles.meta}>{fmt(post.created_at,lang)}{post.place?" · "+post.place:""}</div>
            </div>
            {post.status==="pending" && <span className={styles.pending}>{t.pending}</span>}
          </div>
          <span className={`${styles.kindTag} ${post.kind==="question"?styles.tagQuestion:styles.tagStory}`}>{post.kind==="question"?t.questions:t.stories}</span>
          <p className={styles.postText}>{post.body}</p>
          {photos[post.id] && <img className={styles.postImage} src={photos[post.id]} alt={"Travel photo shared by "+post.author_name} loading="lazy"/>}
          {moderation ? <>
            {unseen.includes(post.id) && <p className={styles.unseen} role="alert">{t.unseenPhoto}</p>}
            <div className={styles.modActions}>
              <button disabled={busy || unseen.includes(post.id)} onClick={()=>void moderate("gvs_community_posts",post.id,"published")}>{t.approve}</button>
              <button disabled={busy} onClick={()=>void moderate("gvs_community_posts",post.id,"rejected")}>{t.reject}</button>
            </div>
          </> : <>
            <div className={styles.actions}>
              <button onClick={()=>void toggleLike(post.id)} disabled={post.status!=="published"} className={likes.some(l=>l.post_id===post.id&&l.user_id===user?.id)?styles.liked:""}>
                <IconHeart filled={likes.some(l=>l.post_id===post.id&&l.user_id===user?.id)} />{t.like} ({likes.filter(l=>l.post_id===post.id).length})
              </button>
              <button onClick={()=>post.status==="published"?(setReplyPost(replyPost===post.id?null:post.id),setReplyText("")):null}>{t.reply} ({comments[post.id]?.length||0})</button>
              {post.status==="published" && <button onClick={()=>void sharePost(post.id)}>{t.share}</button>}
              {!focusPostId && post.status==="published" && <Link href={"/community/post/"+post.id}>{t.view}</Link>}
            </div>
            {(comments[post.id]?.length || 0)>0 && <div className={styles.replies}>{comments[post.id].map(c=><div className={styles.reply} key={c.id}>
              <strong>{c.author_name}</strong><span>{fmt(c.created_at,lang)}</span>
              {c.status!=="published" && <small>{t.pending}</small>}
              <p>{c.body}</p>
            </div>)}</div>}
            {replyPost===post.id && <div className={styles.replyForm}>
              <textarea value={replyText} onChange={e=>setReplyText(e.target.value)} rows={2} maxLength={2000} placeholder={t.replyHint}/>
              <div className={styles.replyButtons}>
                <button onClick={()=>{setReplyPost(null);setReplyText("");}} className={styles.ghostButton}>{t.cancel}</button>
                <button disabled={busy||replyText.trim().length<2} className={styles.primaryButton} onClick={()=>void submitComment(post.id)}>{t.submitReply}</button>
              </div>
            </div>}
          </>}
        </article>)}

        {moderation && moderator && pendingComments.length>0 && <section className={styles.commentQueue}>
          <h2>{t.comments} ({pendingComments.length})</h2>
          {pendingComments.map(c=><div key={c.id} className={styles.panel}>
            <div className={styles.meta}>{c.author_name} · {fmt(c.created_at,lang)}</div>
            <p>{c.body}</p>
            <Link href={"/community/post/"+c.post_id}>{t.view}</Link>
            <div className={styles.modActions}>
              <button disabled={busy} onClick={()=>void moderate("gvs_community_comments",c.id,"published")}>{t.approve}</button>
              <button disabled={busy} onClick={()=>void moderate("gvs_community_comments",c.id,"rejected")}>{t.reject}</button>
            </div>
          </div>)}
        </section>}
        {db && !loading && (moderation? moderator && !posts.length && !pendingComments.length:!filtered.length) &&
          <div className={styles.empty}>
            <b>{moderation?t.moderationEmpty:posts.length?t.emptyFilter:t.emptyTitle}</b>
            {!moderation && !posts.length && <span>{t.empty}</span>}
            {!moderation && !posts.length && <div className={styles.emptyLinks}>
              <button type="button" onClick={()=>openComposer("story")}>{t.fab}</button>
              <Link href="/secret">{t.doorHidden} →</Link>
              <Link href="/visa">{lang === "vi" ? "Visa và nhập cảnh" : "Visa and entry"} →</Link>
            </div>}
          </div>}

        {feedOpen && welcomeFilm && <section className={styles.reveal} data-reveal aria-labelledby="film-heading">
          <div className={styles.sectionHead}>
            <h2 id="film-heading">{t.filmTitle}</h2>
            <p>{t.filmIntro}</p>
          </div>
          {/* Nothing downloads until the visitor presses play: preload="none",
              poster only, no autoplay and no sound before they choose. */}
          <div className={styles.film}>
            {filmPlaying
              ? <video src={welcomeFilm.src} poster={welcomeFilm.poster} controls autoPlay playsInline preload="none" aria-label={t.filmTitle} />
              : <>
                <img src={welcomeFilm.poster} alt="" width={1100} height={619} loading="lazy" decoding="async" />
                <button type="button" className={styles.filmOverlay} onClick={()=>setFilmPlaying(true)} aria-label={t.filmPlay}>
                  <span className={styles.filmPlay} aria-hidden="true">▶</span>
                  <span className={styles.filmLen} aria-hidden="true">21s</span>
                </button>
              </>}
          </div>
          <p className={styles.finePrint}>{t.filmSub} · {t.filmNote}</p>
        </section>}

        {feedOpen && <section id="ask" className={styles.reveal} data-reveal>
          <div className={styles.sectionHead}>
            <h2>{t.boardTitle}</h2>
            <p>{t.boardSub}</p>
          </div>
          <ol className={styles.journey}>
            {([
              [t.boardQ1, t.boardA1, "/visa", lang === "vi" ? "Visa và nhập cảnh" : "Visa and entry"],
              [t.boardQ2, t.boardA2, "/esim", lang === "vi" ? "eSIM và dữ liệu" : "eSIM and data"],
              [t.boardQ3, t.boardA3, "/travel", lang === "vi" ? "Đón sân bay" : "Airport pick-up"],
              [t.boardQ4, t.boardA4, "/local-food", lang === "vi" ? "Ẩm thực địa phương" : "Local food"],
              [t.boardQ5, t.boardA5, "/secret", lang === "vi" ? "Hidden Vietnam" : "Hidden Vietnam"],
            ] as const).map(([q, a, href, label]) => <li className={styles.stop} key={href}>
              <h3>{q}</h3>
              <p>{a}</p>
              <div className={styles.stopActions}>
                <Link href={href}>{label} →</Link>
                <button type="button" onClick={()=>openComposer("question", q + "\n\n")}>{t.boardAsk}</button>
              </div>
            </li>)}
          </ol>
          <p className={styles.finePrint}>{t.editorial}</p>
        </section>}

        {feedOpen && hidden.length > 0 && <section id="hidden" className={styles.reveal} data-reveal>
          <div className={styles.sectionHead}>
            <h2>{t.hiddenTitle}</h2>
            <p>{t.hiddenSub}</p>
          </div>
          <div className={styles.rail}>
            {hidden.map(spot => <Link className={styles.railCard} key={spot.slug} href={"/secret/" + spot.slug}>
              <img src={spot.image} alt="" width={600} height={420} loading="lazy" decoding="async" />
              <span className={styles.railBody}>
                <span className={styles.railNum}>{spot.number} · {spot.area}</span>
                <b>{spot.title}</b>
                <small>{spot.subtitle}</small>
              </span>
            </Link>)}
          </div>
          <p className={styles.finePrint}>{t.editorial} · <Link href="/secret">/secret</Link></p>
        </section>}

        {feedOpen && <section className={`${styles.maps} ${styles.reveal}`} data-reveal>
          <h2>{t.mapsTitle}</h2>
          <p>{t.mapsLead}</p>
          <ul className={styles.mapsRules}>
            <li>{t.mapsRule1}</li>
            <li>{t.mapsRule2}</li>
            <li>{t.mapsRule3}</li>
          </ul>
          <div className={styles.mapsActions}>
            <a href={kazakhstanMapsProfile} target="_blank" rel="noopener noreferrer nofollow">{t.mapsOpen} ↗</a>
            <button type="button" disabled={!body.trim()} onClick={()=>void copyOwnText()}>{t.mapsCopy}</button>
          </div>
          <p className={styles.finePrint}>{t.mapsFine} <a href="https://support.google.com/contributionpolicy/answer/7400114" target="_blank" rel="noopener noreferrer nofollow">{t.mapsPolicy} ↗</a></p>
        </section>}
      </div>

      {!moderation && <aside className={styles.aside}>
        <div className={`${styles.asideBox} ${styles.reveal}`} data-reveal>
          <h2>{t.tips}</h2>
          <button onClick={()=>openComposer("story", t.tip1)}>{t.tip1}</button>
          <button onClick={()=>openComposer("story", t.tip2)}>{t.tip2}</button>
          <button onClick={()=>openComposer("question", t.tip3)}>{t.tip3}</button>
        </div>
        <div className={`${styles.helpBox} ${styles.reveal}`} data-reveal>
          <h2>{t.helpTitle}</h2>
          <p>{t.helpSub}</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <p className={styles.asideTagline}>{t.subtitle}</p>
        <Link className={styles.homeLink} href="/">GoVietStay.com</Link>
      </aside>}
    </div>

    {feedOpen && <button type="button" className={`${styles.fab} ${composerVisible?styles.fabHidden:""}`} onClick={()=>openComposer("story")}>
      <IconCamera />{t.fab}
    </button>}

    {loginOpen && <div className={styles.modalOverlay} role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setLoginOpen(false);}}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="community-login">
        <button className={styles.close} onClick={()=>setLoginOpen(false)} aria-label={t.cancel}>×</button>
        <h2 id="community-login">{t.signIn}</h2>
        <p>{loginSent?t.sent:t.emailHelp}</p>
        {!loginSent && <><form onSubmit={signIn}>
          <input type="email" required aria-label={t.email} placeholder={t.email} value={loginEmail} onChange={e=>setLoginEmail(e.target.value)}/>
          <button className={styles.primaryButton} disabled={busy} type="submit">{busy?t.working:t.sendLink}</button>
        </form>
        <button className={styles.googleButton} type="button" onClick={()=>void googleSignIn()}>{t.google}</button></>}
        {message && <p role="status">{message}</p>}
      </div>
    </div>}
  </main>;
}
