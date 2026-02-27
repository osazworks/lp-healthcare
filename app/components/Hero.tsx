export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            AI健康管理プラットフォーム
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            AIで変わる、
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">
              健康管理の未来
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
            健康データをAIが自動分析し、あなただけの健康アドバイスをお届け。
            <br className="hidden sm:block" />
            医療機関との連携もワンストップで実現します。
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary-600 text-white font-semibold text-base hover:bg-primary-700 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all"
            >
              無料で始める
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-gray-200 text-gray-700 font-semibold text-base hover:border-primary-300 hover:text-primary-600 transition-all"
            >
              詳しく見る
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              クレジットカード不要
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              14日間無料トライアル
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              いつでもキャンセル可能
            </div>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-gray-900/10 border border-gray-200/50">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 aspect-[16/9] flex items-center justify-center">
              {/* Dashboard mockup */}
              <div className="w-full h-full p-4 sm:p-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-full p-4 sm:p-6">
                  {/* Top bar */}
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="text-xs text-gray-400">MediAI Care Dashboard</div>
                  </div>
                  {/* Dashboard content */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="bg-primary-50 rounded-lg p-3 sm:p-4">
                      <div className="text-xs text-primary-600 mb-1">健康スコア</div>
                      <div className="text-xl sm:text-2xl font-bold text-primary-700">92</div>
                      <div className="text-xs text-accent-600 mt-1">+5 先月比</div>
                    </div>
                    <div className="bg-accent-50 rounded-lg p-3 sm:p-4">
                      <div className="text-xs text-accent-600 mb-1">運動達成率</div>
                      <div className="text-xl sm:text-2xl font-bold text-accent-700">78%</div>
                      <div className="text-xs text-accent-600 mt-1">目標: 80%</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                      <div className="text-xs text-blue-600 mb-1">睡眠品質</div>
                      <div className="text-xl sm:text-2xl font-bold text-blue-700">良好</div>
                      <div className="text-xs text-blue-600 mt-1">7.5時間</div>
                    </div>
                  </div>
                  {/* Chart placeholder */}
                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4 flex-1">
                    <div className="text-xs text-gray-500 mb-3">週間健康トレンド</div>
                    <div className="flex items-end gap-2 h-20 sm:h-28">
                      {[65, 72, 68, 80, 75, 85, 92].map((value, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full bg-gradient-to-t from-primary-500 to-primary-300 rounded-t"
                            style={{ height: `${value}%` }}
                          />
                          <div className="text-[10px] text-gray-400">
                            {["月", "火", "水", "木", "金", "土", "日"][i]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
