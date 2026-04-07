import React from 'react';
import { Link } from 'react-router-dom';
import { WikiData } from '../wikiData';
interface WikiInfoboxProps {
    theme?: 'light' | 'dark' | 'auto';
    data: WikiData;
    lang: string;
}

export const WikiInfobox: React.FC<WikiInfoboxProps> = ({ theme, data, lang }) => {
    const isDark = theme === 'dark';
    const labels = {
        en: { education: 'Education', born: 'Born', citizenship: 'Citizenship', occupation: 'Occupation', title: 'Title', years: 'Years active', org: 'Organization', known: 'Known for', sites: 'Websites' },
        hi: { education: 'शिक्षा', born: 'जन्म', citizenship: 'नागरिकता', occupation: 'व्यवसाय', title: 'पदोपाधि', years: 'सक्रिय वर्ष', org: 'संगठन', known: 'प्रसिद्धि', sites: 'वेबसाइटें' },
        te: { education: 'విద్య', born: 'జననం', citizenship: 'పౌరసత్వం', occupation: 'వృత్తి', title: 'బిరుదు', years: 'క్రియాశీల సంవత్సరాలు', org: 'సంస్థ', known: 'ప్రసిద్ధి', sites: 'వెబ్‌సైట్లు' }
    }[lang as 'en' | 'hi' | 'te'] || { education: 'Education', born: 'Born', citizenship: 'Citizenship', occupation: 'Occupation', title: 'Title', years: 'Years active', org: 'Organization', known: 'Known for', sites: 'Websites' };

    return (
        <div className={`border p-2 text-[12.6px] w-full max-w-[300px] float-none lg:float-right lg:ml-6 mb-6 transition-colors ${isDark ? 'border-[#4c5054] bg-[#1a1e22]' : 'border-[#a2a9b1] bg-[#f8f9fa]'}`}>
            <div className={`text-center font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-black'}`}>{data.name}</div>
            <div className="mb-4">
                <img
                    src={data.infoboxImage}
                    alt={data.name}
                    className={`w-full border ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]'}`}
                />
                <div className={`text-center text-[11px] mt-1 ${isDark ? 'text-[#9aa0a6]' : 'text-[#54595d]'}`}>{data.name}</div>
            </div>

            <table className="w-full border-collapse">
                <tbody className={isDark ? 'text-[#eaecf0]' : 'text-black'}>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 w-1/3 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.born}</th>
                        <td className="py-1">
                            {data.birthDate} (age {data.age})<br />
                            {data.birthPlace}
                        </td>
                    </tr>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.citizenship}</th>
                        <td className="py-1">{data.citizenship}</td>
                    </tr>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.education}</th>
                        <td className="py-1">{data.education}</td>
                    </tr>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.occupation}</th>
                        <td className="py-1">
                            {data.occupation.map((occ, idx) => (
                                <React.Fragment key={idx}>
                                    {occ === "Writer" || occ === "लेखक" || occ === "రచయిత" ? (
                                        <Link to="/writer" className={`${isDark ? 'text-[#8ab4f8]' : 'text-[#3366cc]'} hover:underline`}>{occ}</Link>
                                    ) : occ}
                                    {idx < data.occupation.length - 1 ? ", " : ""}
                                </React.Fragment>
                            ))}
                        </td>
                    </tr>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.title}</th>
                        <td className={`py-1 ${isDark ? 'text-[#8ab4f8]' : 'text-[#3366cc]'}`}>
                            <a href="https://www.kraionyx.com/founders" target="_blank" rel="noopener noreferrer" className="hover:underline">{data.title}</a>
                        </td>
                    </tr>

                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.years}</th>
                        <td className="py-1">{data.yearsActive}</td>
                    </tr>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.org}</th>
                        <td className="py-1">{data.organization}</td>
                    </tr>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.known}</th>
                        <td className="py-1 leading-relaxed">
                            {data.knownFor.map((item, idx) => (
                                <span key={idx} className="block">• {item}</span>
                            ))}
                        </td>
                    </tr>
                    <tr className={`border-t ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]/30'}`}>
                        <th className={`text-left py-1 pr-2 ${isDark ? 'text-[#9aa0a6]' : 'text-[#202122]'}`}>{labels.sites}</th>
                        <td className={`py-1 flex flex-col gap-1 ${isDark ? 'text-[#8ab4f8]' : 'text-[#3366cc]'}`}>
                            {data.websites.map((site, idx) => (
                                <a key={idx} href={site.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                    {site.label}
                                </a>
                            ))}
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Signature Section */}
            <div className={`mt-4 border-t pt-2 ${isDark ? 'border-[#4c5054]' : 'border-[#a2a9b1]'}`}>
                <div className={`text-[11px] font-bold mb-1 ${isDark ? 'text-[#9aa0a6]' : 'text-[#54595d]'}`}>Signature</div>
                <div className="pl-2">
                    <div className={`font-serif italic text-xl select-none pointer-events-none opacity-90 ${isDark ? 'text-white' : 'text-black'}`} style={{ fontFamily: "'Dancing Script', 'Linux Libertine', cursive" }}>
                        Anurag Srivastav Thammera
                    </div>
                </div>
            </div>
        </div>
    );
};

