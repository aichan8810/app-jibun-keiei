import { Head } from '@inertiajs/react';

function Home({ user, title }) {
    return (
        <div>
            <Head title="Home" />
            <div className="min-h-screen bg-gray-100">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-3xl font-bold mb-6">
                        {title || 'ホーム画面'}
                    </h1>
                    {user && (
                        <div className="bg-white p-6 rounded shadow">
                            <h2 className="text-xl mb-4">
                                ようこそ、{user.name}さん！
                            </h2>
                            <p>自分経営の管理画面です。</p>
                        </div>
                    )}
                    {!user && (
                        <div className="bg-white p-6 rounded shadow">
                            <p>ログインしてください。</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Home;
