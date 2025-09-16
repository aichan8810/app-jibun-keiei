import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import TitleSec from '@/Components/TitleSec';
import CardGrid from '@/Components/CardGrid';

export default function Dashboard() {
    const cards = [
        {
            image: 'https://via.placeholder.com/150',
            title: '入金管理',
            description: '入金管理を表示します。'
        },
        {
            image: 'https://via.placeholder.com/150',
            title: '出金管理',
            description: '出金管理を表示します。'
        },
        {
            image: 'https://via.placeholder.com/150',
            title: 'レポート',
            description: 'レポートを表示します。'
        }

    ];
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Home
                </h2>
            }
        >
            <Head title="ホーム" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="p-6 text-gray-900">
                                <TitleSec title="運営からのお知らせ" description="お知らせを表示します。" />
                                <div className="mt-6">
                                    <div className="space-y-2">
                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                                                <div className="flex items-center">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-3">
                                                        重要
                                                    </span>
                                                    <h3 className="text-sm font-medium text-gray-900">
                                                        システムメンテナンスのお知らせ
                                                    </h3>
                                                </div>
                                                <svg className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </summary>
                                            <div className="px-4 pb-4 border-t border-gray-100">
                                                <p className="mt-3 text-sm text-gray-600">
                                                    2024年1月15日（月）午前2:00〜午前4:00の間、システムメンテナンスを実施いたします。
                                                </p>
                                                <p className="mt-2 text-xs text-gray-500">
                                                    2024年1月10日
                                                </p>
                                            </div>
                                        </details>

                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                                                <div className="flex items-center">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mr-3">
                                                        新機能
                                                    </span>
                                                    <h3 className="text-sm font-medium text-gray-900">
                                                        目標設定機能をリリースしました
                                                    </h3>
                                                </div>
                                                <svg className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </summary>
                                            <div className="px-4 pb-4 border-t border-gray-100">
                                                <p className="mt-3 text-sm text-gray-600">
                                                    より効果的な自己管理のため、目標設定と進捗管理機能を追加いたしました。
                                                </p>
                                                <p className="mt-2 text-xs text-gray-500">
                                                    2024年1月8日
                                                </p>
                                            </div>
                                        </details>

                                        <details className="group border border-gray-200 rounded-lg">
                                            <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                                                <div className="flex items-center">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 mr-3">
                                                        更新
                                                    </span>
                                                    <h3 className="text-sm font-medium text-gray-900">
                                                        利用規約を更新いたしました
                                                    </h3>
                                                </div>
                                                <svg className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </summary>
                                            <div className="px-4 pb-4 border-t border-gray-100">
                                                <p className="mt-3 text-sm text-gray-600">
                                                    サービス向上のため、利用規約の一部を改定いたしました。詳細はこちらをご確認ください。
                                                </p>
                                                <p className="mt-2 text-xs text-gray-500">
                                                    2024年1月5日
                                                </p>
                                            </div>
                                        </details>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 text-gray-900">
                        <TitleSec title="メニュー" description="メニューを表示します。" />
                        <div className="mt-6">
                            <CardGrid cards={cards} columns={3} />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
