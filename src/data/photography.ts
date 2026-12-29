export interface Photo {
    src: string;
    thumb: string;
    w: number;
    h: number;
    tw: number;
    th: number;
    alt: string;
}

export interface Trip {
    id: string;
    place: string;
    when: string;
    photos: Photo[];
}

export const TRIPS: Trip[] = [
    {
        "id": "lisbon-porto-2026",
        "place": "Lisbon and Porto",
        "when": "December 2026",
        "photos": [
            {
                "src": "/images/photography/lisbon-porto-2026/01.webp",
                "thumb": "/images/photography/lisbon-porto-2026/01-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Azenhas do Mar, a white village on a cliff above the Atlantic"
            },
            {
                "src": "/images/photography/lisbon-porto-2026/02.webp",
                "thumb": "/images/photography/lisbon-porto-2026/02-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "Tram tracks leading up a Lisbon street towards the cathedral at dusk"
            },
            {
                "src": "/images/photography/lisbon-porto-2026/03.webp",
                "thumb": "/images/photography/lisbon-porto-2026/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The Ribeira riverfront in Porto, with the Clérigos Tower above"
            },
            {
                "src": "/images/photography/lisbon-porto-2026/04.webp",
                "thumb": "/images/photography/lisbon-porto-2026/04-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "The sun setting over the Atlantic"
            },
            {
                "src": "/images/photography/lisbon-porto-2026/05.webp",
                "thumb": "/images/photography/lisbon-porto-2026/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Blue and white azulejo tiles on a church façade in Porto"
            },
            {
                "src": "/images/photography/lisbon-porto-2026/06.webp",
                "thumb": "/images/photography/lisbon-porto-2026/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A wave breaking on a sandy beach, seen from above"
            },
            {
                "src": "/images/photography/lisbon-porto-2026/07.webp",
                "thumb": "/images/photography/lisbon-porto-2026/07-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Praça do Comércio in Lisbon at night, with a Christmas tree"
            }
        ]
    },
    {
        "id": "oxford-2026",
        "place": "Oxford",
        "when": "October 2026",
        "photos": [
            {
                "src": "/images/photography/oxford-2026/01.webp",
                "thumb": "/images/photography/oxford-2026/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Tom Tower above Tom Quad, Christ Church"
            },
            {
                "src": "/images/photography/oxford-2026/02.webp",
                "thumb": "/images/photography/oxford-2026/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The Radcliffe Camera"
            },
            {
                "src": "/images/photography/oxford-2026/03.webp",
                "thumb": "/images/photography/oxford-2026/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The dining hall of Christ Church"
            },
            {
                "src": "/images/photography/oxford-2026/04.webp",
                "thumb": "/images/photography/oxford-2026/04-sm.webp",
                "w": 1200,
                "h": 1800,
                "tw": 507,
                "th": 760,
                "alt": "Tom Quad, Christ Church, under a blue sky"
            },
            {
                "src": "/images/photography/oxford-2026/05.webp",
                "thumb": "/images/photography/oxford-2026/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "An Oxford lane at dusk"
            },
            {
                "src": "/images/photography/oxford-2026/06.webp",
                "thumb": "/images/photography/oxford-2026/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A cow grazing in a meadow"
            }
        ]
    },
    {
        "id": "cambridge-2026",
        "place": "Cambridge",
        "when": "Summer 2026",
        "photos": [
            {
                "src": "/images/photography/cambridge-2026/01.webp",
                "thumb": "/images/photography/cambridge-2026/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Ducklings on a rock in a lily pond"
            },
            {
                "src": "/images/photography/cambridge-2026/02.webp",
                "thumb": "/images/photography/cambridge-2026/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A yellow water lily among lily pads"
            },
            {
                "src": "/images/photography/cambridge-2026/03.webp",
                "thumb": "/images/photography/cambridge-2026/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A lily pond surrounded by greenery"
            },
            {
                "src": "/images/photography/cambridge-2026/04.webp",
                "thumb": "/images/photography/cambridge-2026/04-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "White water lilies"
            },
            {
                "src": "/images/photography/cambridge-2026/05.webp",
                "thumb": "/images/photography/cambridge-2026/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A boardwalk path between bamboo and autumn shrubs"
            }
        ]
    },
    {
        "id": "seville-2026",
        "place": "Seville",
        "when": "June 2026",
        "photos": [
            {
                "src": "/images/photography/seville-2026/01.webp",
                "thumb": "/images/photography/seville-2026/01-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "The Setas de Sevilla lit pink at dusk"
            },
            {
                "src": "/images/photography/seville-2026/02.webp",
                "thumb": "/images/photography/seville-2026/02-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Vaulted arches reflected in the water of the Baths of Doña María de Padilla"
            },
            {
                "src": "/images/photography/seville-2026/03.webp",
                "thumb": "/images/photography/seville-2026/03-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "The gilded dome of the Hall of the Ambassadors, Real Alcázar"
            },
            {
                "src": "/images/photography/seville-2026/04.webp",
                "thumb": "/images/photography/seville-2026/04-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "The Courtyard of the Maidens, Real Alcázar"
            },
            {
                "src": "/images/photography/seville-2026/05.webp",
                "thumb": "/images/photography/seville-2026/05-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "Arched galleries in ochre and white around a courtyard"
            },
            {
                "src": "/images/photography/seville-2026/06.webp",
                "thumb": "/images/photography/seville-2026/06-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Patterned azulejo tiles in blue, green and yellow"
            },
            {
                "src": "/images/photography/seville-2026/07.webp",
                "thumb": "/images/photography/seville-2026/07-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "A street leading towards the Giralda"
            }
        ]
    },
    {
        "id": "catalonia-norway-2024",
        "place": "Catalonia and Northern Norway",
        "when": "March 2024",
        "photos": [
            {
                "src": "/images/photography/catalonia-norway-2024/01.webp",
                "thumb": "/images/photography/catalonia-norway-2024/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Mountains glowing red at sunset above a fjord"
            },
            {
                "src": "/images/photography/catalonia-norway-2024/02.webp",
                "thumb": "/images/photography/catalonia-norway-2024/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Colourful houses along the Onyar river in Girona"
            },
            {
                "src": "/images/photography/catalonia-norway-2024/03.webp",
                "thumb": "/images/photography/catalonia-norway-2024/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A cormorant on a channel marker, with snow-capped mountains behind"
            },
            {
                "src": "/images/photography/catalonia-norway-2024/04.webp",
                "thumb": "/images/photography/catalonia-norway-2024/04-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A rocky cove with turquoise water on the Costa Brava"
            },
            {
                "src": "/images/photography/catalonia-norway-2024/05.webp",
                "thumb": "/images/photography/catalonia-norway-2024/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Cabins at the water’s edge below snowy peaks"
            },
            {
                "src": "/images/photography/catalonia-norway-2024/06.webp",
                "thumb": "/images/photography/catalonia-norway-2024/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The walled old town of Tossa de Mar above its beach"
            },
            {
                "src": "/images/photography/catalonia-norway-2024/07.webp",
                "thumb": "/images/photography/catalonia-norway-2024/07-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Tromsø at night, seen from the mountain above the city"
            },
            {
                "src": "/images/photography/catalonia-norway-2024/08.webp",
                "thumb": "/images/photography/catalonia-norway-2024/08-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Gulls diving for fish"
            }
        ]
    },
    {
        "id": "chongqing-xinjiang-2023",
        "place": "Chongqing and northern Xinjiang",
        "when": "July 2023",
        "photos": [
            {
                "src": "/images/photography/chongqing-xinjiang-2023/01.webp",
                "thumb": "/images/photography/chongqing-xinjiang-2023/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Kanas Lake winding between forested mountains"
            },
            {
                "src": "/images/photography/chongqing-xinjiang-2023/02.webp",
                "thumb": "/images/photography/chongqing-xinjiang-2023/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Hongyadong and a bridge over the river at dusk, Chongqing"
            },
            {
                "src": "/images/photography/chongqing-xinjiang-2023/03.webp",
                "thumb": "/images/photography/chongqing-xinjiang-2023/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Forest and sky mirrored in a still lake"
            },
            {
                "src": "/images/photography/chongqing-xinjiang-2023/04.webp",
                "thumb": "/images/photography/chongqing-xinjiang-2023/04-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A village of wooden houses in a forested valley"
            },
            {
                "src": "/images/photography/chongqing-xinjiang-2023/05.webp",
                "thumb": "/images/photography/chongqing-xinjiang-2023/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A clear river running past spruce trees"
            },
            {
                "src": "/images/photography/chongqing-xinjiang-2023/06.webp",
                "thumb": "/images/photography/chongqing-xinjiang-2023/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Stone cairns on a mountainside above the clouds"
            },
            {
                "src": "/images/photography/chongqing-xinjiang-2023/07.webp",
                "thumb": "/images/photography/chongqing-xinjiang-2023/07-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Eroded yellow rock formations"
            }
        ]
    },
    {
        "id": "xinjiang-2022",
        "place": "Xinjiang",
        "when": "June 2022",
        "photos": [
            {
                "src": "/images/photography/xinjiang-2022/01.webp",
                "thumb": "/images/photography/xinjiang-2022/01-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A river winding through a green valley lined with spruce"
            },
            {
                "src": "/images/photography/xinjiang-2022/02.webp",
                "thumb": "/images/photography/xinjiang-2022/02-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A mountain lake under a blue sky, seen from above"
            },
            {
                "src": "/images/photography/xinjiang-2022/03.webp",
                "thumb": "/images/photography/xinjiang-2022/03-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A flock of sheep on green grassland, seen from above"
            },
            {
                "src": "/images/photography/xinjiang-2022/04.webp",
                "thumb": "/images/photography/xinjiang-2022/04-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "Wind-sculpted sand dunes, seen from above"
            },
            {
                "src": "/images/photography/xinjiang-2022/05.webp",
                "thumb": "/images/photography/xinjiang-2022/05-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A river canyon cutting through grassland"
            },
            {
                "src": "/images/photography/xinjiang-2022/06.webp",
                "thumb": "/images/photography/xinjiang-2022/06-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "The crest of a sand dune"
            },
            {
                "src": "/images/photography/xinjiang-2022/07.webp",
                "thumb": "/images/photography/xinjiang-2022/07-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "A wooden boardwalk across grassland above a canyon"
            }
        ]
    },
    {
        "id": "new-england-2019",
        "place": "New England",
        "when": "October 2019",
        "photos": [
            {
                "src": "/images/photography/new-england-2019/01.webp",
                "thumb": "/images/photography/new-england-2019/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Autumn trees reflected in a still lake"
            },
            {
                "src": "/images/photography/new-england-2019/02.webp",
                "thumb": "/images/photography/new-england-2019/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A stream tumbling over boulders among autumn leaves"
            },
            {
                "src": "/images/photography/new-england-2019/03.webp",
                "thumb": "/images/photography/new-england-2019/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A maple in full autumn red"
            },
            {
                "src": "/images/photography/new-england-2019/04.webp",
                "thumb": "/images/photography/new-england-2019/04-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A path through autumn woods covered in fallen leaves"
            },
            {
                "src": "/images/photography/new-england-2019/05.webp",
                "thumb": "/images/photography/new-england-2019/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Fallen leaves on an old railway line"
            },
            {
                "src": "/images/photography/new-england-2019/06.webp",
                "thumb": "/images/photography/new-england-2019/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Water running over a sloping granite ledge"
            }
        ]
    }
];
