import { useState, useEffect } from "react";
import SEO from "../../components/SEO";
import { multiWikiData, WikiData } from "./wikiData";
import { WikiInfobox } from "./components/WikiInfobox";
import { WikiSection } from "./components/WikiSection";
import { WikiTableOfContents } from "./components/WikiTableOfContents";
import { AppearanceControls } from "./components/AppearanceControls";

const WikiPage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [textSize, setTextSize] = useState<'small' | 'standard' | 'large'>('standard');
    const [pageWidth] = useState<'standard' | 'wide'>('wide'); // Locked to wide
    const [theme, setTheme] = useState<'light' | 'dark' | 'auto'>('light');
    const [lang, setLang] = useState<'en' | 'hi' | 'te'>('en');
    const [showLeftSidebar, setShowLeftSidebar] = useState(true);
    const [showRightSidebar, setShowRightSidebar] = useState(true);
    const [showPopoverTOC, setShowPopoverTOC] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        // Sync HTML lang attribute
        document.documentElement.lang = lang;
    }, [lang]);

    const currentWikiData = multiWikiData[lang];

    const getLangLabel = (l: string) => {
        if (l === 'hi') return 'हिन्दी';
        if (l === 'te') return 'తెలుగు';
        return 'English';
    };

    // Derived styles based on state
    const getTextSizeClass = () => {
        if (textSize === 'small') return 'text-[13px]';
        if (textSize === 'large') return 'text-[16px]';
        return 'text-[14px]';
    };

    const getWidthClass = () => {
        return 'max-w-[1600px] text-justify'; // Permanent wide with justification
    };

    const getContentGridClass = () => {
        if (showLeftSidebar && showRightSidebar) return 'lg:col-span-8';
        if (showLeftSidebar || showRightSidebar) return 'lg:col-span-10';
        return 'lg:col-span-12';
    };

    return (
        <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#101418] text-[#eaecf0]' : 'bg-[#f6f6f6] text-[#202122]'} font-sans selection:bg-[#3366cc]/20`}>
            <SEO
                title={`${currentWikiData.name} - Wikipedia, the free encyclopedia`}
                description={`Official biography of ${currentWikiData.name}, an Indian AI Engineer, Entrepreneur, and Writer.`}
                keywords={`${currentWikiData.name}, Wikipedia, Biography, AI Engineer, KrAIonyX, Founder, KrAIsphere,KrAiGita Writer`}
                schema={{
                    "@context": "https://schema.org",
                    "@type": "ProfilePage",
                    "mainEntity": {
                        "@type": "Person",
                        "name": currentWikiData.name,
                        "birthDate": "2004-01-04",
                        "description": `Indian ${currentWikiData.occupation.join(", ")} and Founder of an AI startup.`,
                        "jobTitle": currentWikiData.occupation[0],
                        "affiliation": {
                            "@type": "Organization",
                            "name": currentWikiData.organization
                        }
                    }
                }}
            />

            {/* Header Area with Tabs */}
            <div className={`mx-auto pt-4 transition-all duration-300 ${getWidthClass()}`}>
                <div className="px-4 md:px-8 flex flex-col md:flex-row justify-between items-end border-b border-[#a2a9b1]">
                    <div className="flex gap-1 overflow-x-auto no-scrollbar">
                        <button className="px-4 py-2 text-[13px] border-b-2 border-[#3366cc] font-bold">Article</button>
                    </div>
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-px">
                        <button className="px-4 py-2 text-[13px] font-bold border-b-2 border-[#202122]">Read</button>
                        <div className="flex items-center text-[#3366cc] gap-1 px-4 py-2 text-[13px] hover:bg-gray-100/50 cursor-pointer">
                            <span>Tools</span>
                            <span className="material-symbols-outlined text-[16px]"></span>
                        </div>
                    </div>
                </div>

                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-screen shadow-sm border-x ${theme === 'dark' ? 'bg-[#101418] border-[#4c5054]' : 'bg-white border-[#a2a9b1]'}`}>
                    {/* LEFT COLUMN: Contents (Sidebar) */}
                    {showLeftSidebar && (
                        <div className="lg:col-span-2 hidden lg:block sticky top-0 h-screen overflow-y-auto no-scrollbar">
                            <WikiTableOfContents onHide={() => setShowLeftSidebar(false)} theme={theme} data={currentWikiData} lang={lang} />
                        </div>
                    )}

                    {/* CENTER COLUMN: Content */}
                    <div className={`${getContentGridClass()} px-6 md:px-12 py-8 transition-all relative ${getTextSizeClass()}`}>
                        <div className="flex items-center gap-2 mb-6 -ml-2">
                            {/* Hamburger Menu showing only when sidebar is hidden */}
                            {!showLeftSidebar && (
                                <div className="relative">
                                    <button
                                        onClick={() => setShowPopoverTOC(!showPopoverTOC)}
                                        className={`p-1 rounded-sm transition-colors group flex items-center justify-center border-none bg-transparent ${theme === 'dark' ? 'hover:bg-[#2c3136]' : 'hover:bg-gray-100'}`}
                                        title="Contents"
                                    >
                                        <span className={`material-symbols-outlined text-[28px] select-none ${theme === 'dark' ? 'text-white' : 'text-[#202122]'}`}>format_list_bulleted</span>
                                    </button>

                                    {showPopoverTOC && (
                                        <div className={`absolute top-10 left-0 z-50 w-72 shadow-xl p-4 rounded-md animate-in fade-in slide-in-from-top-1 text-left border ${theme === 'dark' ? 'bg-[#1a1e22] border-[#4c5054]' : 'bg-white border-[#a2a9b1]'}`}>
                                            <div className={`flex justify-between items-center mb-4 border-b pb-2 ${theme === 'dark' ? 'border-[#4c5054]' : 'border-gray-200'}`}>
                                                <span className={`font-bold text-[14px] ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Contents</span>
                                                <button onClick={() => { setShowLeftSidebar(true); setShowPopoverTOC(false) }} className={`text-[12px] hover:underline ${theme === 'dark' ? 'text-[#8ab4f8]' : 'text-[#3366cc]'}`}>move to sidebar</button>
                                            </div>
                                            <ul className="space-y-3 text-[13px]">
                                                <li className={`font-bold border-l-2 pl-2 cursor-pointer hover:underline ${theme === 'dark' ? 'text-white border-[#8ab4f8]' : 'text-black border-[#3366cc]'}`}>{lang === 'hi' ? '(शीर्ष)' : lang === 'te' ? '(పైన)' : '(Top)'}</li>
                                                {currentWikiData.sections.map((section) => (
                                                    <li key={section.id} className="pl-3">
                                                        <a href={`#${section.id}`} onClick={() => setShowPopoverTOC(false)} className={`hover:underline block ${theme === 'dark' ? 'text-[#8ab4f8]' : 'text-[#3366cc]'}`}>{section.title}</a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="flex-grow">
                                <h1 className={`text-3xl md:text-4xl font-serif leading-tight mb-0.5 tracking-tight font-normal ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{currentWikiData.name}</h1>
                                <div className={`text-[12.6px] mb-4 ${theme === 'dark' ? 'text-[#9aa0a6]' : 'text-[#54595d]'}`}>{lang === 'hi' ? 'विकिपीडिया, एक मुक्त ज्ञानकोश से' : lang === 'te' ? 'వికీపీడియా, స్వేచ్ఛా విజ్ఞాన సర్వస్వం నుండి' : 'From Wikipedia, the free encyclopedia'}</div>
                            </div>

                            <div className="flex-grow"></div>

                            <div className="relative group/lang">
                                <button className={`flex items-center gap-1.5 px-4 py-1.5 border rounded text-[13px] transition-colors ${theme === 'dark' ? 'bg-[#1a1e22] border-[#4c5054] text-[#8ab4f8] hover:bg-[#2c3136]' : 'bg-[#f8f9fa] border-[#a2a9b1] text-[#3366cc] hover:bg-[#ebf3ff]'}`}>
                                    <span className="material-symbols-outlined text-[18px]">translate</span>
                                    <span className="font-bold">{getLangLabel(lang)}</span>
                                    <span className="material-symbols-outlined text-[16px]">expand_more</span>
                                </button>
                                <div className={`absolute top-full right-0 mt-1 w-32 shadow-xl p-1 rounded-md border z-[60] hidden group-hover/lang:block animate-in fade-in slide-in-from-top-1 ${theme === 'dark' ? 'bg-[#1a1e22] border-[#4c5054]' : 'bg-white border-[#a2a9b1]'}`}>
                                    {[
                                        { id: 'en', label: 'English' },
                                        { id: 'hi', label: 'हिन्दी (Hindi)' },
                                        { id: 'te', label: 'తెలుగు (Telugu)' }
                                    ].map(l => (
                                        <div
                                            key={l.id}
                                            onClick={() => setLang(l.id as any)}
                                            className={`px-4 py-1.5 text-[13px] cursor-pointer rounded-sm ${lang === l.id ? 'font-bold' : ''} ${theme === 'dark' ? 'text-[#8ab4f8] hover:bg-[#2c3136]' : 'text-[#3366cc] hover:bg-gray-100'}`}
                                        >
                                            {l.label}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {!showRightSidebar && (
                                <button onClick={() => setShowRightSidebar(true)} className={`p-1 px-3 border rounded text-[13px] font-bold transition-colors ${theme === 'dark' ? 'bg-[#1a1e22] border-[#4c5054] text-[#8ab4f8] hover:bg-[#2c3136]' : 'bg-white border-[#a2a9b1] text-[#3366cc] hover:bg-gray-50'}`}>Appearance</button>
                            )}
                        </div>

                        <div className="lg:float-right lg:ml-6 lg:mb-6 w-full lg:w-[300px]">
                            <WikiInfobox theme={theme} data={currentWikiData} lang={lang} />
                        </div>

                        <div className={`space-y-4 mb-8 ${theme === 'dark' ? 'text-[#eaecf0]' : 'text-[#202122]'}`}>
                            {Array.isArray(currentWikiData.summary) ? (
                                currentWikiData.summary.map((p, i) => (
                                    <p key={i} dangerouslySetInnerHTML={{ __html: p.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-[#3366cc] hover:underline">$1</a>') }} />
                                ))
                            ) : (
                                <p dangerouslySetInnerHTML={{ __html: (currentWikiData.summary as string).replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-[#3366cc] hover:underline">$1</a>') }} />
                            )}
                        </div>

                        <div className="space-y-8">
                            {currentWikiData.sections.map((section) => (
                                <WikiSection key={section.id} section={section} theme={theme} />
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Appearance */}
                    {showRightSidebar && (
                        <div className="lg:col-span-2 hidden lg:block sticky top-0 h-screen">
                            <AppearanceControls
                                textSize={textSize} setTextSize={setTextSize}
                                pageWidth={pageWidth} setPageWidth={() => { }} // Locked to wide
                                theme={theme} setTheme={setTheme}
                                onHide={() => setShowRightSidebar(false)}
                            />
                        </div>
                    )}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Linux+Libertine&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200');

                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                    display: inline-block;
                    line-height: 1;
                    text-transform: none;
                    letter-spacing: normal;
                    word-wrap: normal;
                    white-space: nowrap;
                    direction: ltr;
                }
                .font-serif { font-family: 'Linux Libertine', 'Georgia', 'Times', serif; }
                .font-sans { font-family: 'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif; }

                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

                html { scroll-behavior: smooth; }

                /* Custom Wikipedia focus ring */
                input:focus { border-color: #36c; box-shadow: inset 0 0 0 1px #36c; }

                /* Specific fixes for components that don't take theme prop easily */
                ${theme === 'dark' ? `
                    .bg-[#f8f9fa], .bg-white { background-color: #101418 !important; color: white !important; }
                    .border-[#a2a9b1] { border-color: #4c5054 !important; }
                    .text-black, .text-[#202122] { color: white !important; }
                    .text-[#54595d] { color: #eaecf0 !important; }
                    .text-[#3366cc] { color: #8ab4f8 !important; }
                    .italic.text-black { color: white !important; }
                    p { color: #eaecf0 !important; }
                ` : ''}
            `}} />
        </div >
    );
};


export default WikiPage;
