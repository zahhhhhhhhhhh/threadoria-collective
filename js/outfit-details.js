/* =================================
   OUTFIT DETAILS
================================= */

// Information for each outfit
const outfitData = {
    // OCCASIONS
    // work outfit 
    "business-meeting": {

        title: "Business Meeting",

        category: "WORK",

        image: "../images/occasion/work/business meeting.webp",

        description: "An elegant and professional outfit for important business meetings. Choose a polished look that combines confidence, comfort and sophistication.",

        clothing: [
            "A tailored blazer",
            "A smart blouse or shirt",
            "Tailored trousers or a pencil skirt",
            "Classic formal shoes"
        ],

        accessories: [
            "A structured handbag",
            "A simple watch",
            "Minimal jewellery"
        ],

        tips: [
            "Choose neutral and coordinated colours.",
            "Keep accessories simple and elegant.",
            "Make sure your outfit is comfortable and well-fitted."
        ]
    },

    "elegant-office-look": {
        title: "Elegant Office Look",
        category: "WORK",
        image: "../images/occasion/work/elegant office look.webp",
        description: "A refined office outfit that combines elegance and professionalism for a polished working-day appearance.",
        clothing: [
            "Elegant blouse or shirt",
            "Tailored trousers or skirt",
            "Fitted blazer",
            "Classic office shoes"
        ],
        accessories: [
            "Structured handbag",
            "Simple watch",
            "Delicate jewellery"
        ],
        tips: [
            "Choose coordinated and neutral colours.",
            "Keep your outfit neat and well-fitted.",
            "Avoid excessive accessories."
        ]
    },

    "smart-casual-office-look": {
        title: "Smart Casual Office Look",
        category: "WORK",
        image: "../images/occasion/work/smart casual office look.webp",
        description: "A comfortable combination of casual and professional clothing, suitable for a relaxed office environment.",
        clothing: [
            "Smart blouse or shirt",
            "Straight-leg trousers",
            "Lightweight blazer or cardigan",
            "Loafers or smart flats"
        ],
        accessories: [
            "Simple handbag",
            "Minimal watch",
            "Small earrings"
        ],
        tips: [
            "Balance casual pieces with formal clothing.",
            "Choose clean and coordinated colours.",
            "Keep your appearance neat."
        ]
    },

    "office-chic": {
        title: "Office Chic",
        category: "WORK",
        image: "../images/occasion/work/office chic.jpeg",
        description: "A stylish professional look that combines modern office fashion with timeless elegance.",
        clothing: [
            "Smart button-down shirt",
            "Tailored trousers",
            "Blazer or smart jacket",
            "Leather formal shoes"
        ],
        accessories: [
            "Classic wristwatch",
            "Leather belt",
            "Professional work bag"
        ],
        tips: [
            "Pay attention to fit and proportions.",
            "Choose classic colours.",
            "Keep accessories understated."
        ]
    },

    // CASUAL OUTFITS

    "everyday-outing": {
        title: "Everyday Outing",
        category: "CASUAL",
        image: "../images/occasion/casual/everyday outing.jpg",
        description: "A relaxed everyday outfit designed for comfort and effortless style during casual outings.",
        clothing: [
            "Comfortable top or T-shirt",
            "Jeans or casual trousers",
            "Comfortable sneakers"
        ],
        accessories: [
            "Everyday handbag",
            "Sunglasses",
            "Simple jewellery"
        ],
        tips: [
            "Choose comfortable clothing.",
            "Combine simple pieces.",
            "Add a small accessory to complete the look."
        ]
    },

    "family-gathering": {
        title: "Family Gathering",
        category: "CASUAL",
        image: "../images/occasion/casual/family gathering.webp",
        description: "A comfortable yet presentable outfit for spending quality time with family.",
        clothing: [
            "Modest blouse or top",
            "Casual trousers or skirt",
            "Comfortable flats or sandals"
        ],
        accessories: [
            "Small handbag",
            "Delicate necklace",
            "Simple earrings"
        ],
        tips: [
            "Choose comfortable fabrics.",
            "Keep the look relaxed and neat.",
            "Avoid overly complicated combinations."
        ]
    },

    "weekend-brunch": {
        title: "Weekend Brunch",
        category: "CASUAL",
        image: "../images/occasion/casual/weekend brunch.webp",
        description: "A fresh and relaxed outfit suitable for enjoying a weekend brunch with friends or family.",
        clothing: [
            "Lightweight blouse or shirt",
            "Casual trousers or skirt",
            "Comfortable sandals or flats"
        ],
        accessories: [
            "Sunglasses",
            "Small handbag",
            "Simple jewellery"
        ],
        tips: [
            "Try soft or neutral colours.",
            "Choose lightweight fabrics.",
            "Keep the outfit effortless."
        ]
    },

    // FORMAL OUTFITS

    "gala-evening": {
        title: "Gala Evening",
        category: "FORMAL",
        image: "../images/occasion/formal/gala evening.jpeg",
        description: "An elegant evening outfit designed for formal celebrations and sophisticated events.",
        clothing: [
            "Elegant evening dress",
            "Heels or formal shoes",
            "Optional evening shawl"
        ],
        accessories: [
            "Clutch bag",
            "Statement earrings",
            "Elegant bracelet"
        ],
        tips: [
            "Choose an outfit suitable for the event.",
            "Coordinate your accessories.",
            "Keep the overall look elegant."
        ]
    },

    "graduation-ceremony": {
        title: "Graduation Ceremony",
        category: "FORMAL",
        image: "../images/occasion/formal/graduation ceremony.webp",
        description: "A smart and elegant outfit for celebrating an important academic achievement.",
        clothing: [
            "Formal dress or smart blouse",
            "Tailored trousers or skirt",
            "Comfortable formal shoes"
        ],
        accessories: [
            "Small handbag",
            "Simple necklace",
            "Minimal earrings"
        ],
        tips: [
            "Choose comfortable shoes.",
            "Consider the graduation gown when selecting colours.",
            "Keep accessories simple."
        ]
    },

    "wedding-guest": {
        title: "Wedding Guest",
        category: "FORMAL",
        image: "../images/occasion/formal/wedding guest.jpeg",
        description: "A polished and celebratory outfit suitable for attending a wedding as a guest.",
        clothing: [
            "Formal suit",
            "Dress shirt",
            "Tailored trousers",
            "Formal dress shoes"
        ],
        accessories: [
            "Classic wristwatch",
            "Tie or pocket square",
            "Leather belt"
        ],
        tips: [
            "Follow the wedding dress code.",
            "Avoid wearing white unless requested.",
            "Choose coordinated accessories."
        ]
    },

    // PARTY OUTFITS

    "celebration-event": {
        title: "Celebration Event",
        category: "PARTY",
        image: "../images/occasion/party/celebration event.jpeg",
        description: "A stylish outfit for celebrating special occasions with friends and family.",
        clothing: [
            "Smart shirt",
            "Tailored trousers",
            "Smart jacket",
            "Dress shoes"
        ],
        accessories: [
            "Wristwatch",
            "Leather belt",
            "Simple bracelet"
        ],
        tips: [
            "Choose an outfit suitable for the celebration.",
            "Coordinate your shirt and trousers.",
            "Keep your look polished."
        ]
    },

    "cocktail-party": {
        title: "Cocktail Party",
        category: "PARTY",
        image: "../images/occasion/party/cocktail party.webp",
        description: "A sophisticated party outfit that combines elegant clothing with stylish details.",
        clothing: [
            "Cocktail dress",
            "Heels or elegant shoes",
            "Optional lightweight jacket"
        ],
        accessories: [
            "Clutch bag",
            "Statement earrings",
            "Elegant bracelet"
        ],
        tips: [
            "Choose a dress appropriate for the occasion.",
            "Add one standout accessory.",
            "Keep the overall look balanced."
        ]
    },

    "night-out": {
        title: "Night Out",
        category: "PARTY",
        image: "../images/occasion/party/night out.webp",
        description: "A fashionable and comfortable outfit for enjoying an evening out.",
        clothing: [
            "Stylish top",
            "Smart trousers or skirt",
            "Comfortable evening shoes"
        ],
        accessories: [
            "Small shoulder bag",
            "Simple jewellery",
            "Statement earrings"
        ],
        tips: [
            "Choose clothing that allows comfortable movement.",
            "Coordinate your accessories.",
            "Balance statement pieces with simple clothing."
        ]
    },

    // TRAVEL OUTFITS

    "airport-look": {
        title: "Airport Look",
        category: "TRAVEL",
        image: "../images/occasion/travel/airport look.webp",
        description: "A practical and comfortable travel outfit for long journeys and airport visits.",
        clothing: [
            "Comfortable top",
            "Stretch trousers or relaxed pants",
            "Lightweight jacket",
            "Comfortable sneakers"
        ],
        accessories: [
            "Travel backpack",
            "Sunglasses",
            "Watch"
        ],
        tips: [
            "Choose comfortable layers.",
            "Wear shoes that are easy to walk in.",
            "Keep important travel items accessible."
        ]
    },

    "beach-getaway": {
        title: "Beach Getaway",
        category: "TRAVEL",
        image: "../images/occasion/travel/beach gateway.webp",
        description: "A light and relaxed outfit suitable for enjoying a sunny beach destination.",
        clothing: [
            "Lightweight summer dress or top",
            "Shorts or a flowing skirt",
            "Comfortable sandals"
        ],
        accessories: [
            "Sun hat",
            "Sunglasses",
            "Beach bag"
        ],
        tips: [
            "Choose breathable fabrics.",
            "Wear sun protection.",
            "Keep your outfit light and comfortable."
        ]
    },

    "city-exploring": {
        title: "City Exploring",
        category: "TRAVEL",
        image: "../images/occasion/travel/city exploring.jpeg",
        description: "A practical and stylish outfit for exploring city streets and discovering new places.",
        clothing: [
            "Casual T-shirt or shirt",
            "Comfortable trousers",
            "Walking sneakers",
            "Lightweight jacket"
        ],
        accessories: [
            "Backpack",
            "Sunglasses",
            "Wristwatch"
        ],
        tips: [
            "Wear comfortable walking shoes.",
            "Choose versatile clothing.",
            "Carry only essential accessories."
        ]
    },

    "road-trip": {
        title: "Road Trip",
        category: "TRAVEL",
        image: "../images/occasion/travel/road trip.jpeg",
        description: "A relaxed travel outfit designed for comfort during long road journeys.",
        clothing: [
            "Comfortable T-shirt",
            "Relaxed-fit trousers",
            "Casual sneakers",
            "Light jacket"
        ],
        accessories: [
            "Travel bag",
            "Sunglasses",
            "Watch"
        ],
        tips: [
            "Choose soft and comfortable fabrics.",
            "Avoid restrictive clothing.",
            "Keep a light jacket nearby."
        ]
    },

    // DATE OUTFITS

    "date-night": {
        title: "Date Night",
        category: "DATE",
        image: "../images/occasion/date/date night.jpg",
        description: "A refined and stylish outfit suitable for an evening dinner or a special date.",
        clothing: [
            "Elegant blouse or dress",
            "Tailored trousers or skirt",
            "Heels or elegant flats"
        ],
        accessories: [
            "Small handbag",
            "Delicate necklace",
            "Simple earrings"
        ],
        tips: [
            "Choose an outfit that feels comfortable.",
            "Coordinate your accessories.",
            "Keep the look balanced and elegant."
        ]
    },

    "beach-date": {
        title: "Beach Date",
        category: "DATE",
        image: "../images/occasion/date/beach date.jpeg",
        description: "A relaxed and fresh outfit for enjoying a casual date by the beach.",
        clothing: [
            "Lightweight shirt",
            "Casual shorts or trousers",
            "Comfortable sandals"
        ],
        accessories: [
            "Sunglasses",
            "Simple wristwatch",
            "Lightweight bag"
        ],
        tips: [
            "Choose breathable fabrics.",
            "Keep the outfit casual.",
            "Consider the weather and location."
        ]
    },

    "picnic-date": {
        title: "Picnic Date",
        category: "DATE",
        image: "../images/occasion/date/picnic date.jpeg",
        description: "A comfortable and relaxed outfit for spending a pleasant day outdoors.",
        clothing: [
            "Casual shirt or T-shirt",
            "Comfortable trousers or shorts",
            "Sneakers"
        ],
        accessories: [
            "Casual backpack",
            "Sunglasses",
            "Simple watch"
        ],
        tips: [
            "Choose comfortable clothing.",
            "Wear suitable shoes for outdoor activities.",
            "Consider bringing a light jacket."
        ]
    },

    // =================================
    // SEASON OUTFITS
    // =================================

    // AUTUMN OUTFITS

    "autumn-city-look": {
        title: "Autumn City Look",
        category: "AUTUMN",
        image: "../images/season/autumn/autumn city look.webp",
        description: "A stylish city outfit designed for the autumn season, combining comfortable layers with a polished everyday appearance.",
        clothing: [
            "Long-sleeved top or lightweight sweater",
            "Tailored trousers",
            "Lightweight coat or jacket",
            "Ankle boots"
        ],
        accessories: [
            "Structured handbag",
            "Simple scarf",
            "Minimal jewellery"
        ],
        tips: [
            "Choose warm and earthy colours.",
            "Combine different layers for a stylish appearance.",
            "Select comfortable shoes for walking around the city."
        ]
    },

    "countryside-escape": {
        title: "Countryside Escape",
        category: "AUTUMN",
        image: "../images/season/autumn/countryside escape.webp",
        description: "A relaxed countryside outfit inspired by autumn colours, offering a comfortable and natural look for outdoor escapes.",
        clothing: [
            "Knitted sweater",
            "Comfortable trousers or jeans",
            "Lightweight jacket",
            "Ankle boots or comfortable shoes"
        ],
        accessories: [
            "Crossbody bag",
            "Simple scarf",
            "Sunglasses"
        ],
        tips: [
            "Choose earthy shades such as brown, beige and olive.",
            "Wear comfortable clothing suitable for outdoor activities.",
            "Add a lightweight layer for cooler weather."
        ]
    },

    "autumn-layers": {
        title: "Autumn Layers",
        category: "AUTUMN",
        image: "../images/season/autumn/autumn layers.jpeg",
        description: "A layered autumn outfit that combines practical clothing with a refined and fashionable appearance.",
        clothing: [
            "Basic shirt or long-sleeved top",
            "Knitted sweater",
            "Tailored trousers",
            "Casual boots"
        ],
        accessories: [
            "Leather belt",
            "Classic wristwatch",
            "Lightweight scarf"
        ],
        tips: [
            "Layer clothing to stay comfortable throughout the day.",
            "Combine neutral colours for a coordinated look.",
            "Choose versatile pieces that can be worn together."
        ]
    },

    "autumn-weekend": {
        title: "Autumn Weekend",
        category: "AUTUMN",
        image: "../images/season/autumn/autumn weekend.jpeg",
        description: "A comfortable weekend outfit that captures the relaxed atmosphere of autumn while maintaining a stylish appearance.",
        clothing: [
            "Casual sweater or sweatshirt",
            "Relaxed-fit trousers",
            "Lightweight jacket",
            "Comfortable sneakers"
        ],
        accessories: [
            "Casual backpack",
            "Wristwatch",
            "Simple cap"
        ],
        tips: [
            "Prioritise comfort for weekend activities.",
            "Choose warm and coordinated colours.",
            "Add a light jacket when temperatures become cooler."
        ]
    },

    // SPRING OUTFITS

    "spring-brunch": {
        title: "Spring Brunch",
        category: "SPRING",
        image: "../images/season/spring/spring brunch.webp",
        description: "A fresh and elegant outfit suitable for enjoying a relaxed brunch during the spring season.",
        clothing: [
            "Lightweight blouse",
            "Flowing trousers or skirt",
            "Comfortable flats or sandals"
        ],
        accessories: [
            "Small handbag",
            "Delicate necklace",
            "Sunglasses"
        ],
        tips: [
            "Choose soft and fresh colours.",
            "Wear lightweight fabrics for comfort.",
            "Keep accessories simple and elegant."
        ]
    },

    "spring-outing": {
        title: "Spring Outing",
        category: "SPRING",
        image: "../images/season/spring/spring outing.webp",
        description: "A relaxed spring outfit designed for casual outings, combining comfortable clothing with fresh seasonal colours.",
        clothing: [
            "Casual blouse or top",
            "Comfortable trousers or skirt",
            "Light cardigan",
            "Flats or sneakers"
        ],
        accessories: [
            "Crossbody handbag",
            "Sunglasses",
            "Simple earrings"
        ],
        tips: [
            "Experiment with pastel and neutral colours.",
            "Choose breathable and lightweight fabrics.",
            "Bring a light cardigan for changing temperatures."
        ]
    },

    "spring-picnic": {
        title: "Spring Picnic",
        category: "SPRING",
        image: "../images/season/spring/spring picnic.webp",
        description: "A comfortable and cheerful outfit for enjoying outdoor picnics and spending time in nature during spring.",
        clothing: [
            "Lightweight top or blouse",
            "Casual trousers or flowing skirt",
            "Comfortable sneakers or flats"
        ],
        accessories: [
            "Woven tote bag",
            "Sun hat",
            "Sunglasses"
        ],
        tips: [
            "Choose breathable fabrics for outdoor comfort.",
            "Try floral patterns or soft seasonal colours.",
            "Wear comfortable shoes for walking on grass."
        ]
    },

    "garden-party": {
        title: "Garden Party",
        category: "SPRING",
        image: "../images/season/spring/garden party.jpeg",
        description: "A smart and refreshing outfit suitable for outdoor garden gatherings during the spring season.",
        clothing: [
            "Lightweight button-down shirt",
            "Chinos or tailored trousers",
            "Loafers or smart casual shoes"
        ],
        accessories: [
            "Classic wristwatch",
            "Leather belt",
            "Sunglasses"
        ],
        tips: [
            "Choose light colours such as beige, white and pastel blue.",
            "Wear breathable materials.",
            "Keep the outfit smart without making it too formal."
        ]
    },

    "spring-evening": {
        title: "Spring Evening",
        category: "SPRING",
        image: "../images/season/spring/spring evening.jpeg",
        description: "A refined evening outfit that combines smart casual clothing with a relaxed spring-inspired appearance.",
        clothing: [
            "Smart casual shirt",
            "Tailored trousers",
            "Lightweight jacket",
            "Loafers or dress shoes"
        ],
        accessories: [
            "Classic wristwatch",
            "Leather belt",
            "Minimal bracelet"
        ],
        tips: [
            "Choose coordinated neutral colours.",
            "Add a lightweight jacket for cooler evenings.",
            "Keep accessories understated."
        ]
    },

    "spring-city-look": {
        title: "Spring City Look",
        category: "SPRING",
        image: "../images/season/spring/spring city look.jpeg",
        description: "A modern city outfit designed for comfortable everyday wear during the fresh spring season.",
        clothing: [
            "Casual shirt or polo shirt",
            "Straight-leg trousers",
            "Lightweight jacket",
            "Clean sneakers"
        ],
        accessories: [
            "Crossbody bag",
            "Sunglasses",
            "Simple wristwatch"
        ],
        tips: [
            "Combine neutral shades with lighter seasonal colours.",
            "Choose comfortable shoes for city walks.",
            "Keep the outfit simple and coordinated."
        ]
    },

    // SUMMER OUTFITS

    "beach-days": {
        title: "Beach Days",
        category: "SUMMER",
        image: "../images/season/summer/beach days.webp",
        description: "A light and comfortable summer outfit perfect for relaxing by the beach and enjoying sunny days.",
        clothing: [
            "Lightweight summer dress or top",
            "Shorts or flowing skirt",
            "Comfortable sandals"
        ],
        accessories: [
            "Wide-brimmed sun hat",
            "Sunglasses",
            "Beach tote bag"
        ],
        tips: [
            "Choose breathable fabrics such as cotton and linen.",
            "Wear comfortable footwear.",
            "Remember sun protection when spending time outdoors."
        ]
    },

    "summer-holiday": {
        title: "Summer Holiday",
        category: "SUMMER",
        image: "../images/season/summer/summer holiday.webp",
        description: "A relaxed holiday outfit designed for warm-weather adventures and comfortable summer activities.",
        clothing: [
            "Lightweight summer top",
            "Flowing trousers or shorts",
            "Comfortable sandals"
        ],
        accessories: [
            "Straw handbag",
            "Sunglasses",
            "Sun hat"
        ],
        tips: [
            "Pack versatile clothing that can be combined easily.",
            "Choose light colours and breathable materials.",
            "Keep accessories practical for travelling."
        ]
    },

    "poolside-look": {
        title: "Poolside Look",
        category: "SUMMER",
        image: "../images/season/summer/poolside look.webp",
        description: "A relaxed and stylish summer outfit suitable for spending a sunny day beside the pool.",
        clothing: [
            "Lightweight summer cover-up",
            "Casual shorts or a flowing skirt",
            "Comfortable sandals"
        ],
        accessories: [
            "Large sunglasses",
            "Wide-brimmed hat",
            "Beach tote bag"
        ],
        tips: [
            "Choose lightweight and quick-drying materials where appropriate.",
            "Keep your outfit comfortable for warm weather.",
            "Bring sun protection for outdoor activities."
        ]
    },

    "outdoor-brunch": {
        title: "Outdoor Brunch",
        category: "SUMMER",
        image: "../images/season/summer/outdoor brunch.jpeg",
        description: "A smart casual summer outfit suitable for enjoying an outdoor brunch in warm weather.",
        clothing: [
            "Lightweight linen shirt",
            "Chino shorts or trousers",
            "Loafers or casual sneakers"
        ],
        accessories: [
            "Classic wristwatch",
            "Sunglasses",
            "Leather belt"
        ],
        tips: [
            "Choose breathable linen or cotton fabrics.",
            "Try light neutral colours.",
            "Keep the outfit comfortable and well-coordinated."
        ]
    },

    "summer-evening": {
        title: "Summer Evening",
        category: "SUMMER",
        image: "../images/season/summer/summer evening.jpeg",
        description: "A polished summer evening outfit that combines lightweight clothing with a refined and relaxed style.",
        clothing: [
            "Smart short-sleeved shirt",
            "Tailored trousers",
            "Loafers or dress shoes"
        ],
        accessories: [
            "Classic wristwatch",
            "Leather belt",
            "Minimal bracelet"
        ],
        tips: [
            "Choose lightweight fabrics for warm evenings.",
            "Use neutral or subtle colours.",
            "Keep the outfit elegant without adding unnecessary layers."
        ]
    },

    // WINTER OUTFITS

    "cozy-indoor-look": {
        title: "Cozy Indoor Look",
        category: "WINTER",
        image: "../images/season/winter/cozy indoor look.webp",
        description: "A cosy indoor outfit designed for relaxing comfortably during colder winter days.",
        clothing: [
            "Soft knitted sweater",
            "Comfortable lounge trousers",
            "Warm socks or indoor slippers"
        ],
        accessories: [
            "Soft scarf",
            "Comfortable hair accessories",
            "Simple jewellery"
        ],
        tips: [
            "Choose soft and comfortable fabrics.",
            "Use warm layers when needed.",
            "Keep the outfit relaxed and practical."
        ]
    },

    "winter-evening": {
        title: "Winter Evening",
        category: "WINTER",
        image: "../images/season/winter/winter evening.webp",
        description: "An elegant winter evening outfit that combines sophisticated clothing with comfortable seasonal layers.",
        clothing: [
            "Long-sleeved dress or elegant top",
            "Tailored trousers or skirt",
            "Warm coat or jacket",
            "Ankle boots"
        ],
        accessories: [
            "Elegant handbag",
            "Warm scarf",
            "Statement earrings"
        ],
        tips: [
            "Choose deeper seasonal colours.",
            "Add layers to stay comfortable in cooler weather.",
            "Coordinate your accessories with your outfit."
        ]
    },

    "winter-city-look": {
        title: "Winter City Look",
        category: "WINTER",
        image: "../images/season/winter/winter city look.jpeg",
        description: "A practical and fashionable winter city outfit that combines warm layers with a modern everyday appearance.",
        clothing: [
            "Long-sleeved shirt",
            "Knitted sweater",
            "Warm coat",
            "Tailored trousers",
            "Comfortable boots"
        ],
        accessories: [
            "Wool scarf",
            "Leather gloves",
            "Structured bag"
        ],
        tips: [
            "Layer clothing to stay warm.",
            "Choose colours that complement one another.",
            "Wear comfortable shoes suitable for city walking."
        ]
    },

    "winter-holiday": {
        title: "Winter Holiday",
        category: "WINTER",
        image: "../images/season/winter/winter holiday.jpeg",
        description: "A comfortable holiday outfit designed for enjoying winter destinations while staying warm and stylish.",
        clothing: [
            "Warm knitted sweater",
            "Comfortable trousers",
            "Insulated jacket or coat",
            "Warm boots"
        ],
        accessories: [
            "Knitted beanie",
            "Warm scarf",
            "Gloves"
        ],
        tips: [
            "Pack warm layers suitable for the destination.",
            "Choose comfortable footwear.",
            "Combine practical clothing with seasonal colours."
        ]
    },

    "winter-layers": {
        title: "Winter Layers",
        category: "WINTER",
        image: "../images/season/winter/winter layers.jpeg",
        description: "A layered winter outfit that combines warmth, comfort and timeless everyday style.",
        clothing: [
            "Long-sleeved base layer",
            "Knitted sweater",
            "Warm jacket or coat",
            "Straight-leg trousers",
            "Winter boots"
        ],
        accessories: [
            "Wool scarf",
            "Classic wristwatch",
            "Leather gloves"
        ],
        tips: [
            "Start with a comfortable base layer.",
            "Add warm layers depending on the temperature.",
            "Choose accessories that complement your outerwear."
        ]
    },

    // =========================================
    // WEATHER OUTFITS
    // =========================================

    // COLD WEATHER

    "cold-weather-workwear": {
        title: "Cold Weather Workwear",
        category: "COLD",
        image: "../images/weather/cold/cold weather workwear.webp",
        description: "A polished workwear outfit designed for colder days, combining professional clothing with comfortable layers.",
        clothing: [
            "Tailored trousers",
            "Long-sleeved blouse",
            "Structured coat",
            "Warm knit sweater"
        ],
        accessories: [
            "Structured handbag",
            "Leather belt",
            "Ankle boots"
        ],
        tips: [
            "Choose warm fabrics such as wool and knitwear.",
            "Use neutral colours for a professional appearance.",
            "Add layers that can be removed indoors."
        ]
    },

    "cozy-knitwear": {
        title: "Cozy Knitwear",
        category: "COLD",
        image: "../images/weather/cold/cosy knitwear.webp",
        description: "A relaxed and comfortable outfit featuring soft knitwear, ideal for casual days in colder weather.",
        clothing: [
            "Oversized knitted sweater",
            "Straight-leg jeans",
            "Warm socks"
        ],
        accessories: [
            "Knitted scarf",
            "Shoulder bag",
            "Ankle boots"
        ],
        tips: [
            "Choose soft and comfortable knit fabrics.",
            "Combine different textures to create interest.",
            "Keep the outfit simple with complementary colours."
        ]
    },

    "layered-outfit": {
        title: "Layered Outfit",
        category: "COLD",
        image: "../images/weather/cold/layered outfit.webp",
        description: "A stylish layered outfit that combines different clothing pieces to provide warmth while maintaining a balanced appearance.",
        clothing: [
            "Long-sleeved top",
            "Knitted sweater",
            "Long coat",
            "Straight-leg trousers"
        ],
        accessories: [
            "Scarf",
            "Leather handbag",
            "Boots"
        ],
        tips: [
            "Start with a comfortable base layer.",
            "Combine different textures for a balanced look.",
            "Avoid adding too many bulky layers."
        ]
    },

    "coat-and-boots-look": {
        title: "Coat and Boots Look",
        category: "COLD",
        image: "../images/weather/cold/coats and boots look.jpeg",
        description: "A classic men's cold-weather outfit featuring a structured coat and boots for a smart and practical appearance.",
        clothing: [
            "Wool coat",
            "Knitted sweater",
            "Straight-leg trousers",
            "Long-sleeved shirt"
        ],
        accessories: [
            "Leather boots",
            "Wool scarf",
            "Leather watch"
        ],
        tips: [
            "Choose a coat that fits comfortably over other layers.",
            "Coordinate the colour of your boots with your outfit.",
            "Use warm fabrics for additional comfort."
        ]
    },


    // HOT WEATHER

    "hot-weather-city-look": {
        title: "Hot Weather City Look",
        category: "HOT",
        image: "../images/weather/hot/hot weather city look.webp",
        description: "A stylish and breathable outfit suitable for exploring the city during hot weather.",
        clothing: [
            "Lightweight blouse",
            "Wide-leg trousers",
            "Breathable inner top"
        ],
        accessories: [
            "Sunglasses",
            "Crossbody bag",
            "Comfortable sandals"
        ],
        tips: [
            "Choose breathable fabrics such as cotton and linen.",
            "Keep clothing comfortable for walking.",
            "Use light accessories to complete the outfit."
        ]
    },

    "lightweight-everyday-look": {
        title: "Lightweight Everyday Look",
        category: "HOT",
        image: "../images/weather/hot/lightweight everyday look.webp",
        description: "A simple everyday outfit featuring lightweight clothing for comfortable wear in hot temperatures.",
        clothing: [
            "Cotton T-shirt",
            "Lightweight trousers",
            "Comfortable everyday top"
        ],
        accessories: [
            "Canvas tote bag",
            "Simple necklace",
            "Flat sandals"
        ],
        tips: [
            "Choose loose-fitting and breathable clothing.",
            "Keep the outfit simple and practical.",
            "Select comfortable footwear for everyday activities."
        ]
    },

    "tropical-day-look": {
        title: "Tropical Day Look",
        category: "HOT",
        image: "../images/weather/hot/tropical day look.webp",
        description: "A relaxed tropical-inspired outfit featuring lightweight pieces and fresh colours for warm days.",
        clothing: [
            "Tropical-print blouse",
            "Lightweight skirt",
            "Breathable summer top"
        ],
        accessories: [
            "Woven handbag",
            "Sunglasses",
            "Flat sandals"
        ],
        tips: [
            "Experiment with tropical prints and fresh colours.",
            "Choose lightweight fabrics for comfort.",
            "Keep accessories simple to complement the outfit."
        ]
    },


    // MILD WEATHER

    "everyday-transitional-look": {
        title: "Everyday Transitional Look",
        category: "MILD",
        image: "../images/weather/mild/everyday transitional look.webp",
        description: "A versatile everyday outfit designed for mild temperatures, combining comfortable pieces that can be worn throughout the day.",
        clothing: [
            "Long-sleeved top",
            "Straight-leg jeans",
            "Lightweight jacket"
        ],
        accessories: [
            "Crossbody bag",
            "Simple watch",
            "Sneakers"
        ],
        tips: [
            "Choose clothing that works comfortably throughout the day.",
            "Add a lightweight jacket for cooler moments.",
            "Use neutral colours for easy outfit combinations."
        ]
    },

    "light-cardigan-look": {
        title: "Light Cardigan Look",
        category: "MILD",
        image: "../images/weather/mild/light cardigan look.webp",
        description: "A comfortable outfit featuring a lightweight cardigan, suitable for mild weather and everyday activities.",
        clothing: [
            "Basic top",
            "Lightweight cardigan",
            "Straight-leg jeans"
        ],
        accessories: [
            "Small handbag",
            "Delicate necklace",
            "Flats"
        ],
        tips: [
            "Choose a lightweight cardigan that is easy to layer.",
            "Pair it with simple everyday clothing.",
            "Use subtle accessories for a neat appearance."
        ]
    },

    "denim-jacket-outfit": {
        title: "Denim Jacket Outfit",
        category: "MILD",
        image: "../images/weather/mild/denim jacket outfit.jpeg",
        description: "A casual men's outfit featuring a denim jacket, creating a relaxed appearance for comfortable mild weather.",
        clothing: [
            "Denim jacket",
            "Plain T-shirt",
            "Chinos",
            "Casual sneakers"
        ],
        accessories: [
            "Leather watch",
            "Simple belt",
            "Sunglasses"
        ],
        tips: [
            "Choose a denim jacket that fits comfortably.",
            "Pair it with simple neutral clothing.",
            "Keep the outfit relaxed and balanced."
        ]
    },

    "smart-casual-layers": {
        title: "Smart Casual Layers",
        category: "MILD",
        image: "../images/weather/mild/smart casual layers.webp",
        description: "A smart casual men's outfit combining lightweight layers and tailored pieces for a neat everyday appearance.",
        clothing: [
            "Long-sleeved shirt",
            "Lightweight jacket",
            "Chinos",
            "Loafers"
        ],
        accessories: [
            "Leather watch",
            "Leather belt",
            "Simple sunglasses"
        ],
        tips: [
            "Combine casual and smart clothing pieces.",
            "Choose lightweight layers for mild temperatures.",
            "Coordinate colours for a polished appearance."
        ]
    },

    // =================================
    // STYLE OUTFITS
    // =================================

    // MINIMALIST STYLE

    "minimalist-evening-look": {
        title: "Minimalist Evening Look",
        category: "MINIMALIST",
        image: "../images/styles/minimalist/minimalist evening look.webp",
        description: "A refined evening outfit that focuses on clean lines, simple silhouettes and carefully selected pieces. This look combines understated elegance with a timeless appearance.",
        clothing: [
            "Simple elegant blouse or fitted top",
            "Tailored black trousers or a minimalist skirt",
            "Classic heels or elegant flats",
            "Optional lightweight blazer"
        ],
        accessories: [
            "Small structured handbag",
            "Delicate necklace",
            "Simple earrings"
        ],
        tips: [
            "Choose neutral colours such as black, white, beige and grey.",
            "Avoid unnecessary patterns and excessive details.",
            "Focus on clean silhouettes and well-coordinated pieces."
        ]
    },

    "minimalist-office-look": {
        title: "Minimalist Office Look",
        category: "MINIMALIST",
        image: "../images/styles/minimalist/minimalist office look.jpg",
        description: "A polished office outfit built around simple and versatile clothing. It combines professional pieces with a clean design for a comfortable and sophisticated working-day appearance.",
        clothing: [
            "Plain button-down blouse",
            "Straight-leg tailored trousers",
            "Structured blazer",
            "Classic loafers or formal flats"
        ],
        accessories: [
            "Structured work handbag",
            "Minimal wristwatch",
            "Small stud earrings"
        ],
        tips: [
            "Combine neutral shades for a coordinated appearance.",
            "Choose simple clothing with clean cuts.",
            "Keep accessories practical and understated."
        ]
    },

    "minimalist-everyday-look": {
        title: "Minimalist Everyday Look",
        category: "MINIMALIST",
        image: "../images/styles/minimalist/minimalist everyday look.jpg",
        description: "A simple everyday outfit that combines basic wardrobe essentials with a clean and modern appearance. It is suitable for casual activities and daily outings.",
        clothing: [
            "Plain cotton T-shirt",
            "Straight-leg jeans or chinos",
            "Clean white sneakers",
            "Lightweight casual jacket"
        ],
        accessories: [
            "Simple wristwatch",
            "Minimal belt",
            "Classic sunglasses"
        ],
        tips: [
            "Choose basic colours such as white, black, navy and beige.",
            "Avoid combining too many different patterns.",
            "Invest in versatile pieces that work well together."
        ]
    },

    "minimalist-casual-look": {
        title: "Minimalist Casual Look",
        category: "MINIMALIST",
        image: "../images/styles/minimalist/minimalist casual look.jpg",
        description: "A relaxed casual outfit that uses simple clothing pieces to create a neat and effortless appearance. Its versatile combination makes it suitable for everyday occasions.",
        clothing: [
            "Plain polo shirt or casual T-shirt",
            "Neutral chinos",
            "Casual sneakers",
            "Lightweight overshirt"
        ],
        accessories: [
            "Classic wristwatch",
            "Simple leather belt",
            "Casual shoulder bag"
        ],
        tips: [
            "Stick to two or three complementary colours.",
            "Choose comfortable and well-fitted clothing.",
            "Keep the overall appearance simple and balanced."
        ]
    },

    // VINTAGE STYLE

    "vintage-elegant-look": {
        title: "Vintage Elegant Look",
        category: "VINTAGE",
        image: "../images/styles/vintage/vintage elegant look.webp",
        description: "An elegant outfit inspired by classic fashion from previous decades. It combines timeless clothing details with a graceful silhouette for a sophisticated vintage appearance.",
        clothing: [
            "Classic midi dress",
            "Fitted cardigan or tailored jacket",
            "Mary Jane shoes or elegant heels",
            "Optional waist belt"
        ],
        accessories: [
            "Vintage-inspired handbag",
            "Pearl necklace",
            "Small decorative earrings"
        ],
        tips: [
            "Look for classic silhouettes and delicate details.",
            "Choose colours such as cream, burgundy and navy.",
            "Combine vintage-inspired pieces without overcrowding the outfit."
        ]
    },

    "1970s-inspired-look": {
        title: "1970s Inspired Look",
        category: "VINTAGE",
        image: "../images/styles/vintage/1970s inspired look.webp",
        description: "A fashion-inspired outfit that takes inspiration from the relaxed and expressive style of the 1970s. It combines distinctive shapes, earthy colours and retro details.",
        clothing: [
            "Flared jeans or trousers",
            "Fitted blouse or patterned shirt",
            "Suede-style jacket or vest",
            "Platform shoes or ankle boots"
        ],
        accessories: [
            "Round sunglasses",
            "Wide belt",
            "Retro shoulder bag"
        ],
        tips: [
            "Experiment with earthy shades such as brown, rust and mustard.",
            "Combine flared silhouettes with fitted tops.",
            "Use retro accessories to complete the look."
        ]
    },

    "1950s-inspired-look": {
        title: "1950s Inspired Look",
        category: "VINTAGE",
        image: "../images/styles/vintage/1950s inspired look.webp",
        description: "A classic outfit inspired by the feminine silhouettes and polished appearance of 1950s fashion. It combines elegant shapes with traditional vintage details.",
        clothing: [
            "Fit-and-flare midi dress",
            "Fitted cardigan",
            "Ballet flats or low heels",
            "Optional waist belt"
        ],
        accessories: [
            "Small structured handbag",
            "Pearl earrings",
            "Simple hair accessory"
        ],
        tips: [
            "Choose dresses with defined waistlines and flowing skirts.",
            "Explore polka dots and delicate floral patterns.",
            "Keep accessories classic and coordinated."
        ]
    },

    // OLD MONEY STYLE

    "old-money-weekend-look": {
        title: "Old Money Weekend Look",
        category: "OLD MONEY",
        image: "../images/styles/old money/old money weekend look.webp",
        description: "A relaxed yet refined weekend outfit inspired by timeless and understated fashion. It combines classic wardrobe essentials with elegant details for an effortless appearance.",
        clothing: [
            "Fine-knit sweater or simple blouse",
            "Tailored trousers",
            "Classic loafers",
            "Lightweight cardigan or blazer"
        ],
        accessories: [
            "Structured leather handbag",
            "Classic wristwatch",
            "Simple gold-tone jewellery"
        ],
        tips: [
            "Choose timeless pieces instead of short-lived trends.",
            "Use neutral shades such as cream, beige and navy.",
            "Focus on quality-looking fabrics and simple combinations."
        ]
    },

    "old-money-summer-look": {
        title: "Old Money Summer Look",
        category: "OLD MONEY",
        image: "../images/styles/old money/old momey summer look.webp",
        description: "A sophisticated summer outfit featuring lightweight fabrics and classic silhouettes. It creates a fresh and elegant appearance while remaining comfortable in warm weather.",
        clothing: [
            "Linen blouse or button-down shirt",
            "Tailored linen trousers or midi skirt",
            "Leather sandals",
            "Optional lightweight cardigan"
        ],
        accessories: [
            "Straw or structured handbag",
            "Classic sunglasses",
            "Delicate gold-tone jewellery"
        ],
        tips: [
            "Choose breathable fabrics such as linen and cotton.",
            "Use soft neutral colours such as ivory, beige and white.",
            "Keep accessories simple and elegant."
        ]
    },

    "old-money-elegant-look": {
        title: "Old Money Elegant Look",
        category: "OLD MONEY",
        image: "../images/styles/old money/old money elegant look.jpg",
        description: "A polished outfit inspired by traditional classic menswear. It combines tailored clothing, refined accessories and neutral colours for a sophisticated appearance.",
        clothing: [
            "Crisp button-down shirt",
            "Tailored trousers",
            "Classic blazer",
            "Leather loafers"
        ],
        accessories: [
            "Classic wristwatch",
            "Leather belt",
            "Simple pocket square"
        ],
        tips: [
            "Choose classic colours such as navy, cream and beige.",
            "Prioritise clean tailoring and simple designs.",
            "Avoid excessive logos and unnecessary accessories."
        ]
    },

    "old-money-look": {
        title: "Old Money Look",
        category: "OLD MONEY",
        image: "../images/styles/old money/Old money looks.jpg",
        description: "A timeless casual outfit inspired by traditional and understated menswear. It combines classic wardrobe staples to create a neat and effortlessly sophisticated appearance.",
        clothing: [
            "Knitted polo shirt",
            "Tailored chinos",
            "Leather loafers",
            "Optional lightweight sweater"
        ],
        accessories: [
            "Leather wristwatch",
            "Classic sunglasses",
            "Simple leather belt"
        ],
        tips: [
            "Combine neutral colours for a timeless appearance.",
            "Choose classic clothing rather than heavily branded pieces.",
            "Keep the outfit neat and well-coordinated."
        ]
    },

    // BOHEMIAN STYLE

    "boho-everyday-look": {
        title: "Boho Everyday Look",
        category: "BOHEMIAN",
        image: "../images/styles/bohemian/boho everyday.webp",
        description: "A relaxed everyday outfit inspired by bohemian fashion. It combines flowing silhouettes, natural textures and earthy colours for a comfortable and expressive appearance.",
        clothing: [
            "Loose-fitting blouse",
            "Flowing maxi skirt or wide-leg trousers",
            "Flat sandals",
            "Lightweight cardigan"
        ],
        accessories: [
            "Woven shoulder bag",
            "Layered necklaces",
            "Simple bracelets"
        ],
        tips: [
            "Choose earthy colours such as terracotta, cream and olive.",
            "Experiment with natural textures and relaxed silhouettes.",
            "Balance patterned pieces with simpler clothing."
        ]
    },

    "boho-festivals": {
        title: "Boho Festivals",
        category: "BOHEMIAN",
        image: "../images/styles/bohemian/boho festival.webp",
        description: "A festival-inspired outfit that combines expressive patterns, relaxed clothing and distinctive accessories. It captures the creative and carefree character of bohemian fashion.",
        clothing: [
            "Patterned blouse or loose top",
            "Denim shorts or flowing skirt",
            "Comfortable ankle boots or sandals",
            "Lightweight kimono"
        ],
        accessories: [
            "Crossbody bag",
            "Layered bracelets",
            "Wide-brimmed hat"
        ],
        tips: [
            "Experiment with floral patterns and earthy shades.",
            "Choose comfortable footwear for outdoor events.",
            "Use accessories to add personality to the outfit."
        ]
    },

    "boho-summer": {
        title: "Boho Summer",
        category: "BOHEMIAN",
        image: "../images/styles/bohemian/boho summer.webp",
        description: "A light summer outfit inspired by bohemian fashion. It combines flowing clothing, natural fabrics and relaxed accessories for a fresh warm-weather appearance.",
        clothing: [
            "Flowing maxi dress or lightweight blouse",
            "Linen trousers or a long skirt",
            "Flat leather sandals",
            "Lightweight kimono or cover-up"
        ],
        accessories: [
            "Woven straw bag",
            "Wide-brimmed sun hat",
            "Simple layered jewellery"
        ],
        tips: [
            "Choose breathable fabrics such as cotton and linen.",
            "Explore floral prints and warm natural colours.",
            "Keep the outfit comfortable and suitable for warm weather."
        ]
    },

    // =================================
    // WORLD STYLE OUTFITS
    // =================================

    // AFRICAN FASHION

    "ethiopian-habesha": {
        title: "Ethiopian Habesha Kemis",
        category: "AFRICAN FASHION",
        image: "../images/world-styles/african fashion/ethiopian habesha kemis.avif",
        description: "An outfit inspired by traditional Ethiopian Habesha clothing, known for its elegant white fabric and decorative woven details.",
        clothing: [
            "Traditional Habesha Kemis dress",
            "White cotton fabric",
            "Decorative woven borders",
            "Traditional shawl or Netela"
        ],
        accessories: [
            "Traditional woven shawl",
            "Simple earrings",
            "Traditional bracelets"
        ],
        tips: [
            "Look for traditional woven patterns and details.",
            "Choose accessories that complement the outfit.",
            "Respect the cultural significance of traditional clothing."
        ]
    },

    "ghanaian-kente": {
        title: "Ghanaian Kente",
        category: "AFRICAN FASHION",
        image: "../images/world-styles/african fashion/ghanaian kente.jpg",
        description: "An outfit inspired by Ghanaian fashion featuring Kente cloth, recognised for its colourful woven patterns and cultural significance.",
        clothing: [
            "Kente cloth outfit",
            "Traditional wrap or tailored garment",
            "Coordinated top",
            "Traditional sandals"
        ],
        accessories: [
            "Beaded necklace",
            "Matching bracelets",
            "Simple earrings"
        ],
        tips: [
            "Allow the Kente patterns to stand out.",
            "Choose complementary colours.",
            "Learn about the cultural meaning of the fabric."
        ]
    },

    "west-african-ankara": {
        title: "West African Ankara",
        category: "AFRICAN FASHION",
        image: "../images/world-styles/african fashion/west african ankara.webp",
        description: "A colourful outfit inspired by West African fashion, featuring Ankara fabric and its distinctive printed patterns.",
        clothing: [
            "Ankara printed dress",
            "Matching fabric top or blouse",
            "Coordinated skirt",
            "Comfortable sandals"
        ],
        accessories: [
            "Matching headwrap",
            "Statement earrings",
            "Small handbag"
        ],
        tips: [
            "Choose prints that complement each other.",
            "Balance colourful patterns with simple accessories.",
            "Consider the occasion when selecting the outfit."
        ]
    },

    // EAST ASIAN FASHION

    "chinese-fashion-men": {
        title: "Chinese Fashion Men",
        category: "EAST ASIAN FASHION",
        image: "../images/world-styles/east asian fashion/chinese fashion (1).webp",
        description: "A men's outfit inspired by traditional Chinese fashion, featuring elements of classic Chinese garments and modern styling.",
        clothing: [
            "Traditional Chinese-inspired jacket",
            "Mandarin-collar shirt",
            "Straight-leg trousers",
            "Traditional-style shoes"
        ],
        accessories: [
            "Simple wristwatch",
            "Minimal ring",
            "Classic shoes"
        ],
        tips: [
            "Choose clothing with clean lines and comfortable fabrics.",
            "Keep the overall outfit coordinated.",
            "Appreciate the details of traditional Chinese design."
        ]
    },

    "chinese-fashion-women": {
        title: "Chinese Fashion Women",
        category: "EAST ASIAN FASHION",
        image: "../images/world-styles/east asian fashion/chinese fashion (2).webp",
        description: "A women's outfit inspired by Chinese fashion, combining traditional design details with an elegant appearance.",
        clothing: [
            "Qipao or Cheongsam-inspired dress",
            "Traditional-style blouse",
            "Elegant skirt",
            "Matching flats or heels"
        ],
        accessories: [
            "Decorative hair accessory",
            "Small handbag",
            "Delicate earrings"
        ],
        tips: [
            "Choose a design suitable for the occasion.",
            "Keep accessories balanced with the outfit.",
            "Pay attention to traditional patterns and details."
        ]
    },

    "japanese-fashion-men": {
        title: "Japanese Fashion Men",
        category: "EAST ASIAN FASHION",
        image: "../images/world-styles/east asian fashion/japanese fashion  (1).jpg",
        description: "A men's outfit inspired by Japanese traditional clothing, combining simple silhouettes with distinctive cultural details.",
        clothing: [
            "Traditional kimono or yukata",
            "Wide-leg trousers or traditional lower garment",
            "Traditional sandals",
            "Coordinated outer layer"
        ],
        accessories: [
            "Traditional obi belt",
            "Simple wristwatch",
            "Traditional footwear"
        ],
        tips: [
            "Choose simple and coordinated colours.",
            "Pay attention to the garment's traditional structure.",
            "Keep additional accessories minimal."
        ]
    },

    "japanese-fashion-women": {
        title: "Japanese Fashion Women",
        category: "EAST ASIAN FASHION",
        image: "../images/world-styles/east asian fashion/japanese fashion  (2).webp",
        description: "A women's outfit inspired by Japanese traditional fashion, featuring elegant garments and carefully arranged details.",
        clothing: [
            "Traditional kimono or yukata",
            "Decorative obi belt",
            "Traditional sandals",
            "Matching undergarment layers"
        ],
        accessories: [
            "Decorative hair ornaments",
            "Traditional handbag",
            "Simple jewellery"
        ],
        tips: [
            "Choose patterns and colours that complement one another.",
            "Pay attention to traditional garment details.",
            "Select accessories appropriate for the occasion."
        ]
    },

    "korean-fashion-men": {
        title: "Korean Fashion Men",
        category: "EAST ASIAN FASHION",
        image: "../images/world-styles/east asian fashion/korean fashion (1).webp",
        description: "A men's outfit inspired by Korean traditional fashion, featuring the distinctive design of the Hanbok.",
        clothing: [
            "Traditional men's Hanbok",
            "Jeogori jacket",
            "Baji trousers",
            "Traditional footwear"
        ],
        accessories: [
            "Traditional hat",
            "Simple wristwatch",
            "Minimal accessories"
        ],
        tips: [
            "Choose complementary colours.",
            "Keep the traditional silhouette clear.",
            "Consider the occasion when selecting the design."
        ]
    },

    "korean-fashion-women": {
        title: "Korean Fashion Women",
        category: "EAST ASIAN FASHION",
        image: "../images/world-styles/east asian fashion/korean fashion (2).webp",
        description: "A women's outfit inspired by Korean traditional fashion, featuring the elegant silhouette and colourful details of the Hanbok.",
        clothing: [
            "Traditional women's Hanbok",
            "Jeogori jacket",
            "Chima skirt",
            "Traditional shoes"
        ],
        accessories: [
            "Decorative hair accessory",
            "Traditional handbag",
            "Simple earrings"
        ],
        tips: [
            "Choose colours that work well together.",
            "Keep the traditional silhouette balanced.",
            "Select accessories that complement the outfit."
        ]
    },

    // MIDDLE EASTERN FASHION

    "traditional-arabian-women": {
        title: "Traditional Arabian Women",
        category: "MIDDLE EASTERN FASHION",
        image: "../images/world-styles/middle eastern fashion/trad arabian.webp",
        description: "An outfit inspired by traditional Arabian women's fashion, featuring flowing garments and elegant decorative details.",
        clothing: [
            "Traditional abaya",
            "Long-sleeved inner dress",
            "Matching hijab or headscarf",
            "Comfortable flats or sandals"
        ],
        accessories: [
            "Elegant handbag",
            "Simple bracelet",
            "Delicate earrings"
        ],
        tips: [
            "Choose fabrics suitable for the climate.",
            "Coordinate the colours of the garments.",
            "Keep decorative details balanced."
        ]
    },

    "traditional-kurdish-women": {
        title: "Traditional Kurdish Women",
        category: "MIDDLE EASTERN FASHION",
        image: "../images/world-styles/middle eastern fashion/trad kurdish.webp",
        description: "An outfit inspired by traditional Kurdish women's clothing, known for its colourful fabrics, flowing shapes and decorative details.",
        clothing: [
            "Traditional Kurdish dress",
            "Long flowing skirt",
            "Decorative blouse",
            "Matching waist sash"
        ],
        accessories: [
            "Traditional headscarf",
            "Decorative belt",
            "Traditional jewellery"
        ],
        tips: [
            "Explore traditional colours and decorative patterns.",
            "Choose accessories that complement the dress.",
            "Appreciate the regional variations in Kurdish clothing."
        ]
    },

    "turkish-fashion-men": {
        title: "Turkish Fashion Men",
        category: "MIDDLE EASTERN FASHION",
        image: "../images/world-styles/middle eastern fashion/turkish fashion.jpeg",
        description: "A men's outfit inspired by traditional Turkish clothing, combining classic garments with distinctive cultural details.",
        clothing: [
            "Traditional Turkish-inspired shirt",
            "Vest or waistcoat",
            "Loose-fitting trousers",
            "Traditional leather shoes"
        ],
        accessories: [
            "Traditional waist sash",
            "Simple leather belt",
            "Classic wristwatch"
        ],
        tips: [
            "Choose clothing with traditional design details.",
            "Coordinate the vest and trousers.",
            "Keep the overall appearance neat and balanced."
        ]
    },

    // SOUTH ASIAN FASHION

    "indian-fashion-men": {
        title: "Indian Fashion Men",
        category: "SOUTH ASIAN FASHION",
        image: "../images/world-styles/south asian fashion/indian fashion (1).jpeg",
        description: "A men's outfit inspired by Indian traditional fashion, featuring classic garments suitable for cultural celebrations and special occasions.",
        clothing: [
            "Traditional kurta",
            "Churidar or straight-cut trousers",
            "Nehru jacket",
            "Traditional footwear"
        ],
        accessories: [
            "Traditional stole",
            "Simple wristwatch",
            "Decorative footwear"
        ],
        tips: [
            "Choose colours suitable for the occasion.",
            "Coordinate the kurta and jacket.",
            "Keep accessories complementary to the outfit."
        ]
    },

    "indian-fashion-women": {
        title: "Indian Fashion Women",
        category: "SOUTH ASIAN FASHION",
        image: "../images/world-styles/south asian fashion/indian fashion (2).webp",
        description: "A women's outfit inspired by Indian traditional fashion, featuring colourful fabrics and detailed designs.",
        clothing: [
            "Traditional saree or salwar kameez",
            "Matching blouse or tunic",
            "Coordinated skirt or trousers",
            "Traditional sandals"
        ],
        accessories: [
            "Bangles",
            "Decorative earrings",
            "Matching handbag"
        ],
        tips: [
            "Choose fabrics and colours suitable for the occasion.",
            "Coordinate jewellery with the outfit.",
            "Keep the overall look balanced."
        ]
    },

    "pakistani-fashion-men": {
        title: "Pakistani Fashion Men",
        category: "SOUTH ASIAN FASHION",
        image: "../images/world-styles/south asian fashion/pakistani fashion (1).jpeg",
        description: "A men's outfit inspired by Pakistani traditional fashion, featuring the classic shalwar kameez and coordinated accessories.",
        clothing: [
            "Traditional shalwar kameez",
            "Waistcoat",
            "Traditional sandals or Peshawari chappals",
            "Optional shawl"
        ],
        accessories: [
            "Traditional cap",
            "Simple wristwatch",
            "Leather sandals"
        ],
        tips: [
            "Choose comfortable fabrics.",
            "Coordinate the waistcoat with the shalwar kameez.",
            "Select accessories appropriate for the occasion."
        ]
    },

    "pakistani-fashion-women": {
        title: "Pakistani Fashion Women",
        category: "SOUTH ASIAN FASHION",
        image: "../images/world-styles/south asian fashion/pakistani fashion (2).webp",
        description: "A women's outfit inspired by Pakistani traditional fashion, featuring elegant embroidery, flowing silhouettes and coordinated fabrics.",
        clothing: [
            "Traditional shalwar kameez",
            "Embroidered or printed tunic",
            "Matching trousers",
            "Dupatta"
        ],
        accessories: [
            "Traditional earrings",
            "Matching bangles",
            "Decorative handbag"
        ],
        tips: [
            "Choose embroidery and patterns that complement the outfit.",
            "Coordinate the dupatta with the clothing.",
            "Keep accessories suitable for the occasion."
        ]
    }
}




