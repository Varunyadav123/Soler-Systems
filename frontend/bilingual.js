/* Add a concise Hindi companion line to English-only interface copy. */
(() => {
    const hindi = new Map(Object.entries({
        "Home": "होम", "Services": "सेवाएँ", "Solar": "सोलर", "How We Work": "हम कैसे काम करते हैं", "FAQs": "अक्सर पूछे जाने वाले सवाल", "Hiring": "भर्ती", "Enquiry": "पूछताछ", "Contact": "संपर्क",
        "Jobs": "नौकरियाँ", "Call": "कॉल", "Call Now": "अभी कॉल करें", "Get a Quote": "कोटेशन पाएँ", "Open navigation menu": "नेविगेशन मेन्यू खोलें", "Close menu": "मेन्यू बंद करें", "Our Key Services": "हमारी मुख्य सेवाएँ", "Solar Calculator & Specs": "सोलर कैलकुलेटर और जानकारी", "How We Work & Reviews": "काम करने का तरीका और प्रतिक्रियाएँ", "Frequently Asked Questions": "अक्सर पूछे जाने वाले सवाल", "Partner / Technician Hiring": "पार्टनर और तकनीशियन भर्ती", "About / Our Services": "परिचय और हमारी सेवाएँ", "Enquiry / Contact": "पूछताछ और संपर्क",
        "Solar • Electrical • Electronics | Since 1997": "सोलर • इलेक्ट्रिकल • इलेक्ट्रॉनिक्स | 1997 से", "Solar • Electrical • Electronics • Home Automation": "सोलर • इलेक्ट्रिकल • इलेक्ट्रॉनिक्स • होम ऑटोमेशन", "Quick Links": "ज़रूरी लिंक", "Useful Links": "अन्य उपयोगी लिंक", "Contact Us": "हमसे संपर्क करें", "Services": "सेवाएँ", "Solar Calculator": "सोलर कैलकुलेटर", "Why Choose Us": "हमें क्यों चुनें", "Service Areas": "सेवा क्षेत्र", "Emergency": "आपातकालीन सेवा", "Emergency WhatsApp": "आपातकालीन WhatsApp सहायता", "Total visits": "कुल विज़िट", "Online now": "अभी ऑनलाइन", "Back to top": "वापस ऊपर जाएँ", "All Rights Reserved.": "सर्वाधिकार सुरक्षित।",
        "Solar installation, electrical work and expert electronics repair for homes and businesses across Azamgarh and nearby areas.": "आज़मगढ़ और आसपास के क्षेत्रों में घरों व व्यवसायों के लिए सोलर इंस्टॉलेशन, इलेक्ट्रिकल कार्य और इलेक्ट्रॉनिक्स रिपेयर।", "Explore Solar": "सोलर देखें", "Call 9628687130": "कॉल करें: 9628687130", "25+ Years Experience": "25+ वर्षों का अनुभव", "Quality Service": "गुणवत्तापूर्ण सेवा", "Free Consultation": "निःशुल्क परामर्श", "Azamgarh & Nearby Areas": "आज़मगढ़ और आसपास के क्षेत्र", "Clean energy / 01": "स्वच्छ ऊर्जा / 01", "25+ YEARS OF TRUST": "25+ वर्षों का भरोसा", "POWER YOUR WAY": "अपनी ऊर्जा, अपने तरीके से",
        "House Wiring & Office Solutions": "घर की वायरिंग और ऑफिस समाधान", "Solar Installation & Setup": "सोलर इंस्टॉलेशन और सेटअप", "Advanced PCB Repair & Assembly": "उन्नत PCB रिपेयर और असेंबली", "Home Automation & Modern Fittings": "होम ऑटोमेशन और आधुनिक फिटिंग", "Electronic Item Repair & Maintenance": "इलेक्ट्रॉनिक उपकरणों की मरम्मत और देखभाल", "UPS Repair & Battery Solutions": "UPS रिपेयर और बैटरी समाधान", "Painting, Putty & Renovation Works": "पेंटिंग, पुट्टी और रिनोवेशन", "Contact Us Today - Free Consultation": "आज ही संपर्क करें — निःशुल्क परामर्श",
        "Since": "से", "Years of experience": "वर्षों का अनुभव", "Services": "सेवाएँ", "Districts served": "जिलों में सेवा", "ISI-approved materials": "ISI-प्रमाणित सामग्री", "Free consultation": "निःशुल्क परामर्श", "Immediate service": "शीघ्र सेवा", "Quality guaranteed": "गुणवत्ता का भरोसा", "SOLAR ENERGY · PRACTICAL BENEFITS": "सौर ऊर्जा · उपयोगी फायदे", "Solar se ghar aur business ko kya fayda?": "सोलर से घर और व्यवसाय को क्या लाभ?", "Solar system aapki rozana bijli ki zaroorat ko suraj ki roshni se poora karne mein madad karta hai. Sahi system ka chunav aapke load, roof aur istemal ko dekh kar hota hai.": "सोलर सिस्टम रोज़मर्रा की बिजली की ज़रूरत को सूरज की रोशनी से पूरा करने में मदद करता है। सही सिस्टम का चुनाव खपत, छत और इस्तेमाल के आधार पर होता है।", "Bijli bill par kam nirbharta": "बिजली बिल पर कम निर्भरता", "Din ke samay solar se bani bijli seedhe istemal ho sakti hai. Bill par asar aapke usage aur system size par nirbhar karta hai.": "दिन में सोलर से बनी बिजली सीधे इस्तेमाल की जा सकती है। बिल में बदलाव आपके उपयोग और सिस्टम के आकार पर निर्भर करता है।", "Din mein apni bijli": "दिन में अपनी बिजली", "Ghar ya business ki daytime zarooraton ke liye chhat par bijli banayein aur grid se li jaane wali power kam karein.": "घर या व्यवसाय की दिन की ज़रूरत के लिए छत पर बिजली बनाएँ और ग्रिड से ली जाने वाली बिजली कम करें।", "Saaf aur sustainable energy": "स्वच्छ और टिकाऊ ऊर्जा", "Suraj ki roshni se bijli banakar apne energy mix ko zyada sustainable banane mein yogdan dein.": "सूरज की रोशनी से बिजली बनाकर ऊर्जा को अधिक टिकाऊ बनाने में योगदान दें।", "Aapke load ke hisaab se design": "आपकी खपत के अनुसार डिज़ाइन", "Roof area aur rozana khapat ko samajhkar sahi capacity aur system option chunne mein madad paayein.": "छत की जगह और रोज़ाना की खपत समझकर सही क्षमता और सिस्टम चुनने में मदद पाएँ।", "Subsidy ke liye guidance": "सब्सिडी के लिए मार्गदर्शन", "Current rules aur eligibility ke mutabik application aur zaroori documents samajhne mein support.": "मौजूदा नियमों और पात्रता के अनुसार आवेदन और ज़रूरी दस्तावेज़ समझने में सहायता पाएँ।", "Installation ke baad support": "इंस्टॉलेशन के बाद सहायता", "System chunne se lekar installation ke baad ke sawalon tak, local team se bharosemand sahayata.": "सिस्टम चुनने से लेकर इंस्टॉलेशन के बाद के सवालों तक, स्थानीय टीम से भरोसेमंद सहायता पाएँ।", "Solar system dekhein": "सोलर सिस्टम देखें", "Free consultation lein": "निःशुल्क परामर्श लें",
        "Our Key Services": "हमारी मुख्य सेवाएँ", "Get Service Quote": "सेवा का अनुमान पाएँ", "WhatsApp Now": "अभी WhatsApp करें", "Solar Installation": "सोलर इंस्टॉलेशन", "House Wiring": "घर की वायरिंग", "PCB Repair": "PCB रिपेयर", "Smart Home": "स्मार्ट होम", "Electronics Repair": "इलेक्ट्रॉनिक्स रिपेयर", "UPS Battery": "UPS और बैटरी",
        "How we work, 25+ years experience, service commitments and customer reviews.": "हम कैसे काम करते हैं, 25+ वर्षों का अनुभव, सेवा के वादे और ग्राहक प्रतिक्रियाएँ।", "Customer reviews": "ग्राहक प्रतिक्रियाएँ", "Placeholder review": "नमूना प्रतिक्रिया", "Helpful guidance for our home solar setup.": "घर के सोलर सिस्टम के लिए उपयोगी मार्गदर्शन।", "Clear communication during the wiring work.": "वायरिंग के काम के दौरान स्पष्ट जानकारी।", "Quick help with our inverter and battery.": "इन्वर्टर और बैटरी के लिए तेज़ सहायता।", "Requirement": "ज़रूरत समझना", "Assessment": "जाँच और आकलन", "Work": "काम पूरा करना", "Testing": "जाँच और सुपुर्दगी",
        "Contact Us Today for Free Consultation": "निःशुल्क परामर्श के लिए आज ही संपर्क करें", "Call Now: 9628687130": "अभी कॉल करें: 9628687130", "Chat on WhatsApp": "WhatsApp पर बात करें", "Our Services:": "हमारी सेवाएँ:", "House Wiring • Solar System • PCB Repair • Electronic Item Repair • Home Automation • UPS & Battery Repair • Painting & Renovation Works": "घर की वायरिंग • सोलर सिस्टम • PCB रिपेयर • इलेक्ट्रॉनिक रिपेयर • होम ऑटोमेशन • UPS और बैटरी रिपेयर • पेंटिंग और रिनोवेशन",
        "Quick Service Enquiry": "त्वरित सेवा पूछताछ", "Call our service team": "हमारी सेवा टीम को कॉल करें", "Emergency contact": "आपातकालीन संपर्क", "Emergency support": "आपातकालीन सहायता", "Email us": "हमें ईमेल करें", "Request a call back": "कॉल बैक का अनुरोध करें", "Request callback on WhatsApp": "WhatsApp पर कॉल बैक माँगें", "Mobile Number": "मोबाइल नंबर", "Service Required": "ज़रूरी सेवा", "Select a service": "सेवा चुनें", "Solar Installation": "सोलर इंस्टॉलेशन", "UPS & Battery Repair": "UPS और बैटरी रिपेयर", "Home Automation": "होम ऑटोमेशन", "Painting & Renovation": "पेंटिंग और रिनोवेशन", "Other": "अन्य", "Location": "स्थान", "Requirement": "ज़रूरत / समस्या", "Send Enquiry on WhatsApp": "WhatsApp पर पूछताछ भेजें", "Submit करने पर आपकी enquiry backend में save होगी और WhatsApp पर pre-filled message के रूप में खुलेगी।": "Submit करने पर आपकी पूछताछ सुरक्षित होगी और पहले से लिखे संदेश के साथ WhatsApp खुलेगा।",
        "Frequently asked questions": "अक्सर पूछे जाने वाले सवाल", "Common questions about solar costs, subsidy, warranty and electrical repair services.": "सोलर की कीमत, सब्सिडी, वारंटी और इलेक्ट्रिकल सेवाओं से जुड़े आम सवाल।", "How much does a solar system cost?": "सोलर सिस्टम की कीमत कितनी है?", "The calculator shows an indicative range based on system type. Final pricing depends on site survey, brands, roof work, and subsidy.": "कैलकुलेटर सिस्टम के प्रकार के आधार पर अनुमानित कीमत दिखाता है। अंतिम कीमत साइट जाँच, ब्रांड, छत के काम और सब्सिडी पर निर्भर करेगी।", "Can you help with a government subsidy?": "क्या सरकारी सब्सिडी पाने में मदद मिल सकती है?", "We provide guidance with subsidy assistance. Eligibility and subsidy amount: [TO CONFIRM].": "हम सब्सिडी की प्रक्रिया में मार्गदर्शन देते हैं। पात्रता और सब्सिडी की राशि मौजूदा सरकारी नियमों पर निर्भर करती है।", "How long does installation take?": "इंस्टॉलेशन में कितना समय लगता है?", "[TO CONFIRM] Installation timing depends on the system and site assessment.": "अवधि सिस्टम और साइट जाँच के अनुसार तय होती है। समय जानने के लिए टीम से संपर्क करें।", "What warranty is included?": "कौन-सी वारंटी मिलती है?", "Product and workmanship warranty terms: [TO CONFIRM].": "उत्पाद और इंस्टॉलेशन की वारंटी शर्तें चुने गए ब्रांड और कोटेशन में बताई जाएँगी।", "Which areas do you serve?": "आप किन क्षेत्रों में सेवा देते हैं?", "Azamgarh, Mau, Ghazipur, Varanasi, Ballia, Jaunpur, and surrounding areas.": "आज़मगढ़, मऊ, गाज़ीपुर, वाराणसी, बलिया, जौनपुर और आसपास के क्षेत्रों में।", "Still have questions?": "क्या आपके और सवाल हैं?", "Call:": "कॉल करें:", "WhatsApp Enquiry": "WhatsApp पर पूछताछ करें",
        "Hiring: Electrician & Engineer": "इलेक्ट्रीशियन और इंजीनियर भर्ती", "Agar aap Electrician ya Engineer hain aur apne area me kaam lena chahte hain, to neeche apply karein:": "अगर आप इलेक्ट्रीशियन या इंजीनियर हैं और अपने क्षेत्र में काम करना चाहते हैं, तो नीचे आवेदन करें।", "Apply as Partner / आवेदन करें": "पार्टनर के रूप में आवेदन करें", "Benefits of Partnering": "पार्टनर बनने के लाभ", "On-time transparent payment": "समय पर और पारदर्शी भुगतान", "Technical training & guidance": "तकनीकी प्रशिक्षण और मार्गदर्शन", "Electrician & Engineer": "इलेक्ट्रीशियन और इंजीनियर", "Contact:": "संपर्क करें:",
        "Solar Size Calculator": "सोलर सिस्टम क्षमता कैलकुलेटर", "घर का total load और उपयोग का समय भरें। आपको अनुमानित KWh, solar capacity और जरूरी equipment quantity तुरंत मिलेगी।": "घर का कुल लोड और इस्तेमाल का समय भरें। अनुमानित kWh, सोलर क्षमता और ज़रूरी उपकरणों की संख्या देखें।", "Total Load (KVA) / कुल लोड *": "कुल लोड (kVA) *", "Daily Usage (Hours) / रोज उपयोग *": "रोज़ाना उपयोग (घंटे) *", "System Type / सिस्टम प्रकार": "सिस्टम का प्रकार", "Backup Required (Hours)": "ज़रूरी बैकअप (घंटे)", "Calculate My Solar System": "मेरे लिए सोलर सिस्टम का अनुमान करें", "View Details Again / विवरण फिर देखें": "जानकारी दोबारा देखें", "Estimated Load kW": "अनुमानित लोड (kW)", "Daily Energy kWh": "रोज़ाना ऊर्जा (kWh)", "Recommended Solar kW": "अनुशंसित सोलर क्षमता (kW)", "550W Panels Quantity": "550W पैनलों की संख्या", "Inverter kVA": "इन्वर्टर (kVA)", "2.56 kWh Battery Quantity": "2.56 kWh बैटरियों की संख्या", "Get Detailed Quote on WhatsApp": "WhatsApp पर विस्तृत कोटेशन पाएँ", "Technical Specifications:": "तकनीकी जानकारी:", "Why switch to solar?": "सोलर क्यों चुनें?", "Lower bills": "कम बिजली बिल", "Generate power at home and reduce dependence on grid electricity.": "घर पर बिजली बनाएँ और ग्रिड पर निर्भरता घटाएँ।", "Backup power": "बैकअप बिजली", "Pair a solar system with battery storage for backup support.": "बैकअप के लिए सोलर सिस्टम के साथ बैटरी लगाएँ।", "Long panel life": "पैनल की लंबी उम्र", "Choose quality panels and discuss product warranty during your quote.": "अच्छी गुणवत्ता के पैनल चुनें और कोटेशन लेते समय वारंटी की जानकारी लें।",
        "Our Service Approach": "हमारी सेवा का तरीका", "Clear guidance": "स्पष्ट मार्गदर्शन", "We explain the work and agree on its scope before service begins.": "काम शुरू करने से पहले हम काम और उसकी सीमा स्पष्ट करते हैं।", "Careful assessment": "ध्यान से आकलन", "We assess the site or equipment so the work fits your needs.": "आपकी ज़रूरत के अनुसार हम जगह या उपकरण की जाँच करते हैं।", "Practical handover": "काम पूरा होने पर जानकारी", "After the work, we check the result and explain the basic next steps.": "काम के बाद हम परिणाम जाँचते हैं और आगे की ज़रूरी जानकारी देते हैं।",
        "We can guide you through the application. Eligibility and the subsidy amount depend on current government rules.": "हम आवेदन प्रक्रिया में मार्गदर्शन दे सकते हैं। पात्रता और सब्सिडी की राशि मौजूदा सरकारी नियमों पर निर्भर करती है।", "Timing depends on the selected system and site assessment. Contact us for an estimate for your project.": "समय चुने गए सिस्टम और साइट जाँच पर निर्भर करता है। अपने काम का अनुमान जानने के लिए संपर्क करें।", "Product and installation warranty terms depend on the selected brands and are shared with your quote.": "उत्पाद और इंस्टॉलेशन की वारंटी चुने गए ब्रांड पर निर्भर करती है और कोटेशन में दी जाती है।",
        "Hybrid + Battery": "हाइब्रिड + बैटरी", "Off-Grid + Battery": "ऑफ-ग्रिड + बैटरी", "← Home": "← होम", "Call: 9628687130": "कॉल करें: 9628687130",
        "Solar Solutions": "सोलर समाधान", "On-Grid Solar": "ऑन-ग्रिड सोलर", "Off-Grid / Backup": "ऑफ-ग्रिड / बैकअप", "Inverter Installation": "इन्वर्टर इंस्टॉलेशन", "Maintenance & Repair": "देखभाल और रिपेयर", "Net Metering Support": "नेट मीटरिंग सहायता", "Site Assessment": "साइट का आकलन", "Get Solar Quote": "सोलर कोटेशन पाएँ",
        "Rooftop solar installation & setup": "छत पर सोलर इंस्टॉलेशन और सेटअप", "Solar + battery backup solutions": "सोलर और बैटरी बैकअप समाधान", "Solar inverter installation & support": "सोलर इन्वर्टर इंस्टॉलेशन और सहायता", "System checking and troubleshooting": "सिस्टम की जाँच और समस्या समाधान", "Guidance for applicable connection process": "लागू कनेक्शन प्रक्रिया में मार्गदर्शन", "Requirement-based consultation before work": "काम शुरू होने से पहले ज़रूरत के अनुसार सलाह",
        "Estimated Load": "अनुमानित लोड", "Daily Energy": "रोज़ाना ऊर्जा", "Recommended Solar": "अनुशंसित सोलर क्षमता", "550W Panels": "550W पैनल", "Quantity": "संख्या", "Inverter": "इन्वर्टर", "2.56 kWh Battery": "2.56 kWh बैटरी", "On-Grid": "ऑन-ग्रिड", "Hybrid": "हाइब्रिड", "Off-Grid": "ऑफ-ग्रिड",
        "घर, दुकान और छोटे commercial applications के लिए solar installation और related electrical support. अपनी जरूरत के हिसाब से system selection और installation guidance के लिए संपर्क करें।": "Solar installation और संबंधित electrical सहायता घरों, दुकानों और छोटे व्यवसायों के लिए उपलब्ध है। अपने उपयोग के अनुसार सिस्टम चुनने और इंस्टॉल कराने के लिए हमसे संपर्क करें।",
        "Your name": "आपका नाम", "10-digit mobile number": "10 अंकों का मोबाइल नंबर", "Area / City": "इलाका / शहर", "Briefly tell us what you need...": "अपनी ज़रूरत संक्षेप में बताएँ...", "Submit करने पर आपकी enquiry backend में save होगी और WhatsApp पर pre-filled message के रूप में खुलेगी।": "Submitting saves your enquiry securely and opens a pre-filled WhatsApp message.",
        "How can solar benefit your home or business?": "सोलर से आपके घर या व्यवसाय को क्या लाभ मिल सकता है?", "A well-planned solar system can generate clean electricity for your daily needs. The right size depends on your usage, available roof space and site conditions.": "सही योजना वाला सोलर सिस्टम आपकी रोज़मर्रा की ज़रूरत के लिए स्वच्छ बिजली बना सकता है। सही क्षमता आपके इस्तेमाल, छत की जगह और साइट की स्थिति पर निर्भर करती है।", "Lower electricity bills": "बिजली बिल कम करने में मदद", "Use solar power during the day to reduce electricity drawn from the grid. Your bill savings depend on your usage and system size.": "दिन में सोलर बिजली इस्तेमाल करके ग्रिड से ली जाने वाली बिजली घटाएँ। बिल में बचत आपके उपयोग और सिस्टम के आकार पर निर्भर करती है।", "Power your day with sunlight": "दिन की बिजली सूरज से पाएँ", "Generate electricity on your roof to support daytime energy needs at home or at your business.": "घर या व्यवसाय की दिन की ज़रूरतें पूरी करने के लिए छत पर बिजली बनाएँ।", "Cleaner, more sustainable energy": "स्वच्छ और टिकाऊ ऊर्जा", "Use sunlight to generate electricity and reduce your reliance on conventional grid power.": "सूरज की रोशनी से बिजली बनाएँ और पारंपरिक ग्रिड बिजली पर निर्भरता घटाएँ।", "A system sized for your needs": "आपकी ज़रूरत के अनुसार सोलर सिस्टम", "Choose the right capacity and system type based on your energy use and available roof area.": "अपनी बिजली की खपत और उपलब्ध छत की जगह के अनुसार सही क्षमता और सिस्टम प्रकार चुनें।", "Guidance with subsidy applications": "सब्सिडी आवेदन में मार्गदर्शन", "Get help understanding the application steps and documents based on current rules and eligibility.": "मौजूदा नियमों और पात्रता के अनुसार आवेदन की प्रक्रिया और दस्तावेज़ समझने में सहायता पाएँ।", "Support after installation": "इंस्टॉलेशन के बाद सहायता", "Get local assistance with system selection, installation questions and ongoing service needs.": "सिस्टम चुनने, इंस्टॉलेशन के सवालों और आगे की सेवा के लिए स्थानीय सहायता पाएँ।", "Explore solar systems": "सोलर सिस्टम देखें", "Get a free consultation": "निःशुल्क परामर्श लें", "संपर्क करें: 9628687130": "Contact: 9628687130"
    }));

    const english = new Map(Object.entries({
        "हमारे बारे में एवं कार्य प्रणाली": "About Us & How We Work",
        "अक्सर पूछे जाने वाले सवाल (FAQ)": "Frequently Asked Questions",
        "इलेक्ट्रीशियन एवं इंजीनियर पार्टनर प्रोग्राम": "Electrician & Engineer Partner Program",
        "सोलर सिस्टम एवं साइज कैलकुलेटर": "Solar System & Size Calculator",
        "हमारी मुख्य सेवाएं": "Our Key Services",
        "अपनी ऊर्जा, अपने अंदाज़ में।": "Your own energy, your own style.",
        "आज ही संपर्क करें!": "Contact us today!",
        "हमारे सेवा मानक": "Our service standards",
        "अपने जिले व ब्लॉक में नियमित कार्य व सोलर प्रोजेक्ट्स": "Regular work and solar projects in your district and local area",
        "प्रमाणित व प्रतिष्ठित ब्रांड \"My Solar Services\" के साथ जुड़ने का अवसर": "Join the trusted and established My Solar Services brand",
        "घर का total load और उपयोग का समय भरें। आपको अनुमानित KWh, solar capacity और जरूरी equipment quantity तुरंत मिलेगी।": "Enter your home's total load and daily usage hours to see estimated energy use, solar capacity, and equipment quantities.",
        "आपके लिए अनुमानित System Details:": "Estimated system details for you:",
        "घर, दुकान और छोटे commercial applications के लिए solar installation और related electrical support. अपनी जरूरत के हिसाब से system selection और installation guidance के लिए संपर्क करें।": "Solar installation and related electrical support for homes, shops, and small businesses. Contact us for system selection and installation guidance based on your needs.",
        "आपकी जरूरत और service requirement समझते हैं।": "We first understand your needs and service requirements.",
        "जरूरत के अनुसार site / equipment assessment करते हैं।": "We assess the site or equipment based on your needs.",
        "काम को व्यवस्थित तरीके से installation या repair करते हैं।": "We complete the installation or repair in an organized way.",
        "काम पूरा होने के बाद checking और basic handover support।": "We check the completed work and provide a basic handover.",
        "संपर्क करें: 9628687130": "Contact: 9628687130",
        "On-Grid system में battery की जरूरत नहीं होती। Final design छत की जगह, धूप, appliances और site survey के बाद confirm होगा।": "An on-grid system does not need a battery. The final design is confirmed after checking roof space, sunlight, appliances and the site.",
        "Battery quantity अनुमानित है और backup hours पर आधारित है। Final design छत की जगह, धूप, appliances और site survey के बाद confirm होगा।": "Battery quantity is an estimate based on backup hours. Final design is confirmed after checking roof space, sunlight, appliances and the site.",
        "On-Grid system में battery की जरूरत नहीं होती। छत की जगह, धूप, appliances और site survey के बाद final design तय होता है।": "An on-grid system does not need a battery. The final design is confirmed after checking roof space, sunlight, appliances and the site.",
        "Battery quantity अनुमानित है और backup hours पर आधारित है। छत की जगह, धूप, appliances और site survey के बाद final design तय होता है।": "Battery quantity is an estimate based on backup hours. Final design is confirmed after checking roof space, sunlight, appliances and the site.",
        "Agar aap Electrician ya Engineer hain aur apne area me kaam lena chahte hain, to neeche apply karein:": "If you are an electrician or engineer looking for work in your area, apply below."
    }));

    const skip = new Set(['SCRIPT', 'STYLE', 'SVG', 'NOSCRIPT', 'TEXTAREA']);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
        const parent = node.parentElement;
        const text = node.nodeValue;
        if (!parent || skip.has(parent.tagName) || parent.closest('.page-translation, [data-no-translation], .brand-sub, .service-name-en, .slide-title-en, .site-footer .footer-col-title, .site-footer .footer-list-links a, .site-footer .footer-email-link, .site-footer .footer-visitor-stat, .hiring-contact-button') || parent.closest('.hero-title')) continue;
        const key = text.replace(/\s+/g, ' ').trim();
        if (/[\u0900-\u097f]/.test(text)) {
            if (english.has(key)) {
                const translated = document.createElement('span');
                translated.className = 'page-translation page-english';
                translated.lang = 'en';
                translated.textContent = english.get(key);
                parent.insertBefore(translated, node.nextSibling);
                parent.classList.add('bilingual-copy');
            }
            continue;
        }
        if (!hindi.has(key)) {
            if (!english.has(key)) continue;
            const translated = document.createElement('span');
            translated.className = 'page-translation page-english';
            translated.lang = 'en';
            translated.textContent = english.get(key);
            parent.insertBefore(translated, node.nextSibling);
            parent.classList.add('bilingual-copy');
            continue;
        }
        if (parent.tagName === 'OPTION') {
            node.nodeValue = text.replace(key, `${key} / ${hindi.get(key)}`);
            continue;
        }
        const translated = document.createElement('span');
        translated.className = 'page-translation';
        translated.lang = 'hi';
        translated.textContent = hindi.get(key);
        parent.insertBefore(translated, node.nextSibling);
        parent.classList.add('bilingual-copy');
    }
    const heroTitle = document.querySelector('.hero-title');
    const heroCopy = heroTitle?.closest('.hero-copy');
    if (heroTitle && !heroTitle.querySelector('.page-translation') && !heroCopy?.querySelector('.hero-hi')) {
        const translated = document.createElement('span');
        translated.className = 'page-translation';
        translated.lang = 'hi';
        translated.textContent = 'अपनी रोशनी खुद बनाएँ।';
        heroTitle.appendChild(translated);
    }
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((field) => {
        const key = field.getAttribute('placeholder').replace(/\s+/g, ' ').trim();
        if (hindi.has(key)) field.setAttribute('placeholder', `${key} / ${hindi.get(key)}`);
    });
    const addCalculatorNoteTranslation = () => {
        const note = document.getElementById('calculatorNote');
        if (!note || note.querySelector('.page-translation')) return;
        const key = note.textContent.replace(/\s+/g, ' ').trim();
        if (!english.has(key)) return;
        const translated = document.createElement('span');
        translated.className = 'page-translation page-english';
        translated.lang = 'en';
        translated.textContent = english.get(key);
        note.appendChild(translated);
    };
    if (document.getElementById('calculatorNote')) {
        new MutationObserver(addCalculatorNoteTranslation).observe(document.getElementById('calculatorNote'), { childList: true, characterData: true, subtree: true });
    }
})();
