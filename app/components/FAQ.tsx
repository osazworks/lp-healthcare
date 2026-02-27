"use client";

import { useState } from "react";

const faqs = [
  {
    question: "無料プランでもAI機能は使えますか？",
    answer:
      "はい、無料プランでも基本的な健康データの記録と月次レポートをご利用いただけます。AIによるパーソナライズ提案や詳細な分析レポートは、スタンダードプラン以上でご利用いただけます。",
  },
  {
    question: "どのウェアラブルデバイスに対応していますか？",
    answer:
      "Apple Watch、Fitbit、Garmin、Google Pixel Watchなど、主要なウェアラブルデバイスに対応しています。対応デバイスは随時追加しておりますので、お使いのデバイスが対応しているか不明な場合はお気軽にお問い合わせください。",
  },
  {
    question: "健康データのセキュリティは大丈夫ですか？",
    answer:
      "MediAI Careでは、医療データの取り扱いに準拠した256ビットAES暗号化を採用しています。データはすべて国内のセキュアなサーバーに保管され、HIPAA準拠のセキュリティ基準を満たしています。第三者へのデータ販売・共有は一切行いません。",
  },
  {
    question: "医療機関との連携はどのように行われますか？",
    answer:
      "プレミアムプランをご利用の場合、提携クリニック・病院とのデータ連携が可能です。健康診断の結果を自動で取り込み、かかりつけ医がリアルタイムであなたの健康状態を把握できるようになります。連携にはご本人の同意が必要です。",
  },
  {
    question: "解約・プラン変更はいつでもできますか？",
    answer:
      "はい、いつでも可能です。アカウント設定からワンクリックで解約・プラン変更ができます。解約した場合、次の請求日まではサービスをご利用いただけます。データは解約後30日間保持されますので、再開時も安心です。",
  },
  {
    question: "家族で利用することはできますか？",
    answer:
      "スタンダードプランでは2名まで、プレミアムプランでは5名まで家族アカウントを追加できます。家族それぞれに個別のダッシュボードが用意され、プライバシーを保ちながら家族全体の健康管理が可能です。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-sm font-semibold text-primary-600 tracking-wide uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            よくある質問
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            お客様からよくいただく質問をまとめました。
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-sm sm:text-base font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`faq-content ${openIndex === index ? "open" : ""}`}
              >
                <div className="px-6 pb-5">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
