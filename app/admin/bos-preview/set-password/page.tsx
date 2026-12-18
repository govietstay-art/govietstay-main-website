import {notFound} from "next/navigation";
import BosSetPassword from "../../../../components/admin-v5/bos/BosSetPassword";
import {isBosBranch, stagingConfig} from "../../../../lib/bos/preview";

export const metadata = {title: "GoVietStay Admin · Đặt mật khẩu", robots: {index: false, follow: false}};
export default function SetPasswordPage() {
  if (!isBosBranch({VERCEL_ENV: process.env.VERCEL_ENV, VERCEL_GIT_COMMIT_REF: process.env.VERCEL_GIT_COMMIT_REF})) notFound();
  const cfg = stagingConfig({GVS_CI_STAGING_URL: process.env.GVS_CI_STAGING_URL, GVS_CI_STAGING_PUBLISHABLE_KEY: process.env.GVS_CI_STAGING_PUBLISHABLE_KEY});
  if (!cfg) return <main><h1>Bản thử chưa mở</h1></main>;
  return <BosSetPassword {...cfg} />;
}
