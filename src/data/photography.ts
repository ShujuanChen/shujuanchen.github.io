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
    photos: Photo[];
}

export const TRIPS: Trip[] = [
    {
        "id": "lisbon-porto",
        "place": "Lisbon and Porto",
        "photos": [
            {
                "src": "/images/photography/lisbon-porto/01.webp",
                "thumb": "/images/photography/lisbon-porto/01-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Azenhas do Mar, a white village on a cliff above the Atlantic"
            },
            {
                "src": "/images/photography/lisbon-porto/02.webp",
                "thumb": "/images/photography/lisbon-porto/02-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "Tram tracks leading up a Lisbon street towards the cathedral at dusk"
            },
            {
                "src": "/images/photography/lisbon-porto/03.webp",
                "thumb": "/images/photography/lisbon-porto/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The Ribeira riverfront in Porto, with the Clérigos Tower above"
            },
            {
                "src": "/images/photography/lisbon-porto/04.webp",
                "thumb": "/images/photography/lisbon-porto/04-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "The sun setting over the Atlantic"
            },
            {
                "src": "/images/photography/lisbon-porto/05.webp",
                "thumb": "/images/photography/lisbon-porto/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Blue and white azulejo tiles on a church façade in Porto"
            },
            {
                "src": "/images/photography/lisbon-porto/06.webp",
                "thumb": "/images/photography/lisbon-porto/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A wave breaking on a sandy beach, seen from above"
            },
            {
                "src": "/images/photography/lisbon-porto/07.webp",
                "thumb": "/images/photography/lisbon-porto/07-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Praça do Comércio in Lisbon at night, with a Christmas tree"
            }
        ]
    },
    {
        "id": "oxford",
        "place": "Oxford",
        "photos": [
            {
                "src": "/images/photography/oxford/01.webp",
                "thumb": "/images/photography/oxford/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Tom Tower above Tom Quad, Christ Church"
            },
            {
                "src": "/images/photography/oxford/02.webp",
                "thumb": "/images/photography/oxford/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The Radcliffe Camera"
            },
            {
                "src": "/images/photography/oxford/03.webp",
                "thumb": "/images/photography/oxford/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The dining hall of Christ Church"
            },
            {
                "src": "/images/photography/oxford/04.webp",
                "thumb": "/images/photography/oxford/04-sm.webp",
                "w": 1200,
                "h": 1800,
                "tw": 507,
                "th": 760,
                "alt": "Tom Quad, Christ Church, under a blue sky"
            },
            {
                "src": "/images/photography/oxford/05.webp",
                "thumb": "/images/photography/oxford/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "An Oxford lane at dusk"
            },
            {
                "src": "/images/photography/oxford/06.webp",
                "thumb": "/images/photography/oxford/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A cow grazing in a meadow"
            }
        ]
    },
    {
        "id": "cambridge",
        "place": "Cambridge",
        "photos": [
            {
                "src": "/images/photography/cambridge/01.webp",
                "thumb": "/images/photography/cambridge/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Ducklings on a rock in a lily pond"
            },
            {
                "src": "/images/photography/cambridge/02.webp",
                "thumb": "/images/photography/cambridge/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A yellow water lily among lily pads"
            },
            {
                "src": "/images/photography/cambridge/03.webp",
                "thumb": "/images/photography/cambridge/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A lily pond surrounded by greenery"
            },
            {
                "src": "/images/photography/cambridge/04.webp",
                "thumb": "/images/photography/cambridge/04-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "White water lilies"
            },
            {
                "src": "/images/photography/cambridge/05.webp",
                "thumb": "/images/photography/cambridge/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A boardwalk path between bamboo and autumn shrubs"
            }
        ]
    },
    {
        "id": "seville",
        "place": "Seville",
        "photos": [
            {
                "src": "/images/photography/seville/01.webp",
                "thumb": "/images/photography/seville/01-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "The Setas de Sevilla lit pink at dusk"
            },
            {
                "src": "/images/photography/seville/02.webp",
                "thumb": "/images/photography/seville/02-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Vaulted arches reflected in the water of the Baths of Doña María de Padilla"
            },
            {
                "src": "/images/photography/seville/03.webp",
                "thumb": "/images/photography/seville/03-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "The gilded dome of the Hall of the Ambassadors, Real Alcázar"
            },
            {
                "src": "/images/photography/seville/04.webp",
                "thumb": "/images/photography/seville/04-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "The Courtyard of the Maidens, Real Alcázar"
            },
            {
                "src": "/images/photography/seville/05.webp",
                "thumb": "/images/photography/seville/05-sm.webp",
                "w": 1350,
                "h": 1800,
                "tw": 570,
                "th": 760,
                "alt": "Arched galleries in ochre and white around a courtyard"
            },
            {
                "src": "/images/photography/seville/06.webp",
                "thumb": "/images/photography/seville/06-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "Patterned azulejo tiles in blue, green and yellow"
            },
            {
                "src": "/images/photography/seville/07.webp",
                "thumb": "/images/photography/seville/07-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "A street leading towards the Giralda"
            }
        ]
    },
    {
        "id": "catalonia-norway",
        "place": "Catalonia and Northern Norway",
        "photos": [
            {
                "src": "/images/photography/catalonia-norway/01.webp",
                "thumb": "/images/photography/catalonia-norway/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Mountains glowing red at sunset above a fjord"
            },
            {
                "src": "/images/photography/catalonia-norway/02.webp",
                "thumb": "/images/photography/catalonia-norway/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Colourful houses along the Onyar river in Girona"
            },
            {
                "src": "/images/photography/catalonia-norway/03.webp",
                "thumb": "/images/photography/catalonia-norway/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A cormorant on a channel marker, with snow-capped mountains behind"
            },
            {
                "src": "/images/photography/catalonia-norway/04.webp",
                "thumb": "/images/photography/catalonia-norway/04-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A rocky cove with turquoise water on the Costa Brava"
            },
            {
                "src": "/images/photography/catalonia-norway/05.webp",
                "thumb": "/images/photography/catalonia-norway/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Cabins at the water’s edge below snowy peaks"
            },
            {
                "src": "/images/photography/catalonia-norway/06.webp",
                "thumb": "/images/photography/catalonia-norway/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "The walled old town of Tossa de Mar above its beach"
            },
            {
                "src": "/images/photography/catalonia-norway/07.webp",
                "thumb": "/images/photography/catalonia-norway/07-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Tromsø at night, seen from the mountain above the city"
            },
            {
                "src": "/images/photography/catalonia-norway/08.webp",
                "thumb": "/images/photography/catalonia-norway/08-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Gulls diving for fish"
            }
        ]
    },
    {
        "id": "chongqing-xinjiang",
        "place": "Chongqing and northern Xinjiang",
        "photos": [
            {
                "src": "/images/photography/chongqing-xinjiang/01.webp",
                "thumb": "/images/photography/chongqing-xinjiang/01-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Kanas Lake winding between forested mountains"
            },
            {
                "src": "/images/photography/chongqing-xinjiang/02.webp",
                "thumb": "/images/photography/chongqing-xinjiang/02-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Hongyadong and a bridge over the river at dusk, Chongqing"
            },
            {
                "src": "/images/photography/chongqing-xinjiang/03.webp",
                "thumb": "/images/photography/chongqing-xinjiang/03-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Forest and sky mirrored in a still lake"
            },
            {
                "src": "/images/photography/chongqing-xinjiang/04.webp",
                "thumb": "/images/photography/chongqing-xinjiang/04-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A village of wooden houses in a forested valley"
            },
            {
                "src": "/images/photography/chongqing-xinjiang/05.webp",
                "thumb": "/images/photography/chongqing-xinjiang/05-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "A clear river running past spruce trees"
            },
            {
                "src": "/images/photography/chongqing-xinjiang/06.webp",
                "thumb": "/images/photography/chongqing-xinjiang/06-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Stone cairns on a mountainside above the clouds"
            },
            {
                "src": "/images/photography/chongqing-xinjiang/07.webp",
                "thumb": "/images/photography/chongqing-xinjiang/07-sm.webp",
                "w": 1800,
                "h": 1200,
                "tw": 760,
                "th": 507,
                "alt": "Eroded yellow rock formations"
            }
        ]
    },
    {
        "id": "xinjiang",
        "place": "Xinjiang",
        "photos": [
            {
                "src": "/images/photography/xinjiang/01.webp",
                "thumb": "/images/photography/xinjiang/01-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A river winding through a green valley lined with spruce"
            },
            {
                "src": "/images/photography/xinjiang/02.webp",
                "thumb": "/images/photography/xinjiang/02-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A mountain lake under a blue sky, seen from above"
            },
            {
                "src": "/images/photography/xinjiang/03.webp",
                "thumb": "/images/photography/xinjiang/03-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A flock of sheep on green grassland, seen from above"
            },
            {
                "src": "/images/photography/xinjiang/04.webp",
                "thumb": "/images/photography/xinjiang/04-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "Wind-sculpted sand dunes, seen from above"
            },
            {
                "src": "/images/photography/xinjiang/05.webp",
                "thumb": "/images/photography/xinjiang/05-sm.webp",
                "w": 1800,
                "h": 1012,
                "tw": 760,
                "th": 427,
                "alt": "A river canyon cutting through grassland"
            },
            {
                "src": "/images/photography/xinjiang/06.webp",
                "thumb": "/images/photography/xinjiang/06-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "The crest of a sand dune"
            },
            {
                "src": "/images/photography/xinjiang/07.webp",
                "thumb": "/images/photography/xinjiang/07-sm.webp",
                "w": 1800,
                "h": 1350,
                "tw": 760,
                "th": 570,
                "alt": "A wooden boardwalk across grassland above a canyon"
            }
        ]
    }
];
