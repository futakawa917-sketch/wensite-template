"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const PROPERTY_TYPES = ["土地", "マンション", "戸建て"];

const PREFECTURES = [
  "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
  "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
  "新潟県","富山県","石川県","福井県","山梨県","長野県",
  "岐阜県","静岡県","愛知県","三重県",
  "滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県",
  "鳥取県","島根県","岡山県","広島県","山口県",
  "徳島県","香川県","愛媛県","高知県",
  "福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県",
];

export function HomeDiagnosisForm() {
  const router = useRouter();
  const [propertyType, setPropertyType] = useState("");
  const [prefecture, setPrefecture] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");

  const canSubmit = propertyType && prefecture && city && area && Number(area) > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const params = new URLSearchParams({ propertyType, prefecture, city, area });
    router.push(`/diagnosis?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-10 space-y-8 border-t-4 border-[#c8102e]">
      {/* STEP 01 */}
      <div>
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
          <span className="bg-[#0a1f3d] text-white text-xs font-black px-3 py-1 tracking-widest">STEP 01</span>
          <h3 className="font-[family-name:var(--font-noto-serif-jp)] font-black text-[#0a1f3d] text-lg">
            物件の種類をお選びください
          </h3>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {PROPERTY_TYPES.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setPropertyType(t)}
              className={`py-4 border-2 font-bold text-sm md:text-base transition-all ${
                propertyType === t
                  ? "border-[#c8102e] bg-[#c8102e] text-white"
                  : "border-gray-300 bg-white hover:border-[#0a1f3d] text-[#0a1f3d]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* STEP 02 */}
      <div>
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
          <span className="bg-[#0a1f3d] text-white text-xs font-black px-3 py-1 tracking-widest">STEP 02</span>
          <h3 className="font-[family-name:var(--font-noto-serif-jp)] font-black text-[#0a1f3d] text-lg">
            物件の所在地をお選びください
          </h3>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <select
            value={prefecture}
            onChange={(e) => setPrefecture(e.target.value)}
            className="w-full border-2 border-gray-300 px-4 py-3 font-bold text-[#0a1f3d] focus:border-[#c8102e] outline-none bg-white"
          >
            <option value="">都道府県を選択</option>
            {PREFECTURES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="市区町村を入力（例：世田谷区）"
            className="w-full border-2 border-gray-300 px-4 py-3 font-bold text-[#0a1f3d] focus:border-[#c8102e] outline-none bg-white placeholder:font-normal placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* STEP 03 */}
      <div>
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
          <span className="bg-[#0a1f3d] text-white text-xs font-black px-3 py-1 tracking-widest">STEP 03</span>
          <h3 className="font-[family-name:var(--font-noto-serif-jp)] font-black text-[#0a1f3d] text-lg">
            物件の面積をご入力ください
          </h3>
        </div>
        <div className="relative max-w-xs">
          <input
            type="number"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="80"
            className="w-full border-2 border-gray-300 px-4 py-3 pr-14 text-2xl font-black text-[#0a1f3d] focus:border-[#c8102e] outline-none bg-white"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">㎡</span>
        </div>
      </div>

      {/* Submit */}
      <div>
        <button
          type="submit"
          disabled={!canSubmit}
          className={`w-full font-black text-lg md:text-xl py-5 transition-all ${
            canSubmit
              ? "bg-[#c8102e] hover:bg-[#a50d24] text-white cursor-pointer"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          今すぐ無料でAI査定する ▶
        </button>
        <p className="text-center text-xs text-gray-500 mt-4">
          取引実績 <span className="font-bold text-[#c8102e]">500件</span> のデータを活用
        </p>
      </div>
    </form>
  );
}
