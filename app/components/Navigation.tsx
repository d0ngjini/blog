'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
    const pathname = usePathname();

    const tabs = [
        { name: 'About Me', href: '/' },
        { name: 'Posts', href: '/posts' },
        { name: 'Project', href: '/projects' }
    ];

    return (
        <nav className="mb-8">
            <div className="flex space-x-8">
                {tabs.map((tab) => {
                    const isActive = pathname === tab.href;
                    return (
                        <Link
                            key={tab.name}
                            href={tab.href}
                            className={`text-lg font-medium transition-colors duration-200 ${isActive
                                ? 'text-gray-900 dark:text-zinc-100 border-b-2 border-gray-900 dark:border-zinc-100 pb-1'
                                : 'text-gray-500 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-zinc-300'
                                }`}
                        >
                            {tab.name}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
