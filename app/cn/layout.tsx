import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type {Metadata} from "next";

export const metadata:Metadata={
  ...rootMetadata,
  other:{
    "content-language":"zh-CN",
    "applicable-device":"pc,mobile",
    "format-detection":"telephone=no",
  }
};

function ChinaLayout({children}:{children:React.ReactNode}){
  return <div lang="zh-CN">{children}</div>;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="zh-CN"><ChinaLayout>{children}</ChinaLayout></RootDocument>;
}
