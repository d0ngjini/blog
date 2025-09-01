import Link from 'next/link';

export default function PostsPage() {
    const posts = [
        {
            title: '5 Tiny CLI Tricks You (Probably) Didn\'t Know',
            description: 'CLI에서 사용할 수 있는 유용한 팁들을 소개합니다.',
            href: '/n/1',
            date: '2024-01-01'
        },
        {
            title: '6 Sneaky JavaScript Patterns to Cut Boilerplate',
            description: 'JavaScript에서 보일러플레이트를 줄일 수 있는 패턴들을 알아봅니다.',
            href: '/n/2',
            date: '2024-01-02'
        },
        {
            title: '6 CSS Patterns to Cut Boilerplate',
            description: 'CSS에서 반복되는 코드를 줄일 수 있는 패턴들을 소개합니다.',
            href: '/n/3',
            date: '2024-01-03'
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Posts</h1>
                <p className="text-gray-600 dark:text-zinc-400 mt-2">
                    블로그 포스트 모음
                </p>
            </div>

            <div className="space-y-6">
                {posts.map((post) => (
                    <article key={post.href} className="group">
                        <Link href={post.href} className="block">
                            <div className="space-y-2">
                                <h2 className="text-xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {post.title}
                                </h2>
                                <p className="text-gray-600 dark:text-zinc-400 text-sm">
                                    {post.description}
                                </p>
                                <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-zinc-500">
                                    <time dateTime={post.date}>{post.date}</time>
                                    <span>•</span>
                                    <span>읽기</span>
                                </div>
                            </div>
                        </Link>
                    </article>
                ))}
            </div>
        </div>
    );
}
