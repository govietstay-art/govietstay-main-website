// Offline rehearsal only. This is not a review authority or a persistent queue.
export const kinds=["correction","knowledge","booking","psychology"];
export const audiences=["public","staff","owner"];
export const languages=["en","ru","vi"];
/** @param {{kind:string,audience:string,language:string,question:string,answer:string,source:string,checked:string,reviewBy:string,regression:string,checks:boolean[]}} d */
function validDay(value){
 return typeof value==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
}
export function validateDraft(d,now=Date.now()){
 const issues=[];
 if(!kinds.includes(d.kind)||!audiences.includes(d.audience)||!languages.includes(d.language))issues.push("Phân loại không hợp lệ.");
 const fields=[d.question,d.answer,d.source,d.regression];
 if(fields.some(v=>typeof v!=="string"||!v.trim()||v.length>650))issues.push("Điền đủ tình huống, câu trả lời, nguồn và ví dụ kiểm thử (tối đa 650 ký tự mỗi mục).");
 const today=Number.isFinite(now)&&Math.abs(now)<8.63e15?new Date(now+7*3600000).toISOString().slice(0,10):"";
 if(!today||!validDay(d.checked)||!validDay(d.reviewBy)||d.checked>today||d.reviewBy<=today||d.reviewBy<=d.checked)issues.push("Ngày kiểm chứng không được ở tương lai; hạn rà soát phải sau hôm nay và ngày kiểm chứng.");
 // Heuristic only, no claim of complete personal-data detection.
 if(fields.some(v=>typeof v==="string"&&/(?:[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\d[\s().+-]*){7,}|passport number|card number|password|\botp\b|số hộ chiếu|mật khẩu|номер паспорта|парол)/iu.test(v)))issues.push("Có dấu hiệu dữ liệu nhạy cảm. Hãy dùng tình huống giả lập đã ẩn danh.");
 if(!Array.isArray(d.checks)||d.checks.length!==4||!d.checks.every(x=>x===true))issues.push("Hoàn tất cả bốn bước tự kiểm tra.");
 return issues;
}
