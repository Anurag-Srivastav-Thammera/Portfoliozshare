export interface WikiSectionData {
    id: string;
    title: string;
    content: string | string[];
    subsections?: WikiSectionData[];
}

export interface WikiData {
    name: string;
    birthDate: string;
    birthPlace: string;
    citizenship: string;
    age: number;
    occupation: string[];
    title: string;
    yearsActive: string;
    organization: string;
    knownFor: string[];
    education: string;
    websites: { label: string; url: string; }[];
    infoboxImage: string;
    summary: string | string[];
    sections: WikiSectionData[];
}

export const multiWikiData: Record<string, WikiData> = {
    en: {
        name: "Anurag Srivastav Thammera",
        birthDate: "4 January 2004",
        birthPlace: "Hyderabad, Telangana, India",
        citizenship: "Indian",
        age: new Date().getFullYear() - 2004,
        occupation: ["AI Engineer", "Entrepreneur", "Writer"],
        title: "Founder of KrAIonyX",
        yearsActive: "2023–present",
        organization: "KrAIonyX",
        knownFor: ["Agentic AI systems", "Immersive storytelling writer", "Creator of KrAIsphere / KrAiGita"],
        education: "KL University, Hyderabad",
        websites: [
            { label: "Portfolio", url: "https://anuragsrivastavthammera.me" },
            { label: "KrAIonyX", url: "https://kraionyx.com" },
            { label: "KrAIGita", url: "https://kraigita.live" }
        ],
        infoboxImage: "/Images/Anurag-Srivastav-Thammera-ProfilePicture.png",
        summary: [
            "<b>Anurag Srivastav</b> (born January 4, 2004) is an Indian Agentic AI Engineer and entrepreneur who has been the Founder and Chief Visionary of <b>KrAIonyX</b> since 2025. He is recognized for pioneering the first <b>Generative Engine Optimization (GEO)</b> agency in India, focusing on the development of high-assurance autonomous systems.",
            "Thammera Anurag began his career in AI research during his academic tenure at <b>KL University</b>. Following his early experiments with deep learning and NLP, he developed <b>KrAIGita</b>, an AI-driven platform for global betterment, and was largely responsible for the creation of <b>KrAIsphere</b>, an immersive digital ecosystem designed as an AI companion. In addition, he has overseen the development of various autonomous agents that blend sci-fi engineering with real-world utility.",
            "As of February 2026, he is widely regarded as a key figure in the \"Agentic AI\" movement in India, specializing in the architecture of systems that operate at the frontier of human-AI symbiosis."
        ],
        sections: [
            {
                id: "early-life",
                title: "Early life and education",
                content: [
                    "Anurag Srivastav Thammera was born in Hyderabad, Telangana, on January 4, 2004. From a young age, he exhibited a profound interest in the intersection of technology and human creativity. His early explorations in computing were driven by a desire to bridge the gap between abstract scientific concepts and tangible digital experiences.",
                    "He completed his primary and secondary education in Telangana, where he was noted for his mathematical aptitude and creative approach to problem-solving. This dual interest eventually led him to pursue a path that combines technical engineering with speculative storytelling."
                ],
                subsections: [
                    {
                        id: "education",
                        title: "Education",
                        content: [
                            "Thammera Anurag completed his Bachelor of Technology in Artificial Intelligence at KL University, Hyderabad in 2025. During his academic career, he specialized in Deep Learning, Computer Vision, and Natural Language Processing.",
                            "He was an active member of the university's AI Research Club and the Robotics Society, where he led several initiatives focused on the ethical deployment of autonomous systems."
                        ]
                    }
                ]
            },
            {
                id: "career",
                title: "Career",
                content: "Thammera Anurag is currently the Founder and Chief Visionary of KrAIonyX, where he is actively involved in building the high-assurance AI startup. His professional journey is characterized by a rapid evolution from core engineering roles to entrepreneurial leadership in the AI space.",
                subsections: [
                    {
                        id: "ai-engineer",
                        title: "AI Engineering and Agentic AI",
                        content: [
                            "As an Agentic AI Engineer, Thammera Anurag focuses on the development of 'autonomous agents'—systems capable of independent decision-making and task execution. His work emphasizes human-AI symbiosis, aiming to create tools that amplify human capability rather than replace it.",
                            "He has contributed to various open-source projects and has been a vocal advocate for Generative Engine Optimization (GEO), a technique he pioneered to help content creators remain relevant in an AI-driven search landscape."
                        ]
                    },
                    {
                        id: "entrepreneurship",
                        title: "Entrepreneurship and KrAIonyX",
                        content: [
                            "In 2025, Thammera Anurag co-founded KrAIonyX Alongside lalith sreevari, positioned as India's first dedicated GEO agency. The company operates with a dual focus: providing specialized AI services for international clients—including the development of high-performance websites and autonomous digital platforms—and architecting its own suite of future-forward 'sci-fi' products.",
                            "Under Thammera Anurag's leadership, KrAIonyX has developed a product ecosystem that includes [KrAIGita](https://kraigita.live), Kraizion, and KrAIsphere. These platforms are designed to bridge the gap between advanced agentic intelligence and immersive storytelling, serving as prototypes for future human-AI interaction."
                        ]
                    },
                    {
                        id: "writer",
                        title: "Creative Writing and Storytelling",
                        content: [
                            "Beyond his technical pursuits, Thammera Anurag is a prolific writer known for his speculative fiction and philosophical narratives. His primary literary works include the film ['The Universe Can't Hold Us'](https://youtu.be/xaOw1TkTpwo?si=9QBudqWH7ZP9pEwk), 'The Timeless Loop', and 'Annihilation'.",
                            "Through his immersive storytelling, he explores themes of mortality, identity, and the metaphysical implications of advanced technology. He integrates these narratives into digital ecosystems like KrAIGita to create unique AI companion experiences, viewing narrative as a 'necessary counterbalance' to the logical rigors of engineering."
                        ]
                    }
                ]
            },
            {
                id: "awards",
                title: "Honors and awards",
                content: [
                    "Thammera Anurag has earned several professional certifications that underscore his technical expertise:",
                    "• Oracle Generative AI Certified Professional",
                    "• Google Cloud Data Analytics Certification",
                    "• Microsoft Azure AI Fundamentals",
                    "• TensorFlow Developer Certificate",
                    "• Advanced Automation Certification Professional"
                ]
            },
            {
                id: "personal-life",
                title: "Personal life",
                content: "Thammera Anurag resides in Hyderabad. His personal interests include wandering into topics like humanoid robots, future sciences, and Indian mythology, which frequently serve as inspiration for both his technical and creative projects."
            },
            {
                id: "references",
                title: "References",
                content: [
                    "• [KrAIonyX Blog](https://kraionyx.blogspot.com)",
                    "• [Anurag Srivastav Thammera Blogs](https://anuragsrivastavthammera.me/blogs)",
                    "• [KrAIonyX Blogs](https://kraionyx.com/blogs)"
                ]
            },
            {
                id: "external-links",
                title: "External links",
                content: [
                    "• [LinkedIn](https://www.linkedin.com/in/anuragsrivatsav/)",
                    "• [X (formerly Twitter)](https://x.com/ThammeraAnurag)",
                    "• [GitHub](https://github.com/Anurag-Srivastav-Thammera)",
                    "• [Instagram](https://www.instagram.com/anuragsrivatsav4/)",
                    "• [Medium](https://medium.com/@anuragsrivastavthammera)"
                ]
            }
        ]
    },
    hi: {
        name: "अनुराग श्रीवास्तव थम्मेरा",
        birthDate: "4 जनवरी 2004",
        birthPlace: "हैदराबाद, तेलंगाना, भारत",
        citizenship: "भारतीय",
        age: new Date().getFullYear() - 2004,
        occupation: ["एआई इंजीनियर", "उद्यमी", "लेखक"],
        title: "KrAIonyX के संस्थापक",
        yearsActive: "2023–वर्तमान",
        organization: "KrAIonyX",
        knownFor: ["एजेंटिक एआई सिस्टम", "इमर्सिव स्टोरीटेलिंग लेखक", "KrAIsphere और KrAiGita के निर्माता"],
        education: "केएल यूनिवर्सिटी, हैदराबाद",
        websites: [
            { label: "पोर्टफोलियो", url: "https://anuragsrivastavthammera.me" },
            { label: "KrAIonyX", url: "https://kraionyx.com" },
            { label: "KrAIGita", url: "https://kraigita.live" }
        ],
        infoboxImage: "/Images/Anurag-Srivastav-Thammera-ProfilePicture.png",
        summary: [
            "<b>अनुराग श्रीवास्तव</b> (जन्म 4 जनवरी 2004) एक भारतीय एजेंटिक एआई इंजीनियर और उद्यमी हैं जो 2025 से <b>KrAIonyX</b> के संस्थापक और मुख्य विजनरी हैं। उन्हें भारत में पहली <b>जेनरेटिव इंजन ऑप्टिमाइज़ेशन (GEO)</b> एजेंसी के अग्रदूत के रूप में मान्यता प्राप्त है, जो हाई-एश्योरेंस स्वायत्त प्रणालियों के विकास पर ध्यान केंद्रित करती है।",
            "थम्मेरा अनुराग ने अपने शैक्षणिक कार्यकाल के दौरान <b>केएल यूनिवर्सिटी</b> में एआई अनुसंधान में अपना करियर शुरू किया। डीप लर्निंग और एनएलपी के साथ अपने शुरुआती प्रयोगों के बाद, उन्होंने वैश्विक बेहतरी के लिए एआई-संचालित मंच <b>KrAIGita</b> विकसित किया, और मुख्य रूप से एआई साथी के रूप में डिज़ाइन किए गए एक इमर्सिव डिजिटल इकोसिस्टम <b>KrAIsphere</b> के निर्माण के लिए जिम्मेदार थे।",
            "फरवरी 2026 तक, थम्मेरा अनुराग को भारत में \"एजेंटिक एआई\" आंदोलन में एक प्रमुख व्यक्ति के रूप में माना जाता है।"
        ],
        sections: [
            {
                id: "early-life",
                title: "प्रारंभिक जीवन और शिक्षा",
                content: [
                    "अनुराग श्रीवास्तव का जन्म 4 जनवरी 2004 को हैदराबाद, तेलंगाना में हुआ था। कम उम्र से ही, उन्होंने प्रौद्योगिकी और मानवीय रचनात्मकता के मिलन में गहरी रुचि दिखाई। कंप्यूटिंग में उनकी शुरुआती खोज वैज्ञानिक अवधारणाओं और डिजिटल अनुभवों के बीच की खाई को पाटने की इच्छा से प्रेरित थी।",
                    "उन्होंने अपनी प्राथमिक और माध्यमिक शिक्षा तेलंगाना में पूरी की, जहाँ उन्हें उनकी गणितीय योग्यता और समस्या-समाधान के रचनात्मक दृष्टिकोण के लिए जाना जाता था। इसी रुचि ने अंततः उन्हें एक ऐसे पथ पर पहुँचाया जहाँ तकनीकी इंजीनियरिंग और काल्पनिक कहानियों का मेल होता है।"
                ],
                subsections: [
                    {
                        id: "education",
                        title: "शिक्षा",
                        content: [
                            "अनुराग श्रीवास्तव ने 2025 में केएल यूनिवर्सिटी, हैदराबाद से आर्टिफिशियल इंटेलिजेंस में बैचलर ऑफ टेक्नोलॉजी पूरी की। अपने शैक्षणिक करियर के दौरान, उन्होंने डीप लर्निंग, कंप्यूटर विजन और नेचुरल लैंग्वेज प्रोसेसिंग में विशेषज्ञता हासिल की।",
                            "वह विश्वविद्यालय के एआई रिसर्च क्लब और रोबोटिक्स सोसाइटी के एक सक्रिय सदस्य थे, जहाँ उन्होंने स्वायत्त प्रणालियों की नैतिक तैनाती पर केंद्रित कई पहलों का नेतृत्व किया।"
                        ]
                    }
                ]
            },
            {
                id: "career",
                title: "करियर",
                content: "थम्मेरा अनुराग वर्तमान में KrAIonyX के संस्थापक और मुख्य विजनरी हैं, जहाँ वे हाई-एश्योरेंस एआई स्टार्टअप बनाने में सक्रिय रूप से शामिल हैं। उनकी पेशेवर यात्रा एआई क्षेत्र में इंजीनियरिंग भूमिकाओं से उद्यमी नेतृत्व की ओर तेजी से विकास की विशेषता है।",
                subsections: [
                    {
                        id: "ai-engineer",
                        title: "एआई इंजीनियरिंग और एजेंटिक एआई",
                        content: [
                            "एक एजेंटिक एआई इंजीनियर के रूप में, थम्मेरा अनुराग फोकस करते हैं 'स्वायत्त एजेंटों' के विकास पर—ऐसी प्रणालियाँ जो स्वतंत्र निर्णय लेने और कार्यों को निष्पादित करने में सक्षम हैं। उनका काम मानव-एआई सहजीवन पर जोर देता है, जिसका उद्देश्य ऐसे उपकरण बनाना है जो मानवीय क्षमता को बदलने के बजाय उसे बढ़ाएँ।",
                            "उन्होंने विभिन्न ओपन-सोर्स प्रोजेक्ट्स में योगदान दिया है और जेनरेटिव इंजन ऑप्टिमाइज़ेशन (GEO) के मुखर समर्थक रहे हैं, एक ऐसी तकनीक जिसे उन्होंने कंटेंट क्रिएटर्स को एआई-संचालित खोज परिदृश्य में प्रासंगिक बने रहने में मदद करने के लिए विकसित किया था।"
                        ]
                    },
                    {
                        id: "entrepreneurship",
                        title: "उद्यमिता और KrAIonyX",
                        content: [
                            "2025 में, थम्मेरा अनुराग ने भारत की पहली समर्पित GEO एजेंसी के रूप में KrAIonyX की सह-स्थापना की। कंपनी दोहरे फोकस के साथ काम करती है: अंतर्राष्ट्रीय ग्राहकों के लिए विशेष एआई सेवाएं प्रदान करना और अपने स्वयं के भविष्योन्मुखी 'साई-फाई' उत्पादों का निर्माण करना।",
                            "थम्मेरा अनुराग के नेतृत्व में, KrAIonyX ने एक उत्पाद पारिस्थितिकी तंत्र विकसित किया है जिसमें [KrAIGita](https://kraigita.live), Kraizion और KrAIsphere शामिल हैं। ये प्लेटफॉर्म उन्नत एजेंटिक इंटेलिजेंस और इमर्सिव स्टोरीटेलिंग के बीच की खाई को पाटने के लिए डिज़ाइन किए गए हैं।"
                        ]
                    },
                    {
                        id: "writer",
                        title: "रचनात्मक लेखन और कहानी सुनाना",
                        content: [
                            "अपनी तकनीकी गतिविधियों के अलावा, थम्मेरा अनुराग एक शानदार लेखक हैं जो अपनी काल्पनिक और दार्शनिक कहानियों के लिए जाने जाते हैं। उनकी प्रमुख साहित्यिक कृतियों में फिल्म ['The Universe Can't Hold Us'](https://youtu.be/xaOw1TkTpwo?si=9QBudqWH7ZP9pEwk), 'The Timeless Loop' और 'Annihilation' शामिल हैं।",
                            "अपनी प्रभावशाली कहानियों के माध्यम से, वह मृत्यु दर, पहचान और उन्नत तकनीक के निहितार्थों विषयों की खोज करते हैं। वे इन कहानियों को KrAIGita जैसे डिजिटल पारिस्थितिकी तंत्र में एकीकृत करते हैं ताकि अद्वितीय एआई साथी अनुभव बनाया जा सके।"
                        ]
                    }
                ]
            },
            {
                id: "awards",
                title: "सम्मान और पुरस्कार",
                content: [
                    "थम्मेरा अनुराग ने कई पेशेवर प्रमाणपत्र अर्जित किए हैं जो उनकी तकनीकी विशेषज्ञता को रेखांकित करते हैं:",
                    "• ओरेकल जेनरेटिव एआई प्रमाणित पेशेवर",
                    "• गूगल क्लाउड डेटा एनालिटिक्स प्रमाणन",
                    "• माइक्रोसॉफ्ट एज़्योर एआई फंडामेंटल्स",
                    "• टेन्सरफ्लो डेवलपर प्रमाणपत्र",
                    "• उन्नत स्वचालन प्रमाणन पेशेवर"
                ]
            },
            {
                id: "personal-life",
                title: "व्यक्तिगत जीवन",
                content: "थम्मेरा अनुराग हैदराबाद में रहते हैं। उनके व्यक्तिगत हितों में ह्यूमनॉइड रोबोट, भविष्य के विज्ञान और भारतीय पौराणिक कथाओं जैसे विषय शामिल हैं, जो अक्सर उनके तकनीकी और रचनात्मक दोनों प्रोजेक्ट्स के लिए प्रेरणा का काम करते हैं।"
            },
            {
                id: "references",
                title: "संदर्भ",
                content: [
                    "• [KrAIonyX ब्लॉग](https://kraionyx.blogspot.com)",
                    "• [अनुराग श्रीवास्तव थम्मेरा ब्लॉग](https://anuragsrivastavthammera.me/blogs)",
                    "• [KrAIonyX ब्लॉग्स](https://kraionyx.com/blogs)"
                ]
            },
            {
                id: "external-links",
                title: "बाहरी कड़ियाँ",
                content: [
                    "• [लिंक्डइन](https://www.linkedin.com/in/anuragsrivatsav/)",
                    "• [X (ट्विटर)](https://x.com/ThammeraAnurag)",
                    "• [गिटहब](https://github.com/Anurag-Srivastav-Thammera)",
                    "• [इंस्टाग्राम](https://www.instagram.com/anuragsrivatsav4/)",
                    "• [मीडियम](https://medium.com/@anuragsrivastavthammera)"
                ]
            }
        ]
    },
    te: {
        name: "అనురాగ్ శ్రీవాస్తవ్ తమ్మెర",
        birthDate: "4 జనవరి 2004",
        birthPlace: "హైదరాబాద్, తెలంగాణ, ఇండియా",
        citizenship: "భారతీయుడు",
        age: new Date().getFullYear() - 2004,
        occupation: ["AI ఇంజనీర్", "పారిశ్రామికవేత్త", "రచయిత"],
        title: "KrAIonyX వ్యవస్థాపకుడు",
        yearsActive: "2023–ప్రస్తుతం",
        organization: "KrAIonyX",
        knownFor: ["ఏజెంటిక్ AI వ్యవస్థలు", "ఇమ్మర్సివ్ స్టోరీటెల్లింగ్ రచయిత", "KrAIsphere & KrAiGita సృష్టికర్త"],
        education: "KL యూనివర్సిటీ, హైదరాబాద్",
        websites: [
            { label: "పోర్ట్‌ఫోలియో", url: "https://anuragsrivastavthammera.me" },
            { label: "KrAIonyX", url: "https://kraionyx.com" },
            { label: "KrAIGita", url: "https://kraigita.live" }
        ],
        infoboxImage: "/Images/Anurag-Srivastav-Thammera-ProfilePicture.png",
        summary: [
            "<b>అనురాగ్ శ్రీవాస్తవ్</b> (జననం జనవరి 4, 2004) ఒక భారతీయ ఏజెంటిక్ AI ఇంజనీర్ మరియు పారిశ్రామికవేత్త, ఆయన 2025 నుండి <b>KrAIonyX</b> వ్యవస్థాపకుడు మరియు చీఫ్ విజనరీగా ఉన్నారు. భారతదేశంలో మొట్టమొదటి <b>జనరేటివ్ ఇంజిన్ ఆప్టిమైజేషన్ (GEO)</b> ఏజెన్సీని ప్రారంభించిన వ్యక్తిగా ఆయన గుర్తింపు పొందారు.",
            "తమ్మెర అనురాగ్ తన విద్యాభ్యాసం సమయంలో <b>KL యూనివర్సిటీ</b>లో AI పరిశోధనలో తన వృత్తిని ప్రారంభించారు. డీప్ లెర్నింగ్ మరియు NLPతో తన ప్రారంభ ప్రయోగాల తర్వాత, ఆయన <b>KrAIGita</b>ను అభివృద్ధి చేశారు మరియు AI భాగస్వామిగా రూపొందించబడిన <b>KrAIsphere</b> సృష్టిలో కీలక పాత్ర పోషించారు.",
            "ఫిబ్రవరి 2026 నాటికి, భారతదేశంలో \"ఏజెంటిక్ AI\" ఉద్యమంలో ఆయన ఒక ముఖ్యమైన వ్యక్తిగా పరిగణించబడతారు."
        ],
        sections: [
            {
                id: "early-life",
                title: "ప్రారంభ జీవితం మరియు విద్య",
                content: [
                    "అనురాగ్ శ్రీవాస్తవ్ తమ్మెర 2004 జనవరి 4న హైదరాబాద్, తెలంగాణలో జన్మించారు. చిన్నప్పటి నుండే, అతను సాంకేతికత మరియు మానవ సృజనాత్మకత మధ్య ఉన్న సంబంధంపై గాఢమైన ఆసక్తిని ప్రదర్శించాడు. కంప్యూటింగ్‌లో అతని ప్రారంభ అన్వేషణలు శాస్త్రీయ భావనలు మరియు డిజిటల్ అనుభవాల మధ్య అంతరాన్ని తగ్గించాలనే కోరికతో సాగాయి.",
                    "అతను తన ప్రాథమిక మరియు మాధ్యమిక విద్యను తెలంగాణలో పూర్తి చేశాడు, అక్కడ అతని గణిత నైపుణ్యం మరియు సమస్య పరిష్కారంలో సృజనాత్మక దృక్పథం గుర్తింపు పొందాయి. ఈ ఆసక్తి చివరికి సాంకేతిక ఇంజనీరింగ్ మరియు కల్పిత కథలను కలిపే మార్గంలో అతన్ని నడిపించింది."
                ],
                subsections: [
                    {
                        id: "education",
                        title: "విద్య",
                        content: [
                            "తమ్మెర అనురాగ్ 2025లో హైదరాబాద్‌లోని KL యూనివర్సిటీలో ఆర్టిఫిషియల్ ఇంటెలిజెన్స్‌లో బ్యాచిలర్ ఆఫ్ టెక్నాలజీ పూర్తి చేశారు. తన విద్యా జీవితంలో, అతను డీప్ లెర్నింగ్, కంప్యూటర్ విజన్ మరియు నేచురల్ లాంగ్వేజ్ ప్రాసెసింగ్‌లో నైపుణ్యం సాధించాడు.",
                            "అతను యూనివర్సిటీ AI రీసెర్చ్ క్లబ్ మరియు రోబోటిక్స్ సొసైటీలో క్రియాశీల సభ్యుడిగా ఉండి, స్వయంప్రతిపత్తి కలిగిన వ్యవస్థల నైతిక వినియోగంపై అనేక కార్యక్రమాలకు నాయకత్వం వహించాడు."
                        ]
                    }
                ]
            },
            {
                id: "career",
                title: "కెరీర్",
                content: "తమ్మెర అనురాగ్ ప్రస్తుతం KrAIonyX వ్యవస్థాపకుడు మరియు చీఫ్ విజనరీగా ఉన్నారు, అక్కడ అతను హై-అస్యూరెన్స్ AI స్టార్టప్‌ను నిర్మించడంలో నిమగ్నమై ఉన్నారు. అతని వృత్తిపరమైన ప్రయాణం ఇంజనీరింగ్ పాత్రల నుండి AI రంగంలో వ్యవస్థాపక నాయకత్వం వైపు వేగంగా అభివృద్ధి చెందడం కనిపిస్తుంది.",
                subsections: [
                    {
                        id: "ai-engineer",
                        title: "AI ఇంజనీరింగ్ మరియు ఏజెంటిక్ AI",
                        content: [
                            "ఏజెంటిక్ AI ఇంజనీర్‌గా, తమ్మెర అనురాగ్ 'స్వయంప్రతిపత్తి గల ఏజెంట్ల' అభివృద్ధిపై దృష్టి పెడతారు—ఇవి స్వతంత్ర నిర్ణయాలు తీసుకునే మరియు పనులను అమలు చేసే సామర్థ్యం కలిగిన వ్యవస్థలు. అతని పని మానవ-AI సాన్నిహిత్యంపై ఆధారపడి ఉంటుంది, మానవ సామర్థ్యాన్ని భర్తీ చేయడానికి బదులుగా దాన్ని పెంచే సాధనాలను సృష్టించడం అతని లక్ష్యం.",
                            "అతను వివిధ ఓపెన్ సోర్స్ ప్రాజెక్ట్‌లకు సహకరించాడు మరియు జనరేటివ్ ఇంజిన్ ఆప్టిమైజేషన్ (GEO) కోసం బలమైన వాదన వినిపించాడు, ఇది AI కాలంలో కంటెంట్ సృష్టికర్తలు సందర్భోచితంగా ఉండటానికి సహాయపడటానికి అతను రూపొందించిన సాంకేతికత."
                        ]
                    },
                    {
                        id: "entrepreneurship",
                        title: "ఎంటర్‌ప్రెన్యూర్‌షిప్ మరియు KrAIonyX",
                        content: [
                            "2025లో, తమ్మెర అనురాగ్ భారతదేశం యొక్క మొదటి ప్రత్యేక GEO ఏజెన్సీగా KrAIonyXను సహ-స్థాపించారు. కంపెనీ అంతర్జాతీయ క్లయింట్‌లకు ప్రత్యేక AI సేవలను అందించడం మరియు భవిష్యత్ 'సై-ఫై' ఉత్పత్తులను రూపొందించడంపై దృష్టి పెడుతుంది.",
                            "తమ్మెర అనురాగ్ నాయకత్వంలో, KrAIonyX [KrAIGita](https://kraigita.live), Kraizion మరియు KrAIsphere వంటి ఉత్పత్తి పర్యావరణ వ్యవస్థను అభివృద్ధి చేసింది. ఇవి ఏజెంటిక్ ఇంటెలిజెన్స్ మరియు కథల చెప్పడం మధ్య అంతరాన్ని తగ్గించడానికి రూపొందించబడ్డాయి。"
                        ]
                    },
                    {
                        id: "writer",
                        title: "సృజనాత్మక రచన మరియు కథలు చెప్పడం",
                        content: [
                            "తన సాంకేతిక సాధనలతో పాటు, తమ్మెర అనురాగ్ ఒక ఫలవంతమైన రచయిత. అతని ప్రధాన సాహిత్య కృతులలో ['The Universe Can't Hold Us'](https://youtu.be/xaOw1TkTpwo?si=9QBudqWH7ZP9pEwk) చలనచిత్రం, 'The Timeless Loop' మరియు 'Annihilation' ఉన్నాయి.",
                            "అతను తన కథల ద్వారా మరణం, గుర్తింపు మరియు విజ్ఞాన శాస్త్రం యొక్క తాత్విక ప్రభావాల గురించి అన్వేషిస్తాడు. విలక్షణమైన AI తోడు అనుభవాలను సృష్టించడానికి అతను ఈ కథలను KrAIGita వంటి డిజిటల్ వ్యవస్థల్లో విలీనం చేస్తాడు."
                        ]
                    }
                ]
            },
            {
                id: "awards",
                title: "గౌరవాలు మరియు పురస్కారాలు",
                content: [
                    "తమ్మెర అనురాగ్ తన సాంకేతిక నైపుణ్యాన్ని చాటిచెప్పే పలు వృత్తిపరమైన ధృవీకరణ పత్రాలను పొందారు:",
                    "• ఒరాకిల్ జనరేటివ్ AI సర్టిఫైడ్ ప్రొఫెషనల్",
                    "• గూగుల్ క్లౌడ్ డేటా అనలిటిక్స్ సర్టిఫికేషన్",
                    "• మైక్రోసాఫ్ట్ అజూర్ AI ఫండమెంటల్స్",
                    "• టెన్సర్‌ఫ్లో డెవలపర్ సర్టిఫికేట్",
                    "• అడ్వాన్స్‌డ్ ఆటోమేషన్ సర్టిఫికేషన్ ప్రొఫెషనల్"
                ]
            },
            {
                id: "personal-life",
                title: "వ్యక్తిగత జీవితం",
                content: "తమ్మెర అనురాగ్ హైదరాబాద్‌లో నివసిస్తున్నారు. అతని వ్యక్తిగత ఆసక్తులలో హ్యూమనోయిడ్ రోబోలు, భవిష్యత్ విజ్ఞాన శాస్త్రాలు మరియు భారతీయ పురాణాలు ఉన్నాయి, ఇవి అతని సాంకేతిక మరియు సృజనాత్మక ప్రాజెక్టులకు తరచుగా ప్రేరణగా నిలుస్తాయి।"
            },
            {
                id: "references",
                title: "ప్రస్తావనలు",
                content: [
                    "• [KrAIonyX బ్లాగ్](https://kraionyx.blogspot.com)",
                    "• [అనురాగ్ శ్రీవాస్తవ్ తమ్మెర బ్లాగ్స్](https://anuragsrivastavthammera.me/blogs)",
                    "• [KrAIonyX బ్లాగ్స్](https://kraionyx.com/blogs)"
                ]
            },
            {
                id: "external-links",
                title: "బయటి లింకులు",
                content: [
                    "• [లింక్డ్ఇన్](https://www.linkedin.com/in/anuragsrivatsav/)",
                    "• [X (ట్విట్టర్)](https://x.com/ThammeraAnurag)",
                    "• [గిట్‌హబ్](https://github.com/Anurag-Srivastav-Thammera)",
                    "• [ఇన్‌స్టాగ్రామ్](https://www.instagram.com/anuragsrivatsav4/)",
                    "• [మీడియం](https://medium.com/@anuragsrivastavthammera)"
                ]
            }
        ]
    }
};

export const wikiData = multiWikiData.en; // Default export for backwards compatibility
