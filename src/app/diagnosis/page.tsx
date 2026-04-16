"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "../../../site.config";

const PROPERTY_TYPES = ["マンション", "戸建て", "土地", "古家付き土地", "ビル・商業施設"];
const CONDITIONS = [
  "良好（すぐ住める）",
  "やや劣化（多少の修繕が必要）",
  "老朽化（大規模リフォーム必要）",
  "荒廃（住める状態ではない）",
  "更地",
];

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

interface DiagnosisResult {
  minPrice: number;
  maxPrice: number;
  averagePrice: number;
  pricePerTsubo: number;
  marketPrice: number;
  factors: string[];
  recommendation: string;
}

function DiagnosisContent() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [form, setForm] = useState({
    propertyType: "",
    prefecture: "",
    city: "",
    area: "",
    age: "",
    condition: "",
  });

  // ホームページから遷移した場合は、引き継いだ3項目で初期化し、STEP4から開始
  useEffect(() => {
    const pt = searchParams.get("propertyType");
    const pref = searchParams.get("prefecture");
    const c = searchParams.get("city");
    const a = searchParams.get("area");
    if (pt && pref && c && a) {
      setForm((prev) => ({ ...prev, propertyType: pt, prefecture: pref, city: c, area: a }));
      setStep(4);
    }
  }, [searchParams]);

  const updateForm = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const canProceed = () => {
    switch (step) {
      case 1: return form.propertyType !== "";
      case 2: return form.prefecture !== "" && form.city !== "";
      case 3: return form.area !== "" && Number(form.area) > 0;
      case 4: return form.age !== "";
      case 5: return form.condition !== "";
      default: return false;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/diagnosis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
      setStep(6);
    } catch {
      alert("査定中にエラーが発生しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const totalSteps = 5;

  // Result page
  if (step === 6 && result) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold">AI買取査定結果</h1>
            <p className="mt-2 text-gray-500 text-sm">
              {form.propertyType} / {form.prefecture}{form.city} / {form.area}㎡ / 築{form.age}年
            </p>
          </div>

          {/* Main price */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <p className="text-center text-gray-500 text-sm mb-2">AI推定買取価格</p>
            <div className="text-center">
              <span className="text-5xl font-bold text-[#c8102e]">{result.averagePrice.toLocaleString()}</span>
              <span className="text-2xl font-bold text-[#c8102e] ml-1">万円</span>
            </div>
            <div className="flex justify-center items-center gap-4 mt-4">
              <div className="text-center">
                <p className="text-xs text-gray-400">最低</p>
                <p className="font-bold text-gray-600">{result.minPrice.toLocaleString()}万円</p>
              </div>
              <div className="text-gray-300">〜</div>
              <div className="text-center">
                <p className="text-xs text-gray-400">最高</p>
                <p className="font-bold text-gray-600">{result.maxPrice.toLocaleString()}万円</p>
              </div>
            </div>

            {/* Price bar */}
            <div className="mt-6 relative">
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-400 to-[#c8102e] rounded-full"
                  style={{ width: `${Math.min((result.averagePrice / result.marketPrice) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>0</span>
                <span>市場相場 {result.marketPrice.toLocaleString()}万円</span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <p className="text-xs text-gray-400">坪単価</p>
              <p className="text-xl font-bold text-gray-800 mt-1">{result.pricePerTsubo.toLocaleString()}万円</p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <p className="text-xs text-gray-400">市場相場との差</p>
              <p className="text-xl font-bold text-gray-800 mt-1">
                約{Math.round((1 - result.averagePrice / result.marketPrice) * 100)}%お得
              </p>
            </div>
          </div>

          {/* Factors */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="font-bold text-gray-800 mb-3">査定のポイント</h3>
            <ul className="space-y-2">
              {result.factors.map((factor, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="w-5 h-5 bg-red-100 text-[#c8102e] rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                    {i + 1}
                  </span>
                  {factor}
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendation */}
          <div className="bg-[#F1F1EF] rounded-2xl p-6 mb-8">
            <p className="text-sm text-[#c8102e] font-medium">{result.recommendation}</p>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-[#1a1a1a] to-[#333333] rounded-2xl p-8 text-center text-white">
            <h3 className="text-xl font-bold">より正確な査定をご希望ですか？</h3>
            <p className="mt-2 text-gray-400 text-sm">
              AI診断は概算です。実際の買取価格は現地調査後に確定します。
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="bg-[#f59e0b] hover:bg-[#d97706] text-white font-bold px-8 py-3 rounded-lg transition-all hover:scale-105"
              >
                無料で正式査定を依頼
              </Link>
              <a
                href={`tel:${siteConfig.cta.phone}`}
                className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white hover:text-[#c8102e] transition-all"
              >
                電話で相談
              </a>
            </div>
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => { setStep(1); setResult(null); setForm({ propertyType: "", prefecture: "", city: "", area: "", age: "", condition: "" }); }}
              className="text-[#c8102e] hover:underline text-sm"
            >
              もう一度診断する
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white px-4 py-1.5 rounded-full text-sm font-bold mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            AI即時診断
          </div>
          <h1 className="text-3xl font-bold">AI買取価格診断</h1>
          <p className="mt-3 text-gray-500">5つの質問に答えるだけで、AIが買取価格を即時診断します</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>STEP {step} / {totalSteps}</span>
            <span>{Math.round((step / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#1a1a1a] to-[#333333] rounded-full transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Step 1: Property Type */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold mb-6">物件の種類を選択してください</h2>
              <div className="grid grid-cols-2 gap-3">
                {PROPERTY_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => updateForm("propertyType", type)}
                    className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                      form.propertyType === type
                        ? "border-[#c8102e] bg-[#F1F1EF] text-[#c8102e]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold mb-6">物件の所在地を入力してください</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">都道府県</label>
                  <select
                    value={form.prefecture}
                    onChange={(e) => updateForm("prefecture", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#c8102e] focus:border-transparent outline-none"
                  >
                    <option value="">選択してください</option>
                    {PREFECTURES.map((pref) => (
                      <option key={pref} value={pref}>{pref}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">市区町村</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => updateForm("city", e.target.value)}
                    placeholder="例: 世田谷区、横浜市青葉区"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#c8102e] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Area */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-bold mb-6">建物面積（または土地面積）を入力してください</h2>
              <div className="relative">
                <input
                  type="number"
                  value={form.area}
                  onChange={(e) => updateForm("area", e.target.value)}
                  placeholder="80"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-2xl font-bold focus:ring-2 focus:ring-[#c8102e] focus:border-transparent outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">㎡</span>
              </div>
              {form.area && Number(form.area) > 0 && (
                <p className="mt-2 text-sm text-gray-400">
                  ≒ 約{(Number(form.area) * 0.3025).toFixed(1)}坪
                </p>
              )}
            </div>
          )}

          {/* Step 4: Age */}
          {step === 4 && (
            <div>
              <h2 className="text-lg font-bold mb-6">築年数を入力してください</h2>
              <div className="relative">
                <input
                  type="number"
                  value={form.age}
                  onChange={(e) => updateForm("age", e.target.value)}
                  placeholder="30"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-2xl font-bold focus:ring-2 focus:ring-[#c8102e] focus:border-transparent outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">年</span>
              </div>
              {form.propertyType === "土地" && (
                <p className="mt-2 text-sm text-gray-400">土地の場合は「0」と入力してください</p>
              )}
            </div>
          )}

          {/* Step 5: Condition */}
          {step === 5 && (
            <div>
              <h2 className="text-lg font-bold mb-6">物件の状態を選択してください</h2>
              <div className="space-y-3">
                {CONDITIONS.map((cond) => (
                  <button
                    key={cond}
                    onClick={() => updateForm("condition", cond)}
                    className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all ${
                      form.condition === cond
                        ? "border-[#c8102e] bg-[#F1F1EF] text-[#c8102e]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="text-gray-500 hover:text-gray-700 font-medium"
              >
                ← 戻る
              </button>
            ) : (
              <div />
            )}

            {step < totalSteps ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className={`px-8 py-3 rounded-lg font-bold transition-all ${
                  canProceed()
                    ? "bg-[#1a1a1a] text-white hover:bg-[#333333]"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                次へ →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canProceed() || loading}
                className={`px-8 py-3 rounded-lg font-bold transition-all ${
                  canProceed() && !loading
                    ? "bg-[#f59e0b] hover:bg-[#d97706] text-white hover:scale-105"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    AI診断中...
                  </span>
                ) : (
                  "AIで診断する"
                )}
              </button>
            )}
          </div>
        </div>

        {/* Trust note */}
        <div className="mt-6 text-center text-xs text-gray-400">
          <p>個人情報の入力は不要です。診断結果はその場で即時表示されます。</p>
          <p className="mt-1">※ AI診断は概算です。正確な買取価格は現地調査後に確定します。</p>
        </div>
      </div>
    </div>
  );
}

export default function DiagnosisPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><p className="text-gray-400">読み込み中...</p></div>}>
      <DiagnosisContent />
    </Suspense>
  );
}
