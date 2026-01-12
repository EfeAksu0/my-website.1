// Hero images for the front page - created as SVG data URIs

// Function to create hero SVG image
function createHeroImage(title, svgContent) {
    const svg = `<svg width="600" height="800" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="bg-gradient-${title.replace(/\s+/g, '-')}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#f8f8f8;stop-opacity:1" />
        </linearGradient>
    </defs>
    <rect width="600" height="800" fill="url(#bg-gradient-${title.replace(/\s+/g, '-')})"/>
    ${svgContent}
</svg>`;
    
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// 1. Black Feather Trim Slip Dress (Bridal Collection)
const heroBlackFeatherDress = createHeroImage('black-feather-dress', `
    <!-- Model silhouette -->
    <ellipse cx="300" cy="200" rx="120" ry="180" fill="#f5e6d3" opacity="0.85"/>
    
    <!-- Dress body - black satin -->
    <path d="M 180 200 Q 300 150 420 200 L 420 700 Q 300 750 180 700 Z" fill="#000000" opacity="0.98"/>
    
    <!-- Spaghetti straps -->
    <line x1="250" y1="200" x2="240" y2="120" stroke="#000000" stroke-width="4"/>
    <line x1="350" y1="200" x2="360" y2="120" stroke="#000000" stroke-width="4"/>
    
    <!-- Sheer black layer below main fabric -->
    <path d="M 180 700 Q 300 750 420 700 L 420 750 Q 300 800 180 750 Z" fill="#1a1a1a" opacity="0.4"/>
    
    <!-- Feather trim at hem - detailed -->
    <g opacity="0.95">
        <path d="M 150 700 Q 170 720 190 700 Q 210 680 230 700" stroke="#000000" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M 230 700 Q 250 720 270 700 Q 290 680 310 700" stroke="#000000" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M 310 700 Q 330 720 350 700 Q 370 680 390 700" stroke="#000000" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M 390 700 Q 410 720 450 700" stroke="#000000" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    
    <!-- Additional feather texture -->
    <circle cx="200" cy="710" r="10" fill="#000000" opacity="0.8"/>
    <circle cx="280" cy="710" r="10" fill="#000000" opacity="0.8"/>
    <circle cx="360" cy="710" r="10" fill="#000000" opacity="0.8"/>
    <ellipse cx="220" cy="705" rx="12" ry="8" fill="#000000" opacity="0.7"/>
    <ellipse cx="340" cy="705" rx="12" ry="8" fill="#000000" opacity="0.7"/>
    
    <!-- Pearl earrings -->
    <circle cx="240" cy="120" r="5" fill="#ffffff" opacity="0.95"/>
    <circle cx="360" cy="120" r="5" fill="#ffffff" opacity="0.95"/>
    <circle cx="240" cy="120" r="3" fill="#f0f0f0" opacity="0.8"/>
    <circle cx="360" cy="120" r="3" fill="#f0f0f0" opacity="0.8"/>
    
    <!-- Seated pose - legs -->
    <ellipse cx="280" cy="650" rx="40" ry="30" fill="#f5e6d3" opacity="0.9"/>
    <ellipse cx="320" cy="650" rx="40" ry="30" fill="#f5e6d3" opacity="0.9"/>
    
    <!-- Text -->
    <text x="300" y="50" font-family="'Playfair Display', serif" font-size="32" font-weight="600" fill="#2c2c2c" text-anchor="middle">Bridal Collection</text>
    <text x="300" y="780" font-family="Arial, sans-serif" font-size="14" fill="#999" text-anchor="middle">Mae Loyal</text>
`);

// 2. Leopard Print Slip Dress (Fall/Winter Collection)
const heroLeopardDress = createHeroImage('leopard-dress', `
    <defs>
        <pattern id="leopardPattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill="#8B4513"/>
            <circle cx="12" cy="12" r="8" fill="#1a1a1a" opacity="0.7"/>
            <circle cx="38" cy="25" r="7" fill="#1a1a1a" opacity="0.7"/>
            <circle cx="25" cy="38" r="6" fill="#1a1a1a" opacity="0.7"/>
            <ellipse cx="18" cy="30" rx="10" ry="5" fill="#1a1a1a" opacity="0.5"/>
            <ellipse cx="32" cy="18" rx="8" ry="4" fill="#1a1a1a" opacity="0.5"/>
            <circle cx="30" cy="35" r="5" fill="#654321" opacity="0.6"/>
            <circle cx="15" cy="20" r="4" fill="#654321" opacity="0.6"/>
        </pattern>
    </defs>
    
    <!-- Model silhouette (turned pose) -->
    <ellipse cx="300" cy="200" rx="100" ry="160" fill="#f5e6d3" opacity="0.8"/>
    
    <!-- Dress body with leopard print -->
    <path d="M 200 200 Q 300 160 400 200 L 400 700 Q 300 750 200 700 Z" fill="url(#leopardPattern)" opacity="0.95"/>
    
    <!-- Crisscross straps on back -->
    <line x1="280" y1="200" x2="260" y2="140" stroke="#1a1a1a" stroke-width="4"/>
    <line x1="320" y1="200" x2="340" y2="140" stroke="#1a1a1a" stroke-width="4"/>
    <line x1="260" y1="140" x2="340" y2="140" stroke="#1a1a1a" stroke-width="3" opacity="0.6"/>
    
    <!-- Low back detail -->
    <path d="M 260 140 Q 300 160 340 140" stroke="#1a1a1a" stroke-width="2" fill="none" opacity="0.4"/>
    
    <!-- Hand holding hem - dynamic pose -->
    <ellipse cx="380" cy="680" rx="18" ry="25" fill="#f5e6d3" opacity="0.9"/>
    <path d="M 380 680 Q 400 700 420 680" stroke="#1a1a1a" stroke-width="3" fill="none" opacity="0.3"/>
    <path d="M 400 700 Q 420 720 440 700" stroke="#1a1a1a" stroke-width="2" fill="none" opacity="0.2"/>
    
    <!-- Flowing fabric movement -->
    <path d="M 400 600 Q 420 620 400 640" stroke="#1a1a1a" stroke-width="2" fill="none" opacity="0.2"/>
    
    <!-- Text -->
    <text x="300" y="50" font-family="'Playfair Display', serif" font-size="32" font-weight="600" fill="#2c2c2c" text-anchor="middle">Fall/Winter Collection</text>
    <text x="300" y="780" font-family="Arial, sans-serif" font-size="14" fill="#999" text-anchor="middle">Mae Loyal</text>
`);

// 3. Black Satin Pajama Set (Luxury Loungewear)
const heroBlackPajamaSet = createHeroImage('black-pajama-set', `
    <!-- Model silhouette -->
    <ellipse cx="300" cy="200" rx="100" ry="140" fill="#f5e6d3" opacity="0.7"/>
    
    <!-- Pajama top -->
    <rect x="200" y="150" width="200" height="180" fill="#000000" opacity="0.98" rx="8"/>
    
    <!-- Collar with white piping -->
    <path d="M 200 150 L 300 180 L 400 150" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M 210 160 L 300 185 L 390 160" stroke="#ffffff" stroke-width="3" fill="none"/>
    
    <!-- Buttons (unbuttoned showing midriff) -->
    <line x1="300" y1="180" x2="300" y2="320" stroke="#ffffff" stroke-width="4"/>
    <circle cx="300" cy="200" r="4" fill="#ffffff"/>
    <circle cx="300" cy="230" r="4" fill="#ffffff"/>
    <circle cx="300" cy="260" r="4" fill="#ffffff"/>
    <circle cx="300" cy="290" r="4" fill="#ffffff"/>
    <circle cx="300" cy="310" r="4" fill="#ffffff"/>
    
    <!-- Midriff peek -->
    <rect x="290" y="320" width="20" height="15" fill="#f5e6d3" opacity="0.9"/>
    
    <!-- Short sleeves with white piping -->
    <rect x="180" y="160" width="40" height="90" fill="#000000" opacity="0.98" rx="5"/>
    <rect x="380" y="160" width="40" height="90" fill="#000000" opacity="0.98" rx="5"/>
    <line x1="180" y1="160" x2="220" y2="160" stroke="#ffffff" stroke-width="4"/>
    <line x1="180" y1="250" x2="220" y2="250" stroke="#ffffff" stroke-width="4"/>
    <line x1="380" y1="160" x2="420" y2="160" stroke="#ffffff" stroke-width="4"/>
    <line x1="380" y1="250" x2="420" y2="250" stroke="#ffffff" stroke-width="4"/>
    
    <!-- Pajama pants -->
    <path d="M 220 330 Q 300 340 380 330 L 380 700 Q 300 720 220 700 Z" fill="#000000" opacity="0.98"/>
    
    <!-- Wide leg pants with flow -->
    <path d="M 200 400 Q 250 420 300 400 Q 350 420 400 400 L 400 700 Q 300 750 200 700 Z" fill="#000000" opacity="0.95"/>
    
    <!-- White piping on pants - side seams -->
    <line x1="200" y1="400" x2="200" y2="700" stroke="#ffffff" stroke-width="3"/>
    <line x1="400" y1="400" x2="400" y2="700" stroke="#ffffff" stroke-width="3"/>
    <line x1="200" y1="400" x2="400" y2="400" stroke="#ffffff" stroke-width="2"/>
    <line x1="220" y1="700" x2="380" y2="700" stroke="#ffffff" stroke-width="3"/>
    
    <!-- Feather trim at pant legs -->
    <g opacity="0.95">
        <path d="M 180 700 Q 200 720 220 700 Q 240 680 260 700" stroke="#000000" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M 340 700 Q 360 720 380 700 Q 400 680 420 700" stroke="#000000" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    
    <!-- Additional feather details -->
    <circle cx="210" cy="710" r="8" fill="#000000" opacity="0.8"/>
    <circle cx="390" cy="710" r="8" fill="#000000" opacity="0.8"/>
    <ellipse cx="230" cy="705" rx="10" ry="6" fill="#000000" opacity="0.7"/>
    <ellipse cx="370" cy="705" rx="10" ry="6" fill="#000000" opacity="0.7"/>
    
    <!-- Pockets (hands in pockets pose) -->
    <rect x="240" y="350" width="35" height="45" fill="#1a1a1a" opacity="0.7" rx="4"/>
    <rect x="325" y="350" width="35" height="45" fill="#1a1a1a" opacity="0.7" rx="4"/>
    <line x1="240" y1="350" x2="275" y2="350" stroke="#ffffff" stroke-width="2"/>
    <line x1="325" y1="350" x2="360" y2="350" stroke="#ffffff" stroke-width="2"/>
    
    <!-- Text -->
    <text x="300" y="50" font-family="'Playfair Display', serif" font-size="32" font-weight="600" fill="#2c2c2c" text-anchor="middle">Luxury Loungewear</text>
    <text x="300" y="780" font-family="Arial, sans-serif" font-size="14" fill="#999" text-anchor="middle">Mae Loyal</text>
`);

// Export for use in HTML
if (typeof window !== 'undefined') {
    window.heroImages = {
        blackFeatherDress: heroBlackFeatherDress,
        leopardDress: heroLeopardDress,
        blackPajamaSet: heroBlackPajamaSet
    };
}




