// Phone-friendly photo handling: resize in the browser, WebP where the browser
// can encode it, JPEG otherwise (Safari often returns PNG for WebP requests).
export interface Processed { dataUrl: string; mime: string; bytes: number; width: number; height: number }

const MAX_EDGE = 1600;
const TARGET = 350 * 1024;
const HARD_LIMIT = 2 * 1024 * 1024;

function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      const heic = /heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
      reject(new Error(heic
        ? "Trình duyệt này chưa đọc được ảnh HEIC. Trên iPhone, hãy chọn ảnh từ Thư viện ảnh (máy tự chuyển sang JPG) hoặc đặt Cài đặt › Camera › Định dạng › Tương thích nhất."
        : "Không đọc được ảnh này. Hãy chọn ảnh JPG, PNG hoặc WebP."));
    };
    img.src = url;
  });
}

function encode(canvas: HTMLCanvasElement, mime: string, q: number): Promise<Blob | null> {
  return new Promise(res => canvas.toBlob(res, mime, q));
}

function toDataUrl(b: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("Không đọc được ảnh sau khi nén."));
    r.readAsDataURL(b);
  });
}

let webpOk: boolean | null = null;
async function canEncodeWebp(): Promise<boolean> {
  if (webpOk !== null) return webpOk;
  const c = document.createElement("canvas"); c.width = c.height = 2;
  const b = await encode(c, "image/webp", 0.8);
  webpOk = !!b && b.type === "image/webp";
  return webpOk;
}

export async function processPhoto(file: File): Promise<Processed> {
  if (file.size > 30 * 1024 * 1024) throw new Error("Ảnh gốc lớn hơn 30 MB, hãy chọn ảnh khác.");
  if (file.type && !file.type.startsWith("image/")) throw new Error("Tệp này không phải ảnh.");
  const img = await loadImage(file);
  try {
    const mime = (await canEncodeWebp()) ? "image/webp" : "image/jpeg";
    const ratio = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
    let best: Blob | null = null; let w = 0; let h = 0;
    for (const f of [1, 0.8, 0.64]) {
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.naturalWidth * ratio * f));
      c.height = Math.max(1, Math.round(img.naturalHeight * ratio * f));
      const ctx = c.getContext("2d");
      if (!ctx) throw new Error("Trình duyệt không xử lý được ảnh.");
      ctx.drawImage(img, 0, 0, c.width, c.height);
      for (const q of [0.82, 0.7, 0.58]) {
        const b = await encode(c, mime, q);
        if (!b) continue;
        if (!best || b.size < best.size) { best = b; w = c.width; h = c.height; }
        if (b.size <= TARGET) return { dataUrl: await toDataUrl(b), mime: b.type || mime, bytes: b.size, width: c.width, height: c.height };
      }
    }
    if (!best || best.size > HARD_LIMIT) throw new Error("Ảnh sau khi nén vẫn quá lớn, hãy chọn ảnh khác.");
    return { dataUrl: await toDataUrl(best), mime: best.type || mime, bytes: best.size, width: w, height: h };
  } finally {
    URL.revokeObjectURL(img.src);
  }
}
