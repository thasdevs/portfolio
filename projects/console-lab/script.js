// ภารกิจ 1: ตัวแปรและชนิดข้อมูล
const nickname = "ธรรศ";
const level = 6;
const likesCoding = true;
console.log(
  `ภารกิจ 1: ${nickname} ชั้น ม.${level}`,
  `Likes to code: ${likesCoding}`
);
console.log(
  "ภารกิจ 1:",
  typeof nickname, typeof level, typeof likesCoding
);

// ภารกิจ 2: ฟังก์ชันคิดราคา
function calcTotal(price, qty) {
  return price * qty;
}
const loafTotal = calcTotal(25, 5);
console.log("ภารกิจ 2: ขนมปัง 5 ชิ้น", loafTotal, "บาท");

// ภารกิจ 3: ฟังก์ชันตัดเกรดด้วย if / else
function calcGrade(score) {
  if (score >= 15) {
    return "excellent";
  } else if (score >= 10) {
    return "pass";
  } else {
    return "needs improvement";
  }
}
console.log(
  "ภารกิจ 3:",
  calcGrade(15), calcGrade(10), calcGrade(7)
);
// ภารกิจ 4: Array ของสิ่งที่ชอบ
const favorites = [
  "บะหมี่หมูแดง", "ฟันดาบ", "เล่นเกม"
];
favorites.push("camping");
for (const item of favorites) {
  console.log("ภารกิจ 4: ชอบ", item);
}
const favCount = favorites.length;
console.log("ภารกิจ 4: ทั้งหมด", favCount, "อย่าง");
// ภารกิจ 5: Object แนะนำตัว + Array ของ Object
const me = {
  name: nickname,
  level: level,
  skills: ["HTML", "CSS", "JavaScript"]
};
const skillCount = me.skills.length;
console.log(
  `ภารกิจ 5: ${me.name} มีทักษะ ${skillCount} อย่าง`
);
const friends = [
  { name: "ไอซ์", score: 16 },
  { name: "แดง", score: 11 },
  { name: "สมชาย", score: 9 }
];
for (const friend of friends) {
  const grade = calcGrade(friend.score);
  console.log("ภารกิจ 5:", friend.name, grade);
}
