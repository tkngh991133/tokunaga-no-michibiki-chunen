// 数字をすべて1桁（マスターナンバー11/22/33は除く）になるまで足し合わせる
function reduceNumber(n: number, keepMaster = true): number {
  let num = n;
  while (num > 9) {
    if (keepMaster && (num === 11 || num === 22 || num === 33)) return num;
    num = String(num)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return num;
}

// 軸A: ライフパスナンバー（生年月日から算出、固定値）
export function calcLifePathNumber(year: number, month: number, day: number): number {
  const total = year
    .toString()
    .split("")
    .reduce((s, d) => s + Number(d), 0) + month + day;
  return reduceNumber(total);
}

// 軸B: 姓名ナンバー（ローマ字ピタゴラス式応用、固定値）
const LETTER_MAP: Record<string, number> = {
  a: 1, j: 1, s: 1,
  b: 2, k: 2, t: 2,
  c: 3, l: 3, u: 3,
  d: 4, m: 4, v: 4,
  e: 5, n: 5, w: 5,
  f: 6, o: 6, x: 6,
  g: 7, p: 7, y: 7,
  h: 8, q: 8, z: 8,
  i: 9, r: 9,
};

export function calcNameNumber(romajiFullName: string): number {
  const letters = romajiFullName.toLowerCase().replace(/[^a-z]/g, "");
  const total = letters
    .split("")
    .reduce((sum, ch) => sum + (LETTER_MAP[ch] ?? 0), 0);
  return reduceNumber(total);
}

// 軸C: パーソナルデーナンバー（生年月日＋今日の日付、毎日変動）
export function calcPersonalDayNumber(
  birthMonth: number,
  birthDay: number,
  today: Date = new Date()
): number {
  const y = today.getFullYear();
  const m = today.getMonth() + 1;
  const d = today.getDate();

  const digitsSum = (n: number) =>
    String(n)
      .split("")
      .reduce((s, ch) => s + Number(ch), 0);

  const total =
    digitsSum(birthMonth) + digitsSum(birthDay) + digitsSum(y) + digitsSum(m) + digitsSum(d);

  return reduceNumber(total, false); // パーソナルデーはマスターナンバー扱いしない一般的慣習
}

export const NUMBER_MEANING: Record<number, string> = {
  1: "始まり・自立・自分から動く力",
  2: "調和・受け止め・ペースを合わせる力",
  3: "表現・social・軽やかさで人を惹きつける力",
  4: "安定・積み重ね・着実に築く力",
  5: "変化・自由・新しい風を呼び込む力",
  6: "調和・責任・誰かのために動く力",
  7: "内省・見極め・深く知ってから動く力",
  8: "現実的な力・達成・関係を結実させる力",
  9: "包容・手放し・大きな視点で見る力",
  11: "直感・気づき（マスターナンバー）",
  22: "実現・構築（マスターナンバー）",
  33: "無償の愛・奉仕（マスターナンバー）",
};
