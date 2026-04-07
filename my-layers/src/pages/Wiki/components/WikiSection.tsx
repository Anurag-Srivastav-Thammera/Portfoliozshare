import React from 'react';
import { WikiSectionData } from '../wikiData';

interface WikiSectionProps {
    section: WikiSectionData;
    level?: number;
    theme?: 'light' | 'dark' | 'auto';
}

export const WikiSection: React.FC<WikiSectionProps> = ({ section, level = 2, theme }) => {
    const isDark = theme === 'dark';
    const HeaderTag = `h${level}` as keyof JSX.IntrinsicElements;

    const headerClasses = level === 2
        ? `text-2xl font-serif border-b mb-3 mt-8 pb-1 ${isDark ? 'border-[#4c5054] text-white' : 'border-[#a2a9b1] text-black'}`
        : `text-lg font-bold mt-4 mb-2 ${isDark ? 'text-white' : 'text-[#202122]'}`;

    const parseLinks = (text: string) => {
        const parts = text.split(/(\[.*?\]\(.*?\))/g);
        return parts.map((part, i) => {
            const match = part.match(/\[(.*?)\]\((.*?)\)/);
            if (match) {
                return (
                    <a key={i} href={match[2]} target="_blank" rel="noopener noreferrer" className={`hover:underline transition-colors ${isDark ? 'text-[#8ab4f8]' : 'text-[#3366cc]'}`}>
                        {match[1]}
                    </a>
                );
            }
            return part;
        });
    };

    const renderContent = (content: string | string[]) => {
        if (Array.isArray(content)) {
            return content.map((p, i) => (
                <p key={i} className={`${i > 0 ? "mt-3" : ""} ${isDark ? 'text-[#eaecf0]' : 'text-[#202122]'}`}>
                    {p.startsWith("•") ? <span className="block pl-4">• {parseLinks(p.substring(1).trim())}</span> : parseLinks(p)}
                </p>
            ));
        }
        return <p className={isDark ? 'text-[#eaecf0]' : 'text-[#202122]'}>{parseLinks(content)}</p>;
    };

    return (
        <section id={section.id} className="text-[14px] leading-[1.6]">
            <HeaderTag className={headerClasses}>{section.title}</HeaderTag>
            {renderContent(section.content)}
            {section.subsections?.map((sub) => (
                <WikiSection key={sub.id} section={sub} level={level + 1} theme={theme} />
            ))}
        </section>
    );
};
