import React from 'react';
import { WikiData } from '../wikiData';

interface WikiTableOfContentsProps {
    onHide: () => void;
    theme?: 'light' | 'dark' | 'auto';
    data: WikiData;
    lang: string;
}

export const WikiTableOfContents: React.FC<WikiTableOfContentsProps> = ({ onHide, theme, data, lang }) => {
    const isDark = theme === 'dark';
    const labels = {
        en: { contents: 'Contents', hide: 'hide', top: '(Top)' },
        hi: { contents: 'सामग्री', hide: 'छिపాएँ', top: '(शीर्ष)' },
        te: { contents: 'విషయిక', hide: 'దాచు', top: '(పైన)' }
    }[lang as 'en' | 'hi' | 'te'] || { contents: 'Contents', hide: 'hide', top: '(Top)' };

    return (
        <div className={`pt-8 px-4 h-full border-r ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/50'} ${isDark ? 'bg-[#101418]' : 'bg-transparent'}`}>
            <div className={`flex items-center justify-between mb-4 pb-2 border-b ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                <h2 className={`text-[14px] font-bold ${isDark ? 'text-white' : 'text-black'}`}>{labels.contents}</h2>
                <button onClick={onHide} className={`text-[12px] ${isDark ? 'text-[#8ab4f8] hover:bg-[#2c3136]' : 'text-[#54595d] hover:bg-gray-100'} px-2 py-1 rounded transition-colors group flex items-center gap-1`}>
                    <span>{labels.hide}</span>
                </button>
            </div>
            <ul className="space-y-3 text-[13px]">
                <li className={`font-bold cursor-pointer hover:underline ${isDark ? 'text-white' : 'text-black'}`}>{labels.top}</li>
                {data.sections.map((section) => (
                    <li key={section.id}>
                        <a href={`#${section.id}`} className={`hover:underline block ${isDark ? 'text-[#8ab4f8]' : 'text-[#3366cc]'}`}>{section.title}</a>
                        {section.subsections && section.subsections.length > 0 && (
                            <ul className="pl-4 mt-2 space-y-2">
                                {section.subsections.map((sub) => (
                                    <li key={sub.id}>
                                        <a href={`#${sub.id}`} className={`hover:underline block ${isDark ? 'text-[#9aa0a6]' : 'text-[#54595d]'}`}>{sub.title}</a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};
