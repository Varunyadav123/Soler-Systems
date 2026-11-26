const blogPosts = [
    {
        slug: 'solar-installation-guide',
        title: 'Solar Installation Guide',
        category: 'Solar',
        date: '2026-09-16',
        summary: 'A practical guide to planning, sizing, and installing a solar system for homes and small businesses.',
        sections: [
            'A solar system works best when you start with accurate load data. Check your daily electricity usage, the appliances you run most often, and the hours of sunlight available at your property.',
            'For a small home setup, the system size usually depends on available roof space, inverter capacity, and backup needs. In many cases, a properly sized on-grid or hybrid system gives better long-term value than oversizing the setup.',
            'Before installation, verify the roof direction, shading, and panel mounting surface. A solid structure and safe wiring ensure better performance and lower maintenance costs over time.',
            'After installation, the system should be tested for voltage, string output, battery backup, and inverter settings. Maintenance remains simple when panels stay clean and electrical connections are checked periodically.'
        ]
    },
    {
        slug: 'ups-battery-repair-tips',
        title: 'UPS & Battery Repair Tips',
        category: 'Repair',
        date: '2026-09-16',
        summary: 'Simple checks to identify common UPS and battery issues before calling for a service visit.',
        sections: [
            'A UPS that starts beeping or shuts down unexpectedly often points to battery health, loose terminals, or poor input voltage. Always inspect the battery connections first.',
            'If the battery is swollen, leaking, or taking too long to charge, the issue is usually battery replacement rather than a repair. Replacing the battery at the correct voltage and capacity restores reliability.',
            'Check the mains supply and output load carefully. Many UPS issues are caused by overload, bad wiring, or damaged charging circuits rather than the battery alone.',
            'Regular inspection helps extend battery life. Clean terminals, correct ventilation, and a stable power environment can reduce failure risk significantly.'
        ]
    },
    {
        slug: 'home-electrical-safety-checklist',
        title: 'Home Electrical Safety Checklist',
        category: 'Electrical',
        date: '2026-09-16',
        summary: 'A checklist for safer wiring, better protection, and fewer faults in residential properties.',
        sections: [
            'A basic electrical safety check should include inspecting switches, sockets, and wire insulation. Old or damaged material can create short circuits and heating issues.',
            'Use proper MCBs, earthing, and surge protection to reduce risks from overloads or voltage fluctuations. These are critical for appliances and equipment safety.',
            'When you upgrade lighting or add new appliances, plan the load carefully. Overloading a circuit often leads to frequent tripping and early equipment failure.',
            'Professional testing and inspection give the biggest safety benefit, especially when you add solar power, inverter backup, or heavy-use equipment.'
        ]
    }
];

module.exports = { blogPosts };
