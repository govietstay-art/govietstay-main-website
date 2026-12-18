import {notFound} from "next/navigation";
import BosOwnerPreview from "../../../components/admin-v5/bos/BosOwnerPreview";
import {isBosBranch, stagingConfig} from "../../../lib/bos/preview";

export const metadata = {title: "GoVietStay Admin · BOS 2027 (bản thử)", robots: {index: false, follow: false}};
export default function BosPreviewPage() {
  if (!isBosBranch({VERCEL_ENV: process.env.VERCEL_ENV, VERCEL_GIT_COMMIT_REF: process.env.VERCEL_GIT_COMMIT_REF})) notFound();
  const cfg = stagingConfig({GVS_CI_STAGING_URL: process.env.GVS_CI_STAGING_URL, GVS_CI_STAGING_PUBLISHABLE_KEY: process.env.GVS_CI_STAGING_PUBLISHABLE_KEY});
  if (!cfg) return <main><h1>Bản thử chưa mở</h1><p>Thiếu cấu hình xác thực staging. Không kết nối dữ liệu thật.</p></main>;
  return <BosOwnerPreview {...cfg} />;
}
