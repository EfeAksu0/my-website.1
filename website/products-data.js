// Products Database - Fall/Winter Collection
// Product images created as SVG based on product descriptions

// Function to create detailed SVG images matching product descriptions
function createProductSVG(productName, color, pattern, details) {
    const textColor = color === '#000000' ? '#000000' : (color === '#FFFFFF' || color === '#FFF5EE' ? '#2c2c2c' : '#2c2c2c');
    const accentOpacity = color === '#000000' ? '0.5' : '0.15';
    const id = productName.replace(/\s+/g, '-').replace(/\//g, '-');
    
    let patternDef = '';
    let patternUse = '';
    
    // Add pattern for gingham/striped products
    if (pattern === 'gingham') {
        patternDef = `
        <pattern id="gingham-${id}" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#FFFFFF"/>
            <rect width="10" height="10" fill="#DC143C"/>
            <rect x="10" y="10" width="10" height="10" fill="#DC143C"/>
        </pattern>`;
        patternUse = `fill="url(#gingham-${id})"`;
    } else if (pattern === 'striped') {
        patternDef = `
        <pattern id="striped-${id}" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#FFB6C1"/>
            <line x1="0" y1="0" x2="8" y2="0" stroke="#FFFFFF" stroke-width="1"/>
        </pattern>`;
        patternUse = `fill="url(#striped-${id})"`;
    } else {
        patternUse = `fill="${color}" opacity="${accentOpacity}"`;
    }
    
    // Create product silhouette based on type
    let silhouette = '';
    if (details.type === 'robe') {
        silhouette = `
        <path d="M 120 150 L 280 150 L 280 400 L 200 450 L 120 400 Z" ${patternUse} rx="5"/>
        <path d="M 200 150 L 200 450" stroke="${color}" stroke-width="2" opacity="0.3"/>
        <circle cx="200" cy="180" r="15" fill="${color}" opacity="0.4"/>
        `;
    } else if (details.type === 'dress') {
        silhouette = `
        <ellipse cx="200" cy="200" rx="80" ry="120" ${patternUse}/>
        <path d="M 120 200 Q 200 160 280 200" stroke="${color}" stroke-width="2" fill="none" opacity="0.4"/>
        `;
    } else {
        // Set/pant silhouette
        silhouette = `
        <rect x="120" y="150" width="160" height="280" ${patternUse} rx="10"/>
        <rect x="100" y="160" width="40" height="100" ${patternUse} rx="5"/>
        <rect x="260" y="160" width="40" height="100" ${patternUse} rx="5"/>
        `;
    }
    
    // Add special details
    let specialDetails = '';
    if (details.text) {
        specialDetails += `<text x="200" y="280" font-family="Arial, sans-serif" font-size="12" fill="${textColor}" text-anchor="middle" font-style="italic" opacity="0.7">${details.text}</text>`;
    }
    if (details.feathers) {
        specialDetails += `
        <path d="M 150 380 Q 170 400 150 420 Q 170 400 190 380" stroke="${details.feathers}" stroke-width="2" fill="none" opacity="0.6"/>
        <path d="M 210 380 Q 230 400 210 420 Q 230 400 250 380" stroke="${details.feathers}" stroke-width="2" fill="none" opacity="0.6"/>
        `;
    }
    if (details.lace) {
        specialDetails += `
        <path d="M 120 200 Q 130 210 140 200 Q 150 210 160 200" stroke="${color}" stroke-width="1" fill="none" opacity="0.5"/>
        <path d="M 240 200 Q 250 210 260 200 Q 270 210 280 200" stroke="${color}" stroke-width="1" fill="none" opacity="0.5"/>
        `;
    }
    if (details.piping) {
        specialDetails += `
        <rect x="120" y="150" width="160" height="4" fill="#000000" opacity="0.6"/>
        <rect x="120" y="426" width="160" height="4" fill="#000000" opacity="0.6"/>
        `;
    }
    
    const svg = `<svg width="400" height="500" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="bg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f8e8e8;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#e8d5d5;stop-opacity:1" />
        </linearGradient>
        ${patternDef}
    </defs>
    <rect width="400" height="500" fill="url(#bg-${id})"/>
    ${silhouette}
    ${specialDetails}
    <text x="200" y="100" font-family="'Playfair Display', serif" font-size="22" font-weight="600" fill="${textColor}" text-anchor="middle">${productName}</text>
    <text x="200" y="480" font-family="Arial, sans-serif" font-size="11" fill="#999" text-anchor="middle">Mae Loyal</text>
</svg>`;
    
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

const productsData = [
    {
        id: 1,
        name: "Molly Body",
        price: "1,650.00 TL",
        image: createProductSVG("Molly Body", "#8B4513", null, { type: 'set', text: "Get more sleep" }),
        category: "Fall/Winter",
        description: "Dark brown form-fitting long-sleeved top with 'Get more sleep' embroidery and matching wide-leg pants"
    },
    {
        id: 2,
        name: "Charlotte Pant",
        price: "2,000.00 TL",
        image: createProductSVG("Charlotte Pant", "#8B4513", null, { type: 'set', text: "Get more sleep" }),
        category: "Fall/Winter",
        description: "Dark brown long-sleeved top with 'Get more sleep' embroidery paired with matching wide-leg pants with folded waistband"
    },
    {
        id: 3,
        name: "Daphne Set",
        price: "3,750.00 TL",
        image: createProductSVG("Daphne Set", "#DC143C", "gingham", { type: 'set' }),
        category: "Fall/Winter",
        description: "Red and white gingham pajama set with Peter Pan collar, lace trim, ruffled cuffs, and matching pants with ruffled hem"
    },
    {
        id: 4,
        name: "Mom Robe",
        price: "3,100.00 TL",
        image: createProductSVG("Mom Robe", "#FFB6C1", null, { type: 'robe' }),
        category: "Fall/Winter",
        description: "Long flowing light pink robe with wide sleeves, V-neckline, delicate lace details on cuffs, and elegant waist tie"
    },
    {
        id: 5,
        name: "Bridget Set White",
        price: "3,950.00 TL",
        image: createProductSVG("Bridget Set White", "#FFFFFF", null, { type: 'set', piping: true }),
        category: "Fall/Winter",
        description: "Light pink two-piece pajama set with button-down collar shirt featuring black piping and matching wide-leg pants"
    },
    {
        id: 6,
        name: "Violet Set White",
        price: "3,950.00 TL",
        image: createProductSVG("Violet Set White", "#FFFFFF", null, { type: 'set' }),
        category: "Fall/Winter",
        description: "White loungewear set with deep V-neck top featuring wide structured lapels and matching wide-leg pants"
    },
    {
        id: 7,
        name: "Isabella Body",
        price: "2,200.00 TL",
        image: createProductSVG("Isabella Body", "#000000", null, { type: 'set', text: "Get more sleep" }),
        category: "Fall/Winter",
        description: "Sheer black long-sleeved top with wide boat neck, ruched bust detail, and form-fitting black leggings with 'Get more sleep' text"
    },
    {
        id: 8,
        name: "Sophia Set",
        price: "3,450.00 TL",
        image: createProductSVG("Sophia Set", "#FFB6C1", "striped", { type: 'set' }),
        category: "Fall/Winter",
        description: "Light pink and white striped pajama set with hooded button-up top and matching shorts with lace-trimmed hem"
    },
    {
        id: 9,
        name: "Millie Set",
        price: "3,650.00 TL",
        image: createProductSVG("Millie Set", "#FFB6C1", "striped", { type: 'set' }),
        category: "Fall/Winter",
        description: "Light pink and white striped pajama set with hooded button-up top and matching wide-leg pants"
    },
    {
        id: 10,
        name: "Cecilia Dress White",
        price: "3,350.00 TL",
        image: createProductSVG("Cecilia Dress White", "#FFFFFF", null, { type: 'dress', feathers: "#FFFFFF" }),
        category: "Fall/Winter",
        description: "White babydoll-style mini dress with spaghetti straps, flowing silhouette, and fluffy white feather trim hemline"
    },
    {
        id: 11,
        name: "Amore Robe",
        price: "2,780.00 TL",
        image: createProductSVG("Amore Robe", "#FFFFFF", null, { type: 'robe', feathers: "#FFB6C1" }),
        category: "Fall/Winter",
        description: "Long sheer white robe with wide sleeves, deep V-neck, and delicate pink feather trim on cuffs"
    },
    {
        id: 12,
        name: "Diana Dress",
        price: "3,100.00 TL",
        image: createProductSVG("Diana Dress", "#FFF5EE", null, { type: 'dress', lace: true }),
        category: "Fall/Winter",
        description: "Cream slip dress with spaghetti straps, V-neckline adorned with intricate lace detailing, and straight mid-thigh cut"
    },
    {
        id: 13,
        name: "Diana Robe",
        price: "2,850.00 TL",
        image: createProductSVG("Diana Robe", "#FFFFFF", null, { type: 'robe', lace: true }),
        category: "Fall/Winter",
        description: "White silky short robe with wide flowing sleeves, intricate three-dimensional lace cuffs, and elegant waist tie"
    },
    {
        id: 14,
        name: "Vivienne Set",
        price: "1,650.00 TL",
        image: createProductSVG("Vivienne Set", "#FFB6C1", null, { type: 'set' }),
        category: "Fall/Winter",
        description: "Sheer light pink two-piece set with V-neck camisole featuring ruffled hemline and matching sheer shorts"
    },
    {
        id: 15,
        name: "Sophia Robe White",
        price: "1,650.00 TL",
        image: createProductSVG("Sophia Robe White", "#FFFFFF", null, { type: 'robe' }),
        category: "Fall/Winter",
        description: "Sheer white short robe with wide flowing sleeves and elegant sash tie, perfect for layering"
    },
    // Bridal Collection
    {
        id: 16,
        name: "Penolope Top",
        price: "1,489.00 TL",
        image: createProductSVG("Penolope Top", "#FFFFFF", null, { type: 'set' }),
        category: "Bridal",
        description: "White two-piece set with V-neck camisole featuring delicate ruffled straps and matching shorts with ruffled hem",
        soldOut: true
    },
    {
        id: 17,
        name: "Kate Dress White",
        price: "1,779.90 TL",
        image: createProductSVG("Kate Dress White", "#FFFFFF", null, { type: 'dress' }),
        category: "Bridal",
        description: "Simple short white slip dress with thin spaghetti straps and V-neckline, made of silky satin-like fabric"
    },
    {
        id: 18,
        name: "White Robe",
        price: "1,800.00 TL",
        image: createProductSVG("White Robe", "#FFFFFF", null, { type: 'robe' }),
        category: "Bridal",
        description: "Short white silky robe tied at the waist with matching fabric belt, perfect for bridal preparation"
    },
    {
        id: 19,
        name: "Elliot Set White",
        price: "1,980.00 TL",
        image: createProductSVG("Elliot Set White", "#FFFFFF", null, { type: 'set' }),
        category: "Bridal",
        description: "Two-piece white loungewear set consisting of a camisole top with thin straps and matching short shorts"
    },
    {
        id: 20,
        name: "Blush Dress Pink",
        price: "1,989.90 TL",
        image: createProductSVG("Blush Dress Pink", "#FFB6C1", null, { type: 'dress' }),
        category: "Bridal",
        description: "Short light pink slip dress with thin spaghetti straps and V-neckline, made of satin-like fabric"
    },
    {
        id: 21,
        name: "Margot Robe White",
        price: "1,989.90 TL",
        image: createProductSVG("Margot Robe White", "#FFFFFF", null, { type: 'robe' }),
        category: "Bridal",
        description: "Long white satin-like robe reaching ankles, tied at the waist with matching fabric belt, featuring wide three-quarter length sleeves"
    },
    {
        id: 22,
        name: "Allison Dress White",
        price: "2,109.90 TL",
        image: createProductSVG("Allison Dress White", "#FFFFFF", null, { type: 'dress' }),
        category: "Bridal",
        description: "Long white satin-like slip dress extending to ankles with thin spaghetti straps and high side slit"
    },
    {
        id: 23,
        name: "Valentina Bride Robe",
        price: "2,150.00 TL",
        image: createProductSVG("Valentina Bride Robe", "#FFFFFF", null, { type: 'robe' }),
        category: "Bridal",
        description: "Short white silky robe with wide sleeves, tied at the waist with matching white sash, perfect for bridal moments"
    },
    {
        id: 24,
        name: "Bride Robe",
        price: "2,250.00 TL",
        image: createProductSVG("Bride Robe", "#FFFFFF", null, { type: 'robe', text: "The Bride" }),
        category: "Bridal",
        description: "Long-sleeved white satin robe with pink sash, featuring delicate pink cursive embroidery 'The Bride' on the back"
    },
    {
        id: 25,
        name: "Charlotte Robe White",
        price: "2,789.90 TL",
        image: createProductSVG("Charlotte Robe White", "#FFFFFF", null, { type: 'robe', piping: true }),
        category: "Bridal",
        description: "Long flowing white robe with wide sleeves, V-neckline, and subtle pink piping details along lapels and cuffs"
    },
    {
        id: 26,
        name: "Noa Robe Pink",
        price: "2,789.90 TL",
        image: createProductSVG("Noa Robe Pink", "#FFB6C1", null, { type: 'robe', piping: true }),
        category: "Bridal",
        description: "Long flowing dusty pink robe with wide sleeves, V-neckline, and white piping details along lapels, cuffs, and hem"
    },
    {
        id: 27,
        name: "Lace Robe White",
        price: "2,890.00 TL",
        image: createProductSVG("Lace Robe White", "#FFFFFF", null, { type: 'robe', lace: true }),
        category: "Bridal",
        description: "Flowing white silky robe with wide sleeves and delicate lace trim on cuffs and hem"
    },
    {
        id: 28,
        name: "Penolepe White Set",
        price: "3,180.00 TL",
        image: createProductSVG("Penolepe White Set", "#FFFFFF", null, { type: 'set' }),
        category: "Bridal",
        description: "White two-piece loungewear set with ruffled straps camisole and loose tiered design, matching white shorts",
        soldOut: true
    }
];

// Search function
function searchProducts(query) {
    if (!query || query.trim() === '') {
        return productsData;
    }
    
    const searchTerm = query.toLowerCase().trim();
    return productsData.filter(product => {
        return (
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.price.includes(searchTerm)
        );
    });
}
