import React from 'react';

interface AppearanceControlsProps {
    textSize: 'small' | 'standard' | 'large';
    setTextSize: (size: 'small' | 'standard' | 'large') => void;
    pageWidth: 'standard' | 'wide';
    setPageWidth: (width: 'standard' | 'wide') => void;
    theme: 'light' | 'dark' | 'auto';
    setTheme: (theme: 'light' | 'dark' | 'auto') => void;
    onHide: () => void;
}

export const AppearanceControls: React.FC<AppearanceControlsProps> = ({
    textSize, setTextSize, pageWidth, setPageWidth, theme, setTheme, onHide
}) => {
    const isDark = theme === 'dark';

    return (
        <div className={`pt-8 px-4 h-full border-l transition-colors ${isDark ? 'border-[#4c5054] bg-[#1a1e22]' : 'border-[#a2a9b1]/50 bg-[#f8f9fa]/30'}`}>
            <div className="flex items-center justify-between mb-6">
                <h2 className={`text-[14px] font-bold ${isDark ? 'text-white' : 'text-black'}`}>Appearance</h2>
                <button onClick={onHide} className={`text-[12px] hover:underline ${isDark ? 'text-[#8ab4f8]' : 'text-[#3366cc]'}`}>hide</button>
            </div>

            {/* Text controls */}
            <div className="mb-6">
                <div className="text-[11px] font-bold text-[#54595d] uppercase tracking-wider mb-3">Text</div>
                <div className="space-y-2">
                    {['small', 'standard', 'large'].map((size) => (
                        <label key={size} className="flex items-center gap-2 cursor-pointer text-[13px] group">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${textSize === size ? 'border-[#3366cc] bg-[#3366cc]' : 'border-[#a2a9b1]'}`}>
                                {textSize === size && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                            </div>
                            <input type="radio" className="hidden" name="textSize" value={size} checked={textSize === size} onChange={() => setTextSize(size as any)} />
                            <span className="capitalize group-hover:text-[#3366cc]">{size}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Color controls */}
            <div className="mb-6">
                <div className="text-[11px] font-bold text-[#54595d] uppercase tracking-wider mb-3">Color (beta)</div>
                <div className="space-y-2">
                    {['auto', 'light', 'dark'].map((t) => (
                        <label key={t} className="flex items-center gap-2 cursor-pointer text-[13px] group">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${theme === t ? 'border-[#3366cc] bg-[#3366cc]' : 'border-[#a2a9b1]'}`}>
                                {theme === t && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                            </div>
                            <input type="radio" className="hidden" name="theme" value={t} checked={theme === t} onChange={() => setTheme(t as any)} />
                            <span className="capitalize group-hover:text-[#3366cc]">{t}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};
