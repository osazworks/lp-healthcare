const plans = [
  {
    name: "フリー",
    price: "0",
    description: "まずは気軽に始めたい方に",
    features: [
      "基本的な健康データ記録",
      "月次レポート",
      "一般的な健康アドバイス",
      "メールサポート",
    ],
    cta: "無料で始める",
    highlighted: false,
  },
  {
    name: "スタンダード",
    price: "1,980",
    description: "本格的な健康管理をしたい方に",
    features: [
      "フリープランの全機能",
      "AI パーソナライズ提案",
      "ウェアラブル連携",
      "週次詳細レポート",
      "チャットサポート",
      "家族アカウント（2名まで）",
    ],
    cta: "14日間無料で試す",
    highlighted: true,
    badge: "人気No.1",
  },
  {
    name: "プレミアム",
    price: "4,980",
    description: "医療機関との連携も含む全機能",
    features: [
      "スタンダードの全機能",
      "医療機関データ連携",
      "専門家による健康相談",
      "日次リアルタイム分析",
      "優先サポート",
      "家族アカウント（5名まで）",
      "API アクセス",
    ],
    cta: "14日間無料で試す",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-sm font-semibold text-primary-600 tracking-wide uppercase mb-3">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            シンプルな料金プラン
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            すべてのプランに14日間の無料トライアルが付いています。
            <br className="hidden sm:block" />
            いつでもプラン変更・解約が可能です。
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 sm:p-8 ${
                plan.highlighted
                  ? "bg-primary-600 text-white shadow-xl shadow-primary-500/25 scale-[1.02] md:scale-105"
                  : "bg-white border border-gray-200"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-accent-500 text-white text-xs font-bold">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan info */}
              <div className="text-center mb-6">
                <h3
                  className={`text-lg font-bold mb-1 ${
                    plan.highlighted ? "text-white" : "text-gray-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    plan.highlighted ? "text-primary-100" : "text-gray-500"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-primary-100" : "text-gray-500"
                    }`}
                  >
                    ¥
                  </span>
                  <span
                    className={`text-4xl font-bold ${
                      plan.highlighted ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-primary-100" : "text-gray-500"
                    }`}
                  >
                    /月
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-accent-300" : "text-accent-500"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-primary-50" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlighted
                    ? "bg-white text-primary-600 hover:bg-primary-50"
                    : "bg-primary-600 text-white hover:bg-primary-700"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
