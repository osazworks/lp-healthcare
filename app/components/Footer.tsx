export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">MediAI Care</span>
            </div>
            <p className="text-sm leading-relaxed">
              AIを活用した次世代ヘルスケアプラットフォーム。
              あなたの健康管理をスマートにサポートします。
            </p>
          </div>

          {/* Links - Service */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">サービス</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#features" className="text-sm hover:text-white transition-colors">
                  特徴
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-sm hover:text-white transition-colors">
                  料金プラン
                </a>
              </li>
              <li>
                <a href="#faq" className="text-sm hover:text-white transition-colors">
                  よくある質問
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm hover:text-white transition-colors">
                  お問い合わせ
                </a>
              </li>
            </ul>
          </div>

          {/* Links - Company */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">会社情報</h4>
            <ul className="space-y-2.5">
              <li>
                <span className="text-sm">運営会社</span>
              </li>
              <li>
                <span className="text-sm">採用情報</span>
              </li>
              <li>
                <span className="text-sm">ブログ</span>
              </li>
              <li>
                <span className="text-sm">ニュース</span>
              </li>
            </ul>
          </div>

          {/* Links - Legal */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">法的情報</h4>
            <ul className="space-y-2.5">
              <li>
                <span className="text-sm">利用規約</span>
              </li>
              <li>
                <span className="text-sm">プライバシーポリシー</span>
              </li>
              <li>
                <span className="text-sm">特定商取引法に基づく表記</span>
              </li>
              <li>
                <span className="text-sm">セキュリティ</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            &copy; 2026 MediAI Care. All rights reserved.
          </p>
          <p className="text-xs">
            ※ これは架空のサービスのデモサイトです
          </p>
        </div>
      </div>
    </footer>
  );
}