// Get the selected outfit from the page URL

const urlParameters = new URLSearchParams(window.location.search);

const selectedOutfit = urlParameters.get("id");


// Find the outfit information

const outfit = outfitData[selectedOutfit];


// Display the outfit information

if (outfit) {

    document.getElementById("outfitTitle").textContent = outfit.title;

    document.getElementById("outfitCategory").textContent = outfit.category;

    document.getElementById("outfitDescription").textContent = outfit.description;

    document.getElementById("outfitImage").src = outfit.image;

    document.getElementById("outfitImage").alt = outfit.title;


    // Display clothing suggestions

    const clothingList = document.getElementById("outfitClothing");

    clothingList.innerHTML = "";

    outfit.clothing.forEach(function (item) {

        const listItem = document.createElement("li");

        listItem.textContent = item;

        clothingList.appendChild(listItem);

    });


    // Display accessories

    const accessoriesList = document.getElementById("outfitAccessories");

    accessoriesList.innerHTML = "";

    outfit.accessories.forEach(function (item) {

        const listItem = document.createElement("li");

        listItem.textContent = item;

        accessoriesList.appendChild(listItem);

    });


    // Display styling tips

    const tipsList = document.getElementById("outfitTips");

    tipsList.innerHTML = "";

    outfit.tips.forEach(function (item) {

        const listItem = document.createElement("li");

        listItem.textContent = item;

        tipsList.appendChild(listItem);

    });
}

const collection = urlParameters.get("from");
const backButton = document.getElementById("backToCollection");

const collectionPages = {
    occasions: "occasions.html",
    season: "season.html",
    weather: "weather.html",
    style: "styles.html",
    worldStyle: "world-styles.html"
};
if (backButton) {
    if (collectionPages[collection]) {
        backButton.href = collectionPages[collection];
    } else {
        backButton.removeAttribute("href");
    }
}
const navigationLinks = document.querySelectorAll(".navbar .nav-link");

navigationLinks.forEach(function (link) {
    link.classList.remove("active");
});
if (collectionPages[collection]) {
    const activeLink = document.querySelector(
        '.navbar .nav-link[href="' + collectionPages[collection] + '"]'
    );


    if (activeLink) {
        activeLink.classList.add("active");
    }
}
