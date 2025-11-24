/**
 * Mock Review Data - Cosmetics Version
 */

const generateReviewId = (source, num) => `${source.toUpperCase()}_${String(num).padStart(4, '0')}`;

const mockReviews = {
  // Product 1: Hydra Fresh Cleanser
  '1': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1),
        source: 'Amazon',
        author: 'John Smith',
        rating: 5,
        title: 'Skin feels so clean and soft',
        body: 'This cleanser removes makeup and sunscreen without stripping my skin. It foams nicely and leaves my face feeling fresh and hydrated.',
        created_at: '2025-09-15T10:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 2),
        source: 'Amazon',
        author: 'Emily Johnson',
        rating: 4,
        title: 'Great daily cleanser, a bit drying',
        body: 'Cleans really well and keeps my pores clear, but if I use it twice a day my cheeks feel a little dry. Still a solid cleanser overall.',
        created_at: '2025-09-18T14:20:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 3),
        source: 'Amazon',
        author: 'Michael Brown',
        rating: 5,
        title: 'Perfect for travel skincare',
        body: 'The texture is light, rinses off easily, and a small amount goes a long way. My skin never feels tight after washing.',
        created_at: '2025-09-22T08:45:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 4),
        source: 'Amazon',
        author: 'Sarah Davis',
        rating: 3,
        title: 'Does the job',
        body: 'It cleans my face but I do not notice anything special in terms of brightening or softness.',
        created_at: '2025-09-25T16:10:00Z',
        verified_purchase: false
      },
      {
        review_id: generateReviewId('AMZ', 5),
        source: 'Amazon',
        author: 'David Wilson',
        rating: 5,
        title: 'Best cleanser I have tried',
        body: 'Removes heavy makeup easily, does not sting my eyes, and keeps my skin balanced. I have already repurchased it twice.',
        created_at: '2025-09-28T11:30:00Z',
        verified_purchase: true
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1),
        source: 'BestBuy',
        author: 'Jessica Martinez',
        rating: 4,
        title: 'Gentle and effective',
        body: 'Great morning cleanser. My skin feels refreshed and smooth, just wish the scent was a bit lighter.',
        created_at: '2025-09-16T13:00:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('BB', 2),
        source: 'BestBuy',
        author: 'Robert Taylor',
        rating: 5,
        title: 'Works even on waterproof makeup',
        body: 'I was surprised how easily it melted my mascara and long-wear foundation. No residue left behind.',
        created_at: '2025-09-20T09:15:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('BB', 3),
        source: 'BestBuy',
        author: 'Linda Anderson',
        rating: 4,
        title: 'Nice foaming cleanser',
        body: 'Creamy foam, rinses clean, and does not cause breakouts. Overall very reliable.',
        created_at: '2025-09-27T15:45:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1),
        source: 'Walmart',
        author: 'Thomas Moore',
        rating: 3,
        title: 'Good but a bit pricey',
        body: 'It works well and feels gentle, but there are cheaper cleansers that give similar results.',
        created_at: '2025-09-17T10:20:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('WM', 2),
        source: 'Walmart',
        author: 'Karen White',
        rating: 5,
        title: 'Great value for sensitive skin',
        body: 'No irritation, no redness, and my skin looks clearer after a week of use. Totally worth the money.',
        created_at: '2025-09-24T12:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('WM', 3),
        source: 'Walmart',
        author: 'James Harris',
        rating: 4,
        title: 'Does what it promises',
        body: 'Nice gentle cleanser that keeps oil under control without overdrying.',
        created_at: '2025-09-29T17:00:00Z',
        verified_purchase: false
      }
    ]
  },

  // Product 2: Green Tea Toner
  '2': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 101),
        source: 'Amazon',
        author: 'Alex Thompson',
        rating: 4,
        title: 'Refreshing and calming',
        body: 'Love the green tea scent. It leaves my skin refreshed and helps reduce redness around my nose.',
        created_at: '2025-09-10T09:00:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 102),
        source: 'Amazon',
        author: 'Maria Garcia',
        rating: 5,
        title: 'My favorite toner!',
        body: 'This toner balances my combination skin and makes my pores look much smaller. Makeup goes on smoother afterward.',
        created_at: '2025-09-14T14:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 103),
        source: 'Amazon',
        author: 'Chris Lee',
        rating: 2,
        title: 'Not for my skin type',
        body: 'It felt a bit sticky and caused a few breakouts on my forehead. Might work better for someone less oily.',
        created_at: '2025-09-19T11:45:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 104),
        source: 'Amazon',
        author: 'Patricia King',
        rating: 5,
        title: 'Perfect pre-serum step',
        body: 'Hydrates without heaviness and helps my serum absorb better. Great for layering in my skincare routine.',
        created_at: '2025-09-26T16:20:00Z',
        verified_purchase: true
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 101),
        source: 'BestBuy',
        author: 'Daniel Scott',
        rating: 4,
        title: 'Good everyday toner',
        body: 'Feels light on the skin and controls shine throughout the day. Bottle could be a little bigger.',
        created_at: '2025-09-12T10:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('BB', 102),
        source: 'BestBuy',
        author: 'Jennifer Adams',
        rating: 5,
        title: 'Amazing value!',
        body: 'Calms down irritation after cleansing and keeps my cheeks hydrated. Great quality for the price.',
        created_at: '2025-09-21T13:15:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 101),
        source: 'Walmart',
        author: 'William Turner',
        rating: 3,
        title: 'Just okay',
        body: 'It feels nice and cooling but I do not see a big difference in my skin texture yet.',
        created_at: '2025-09-13T15:00:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('WM', 102),
        source: 'Walmart',
        author: 'Nancy Phillips',
        rating: 4,
        title: 'Soothing and light',
        body: 'Great for sensitive skin. No stinging at all and it layers well under moisturizer.',
        created_at: '2025-09-23T09:45:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 3: Pure Aloe Soothing Gel
  '3': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 201),
        source: 'Amazon',
        author: 'Steven Clark',
        rating: 5,
        title: 'A must-have for sunburns',
        body: 'Cools down my skin instantly after being in the sun. Absorbs quickly and leaves no sticky film.',
        created_at: '2025-09-08T12:00:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 202),
        source: 'Amazon',
        author: 'Barbara Rodriguez',
        rating: 4,
        title: 'Great multi-purpose gel',
        body: 'I use it on my face, arms, and even as a light hair gel. Very soothing, but the fragrance is a bit strong.',
        created_at: '2025-09-15T10:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 203),
        source: 'Amazon',
        author: 'Kevin Lewis',
        rating: 3,
        title: 'Good but slightly sticky',
        body: 'Nice cooling effect but takes a while to fully sink in on my face.',
        created_at: '2025-09-22T14:15:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 201),
        source: 'BestBuy',
        author: 'Michelle Walker',
        rating: 5,
        title: 'Soothes irritated skin instantly',
        body: 'I apply it after shaving and my skin feels calm with no redness. Great product.',
        created_at: '2025-09-11T11:20:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('BB', 202),
        source: 'BestBuy',
        author: 'Brian Hall',
        rating: 4,
        title: 'Nice lightweight moisturizer',
        body: 'Perfect for hot weather when I want something lighter than cream.',
        created_at: '2025-09-25T16:45:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 201),
        source: 'Walmart',
        author: 'Sandra Allen',
        rating: 5,
        title: 'Best aloe gel I have used',
        body: 'Really pure texture and absorbs quickly. Helped calm a rash on my arm in just a couple of days.',
        created_at: '2025-09-18T13:30:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 4: Deep Hydration Serum
  '4': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 301),
        source: 'Amazon',
        author: 'Daniel Morris',
        rating: 5,
        title: 'Hydrates like a high-end serum',
        body: 'My skin looks plump and smooth after a week. Fine lines around my mouth are less noticeable.',
        created_at: '2025-09-05T09:20:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 302),
        source: 'Amazon',
        author: 'Sophia Mitchell',
        rating: 4,
        title: 'Great hydration, layering needed',
        body: 'Adds a lot of moisture but I still need a cream on top. Works beautifully under makeup.',
        created_at: '2025-09-12T14:50:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 303),
        source: 'Amazon',
        author: 'Andrew Carter',
        rating: 3,
        title: 'Nice but not a miracle',
        body: 'Skin feels softer but I do not see a huge difference in deeper wrinkles.',
        created_at: '2025-09-20T18:10:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 301),
        source: 'BestBuy',
        author: 'Rebecca Hughes',
        rating: 5,
        title: 'Glowy and bouncy skin',
        body: 'Gives my skin a healthy glow without being greasy. Makeup applies flawlessly afterward.',
        created_at: '2025-09-08T15:45:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('BB', 302),
        source: 'BestBuy',
        author: 'Jonathan Evans',
        rating: 4,
        title: 'Solid hydrating serum',
        body: 'Very comfortable on my dry skin. Only wish the bottle was bigger.',
        created_at: '2025-09-23T11:40:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 301),
        source: 'Walmart',
        author: 'Patricia Brooks',
        rating: 5,
        title: 'High-end results at a fair price',
        body: 'Feels like a luxury serum. My skin drinks it up and stays hydrated all day.',
        created_at: '2025-09-17T10:05:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 5: Radiance Night Cream
  '5': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 401),
        source: 'Amazon',
        author: 'Laura King',
        rating: 5,
        title: 'Wake up with glowing skin',
        body: 'This night cream is rich but not heavy. In the morning my face looks brighter and more even.',
        created_at: '2025-09-05T08:40:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 402),
        source: 'Amazon',
        author: 'George Baker',
        rating: 4,
        title: 'Very nourishing',
        body: 'Helps with dry patches on my cheeks. It is a bit thick so I use only a small amount.',
        created_at: '2025-09-14T12:30:00Z',
        verified_purchase: true
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 401),
        source: 'BestBuy',
        author: 'Emma Rivera',
        rating: 5,
        title: 'Game changer for dull skin',
        body: 'After a few nights my skin tone looked more even and my texture felt smoother.',
        created_at: '2025-09-11T10:05:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 401),
        source: 'Walmart',
        author: 'Patrick Cooper',
        rating: 4,
        title: 'Great cream, strong scent',
        body: 'Very moisturizing and leaves my skin soft, but the fragrance is a bit strong for bedtime.',
        created_at: '2025-09-18T09:30:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 6: Anti-Aging Eye Cream
  '6': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 501),
        source: 'Amazon',
        author: 'Olivia Cox',
        rating: 5,
        title: 'Dark circles look much lighter',
        body: 'After two weeks my under-eye area looks brighter and smoother. The texture sinks in quickly.',
        created_at: '2025-09-06T15:00:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 502),
        source: 'Amazon',
        author: 'Matthew Ward',
        rating: 4,
        title: 'Great hydration for under eyes',
        body: 'Keeps my fine lines from looking dry and creased. A little goes a long way.',
        created_at: '2025-09-15T13:20:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 501),
        source: 'BestBuy',
        author: 'Amber Morgan',
        rating: 5,
        title: 'Works better than expected',
        body: 'Puffiness is reduced in the morning and concealer looks smoother on top.',
        created_at: '2025-09-09T09:10:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 501),
        source: 'Walmart',
        author: 'Jesse Adams',
        rating: 4,
        title: 'Nice lightweight eye cream',
        body: 'Moisturizes well without irritating my sensitive eyes.',
        created_at: '2025-09-20T17:00:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 7: Daily SPF50 Sunscreen
  '7': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 601),
        source: 'Amazon',
        author: 'Hannah Foster',
        rating: 5,
        title: 'No white cast at all',
        body: 'Blends into my medium skin tone perfectly and feels just like a lightweight moisturizer.',
        created_at: '2025-09-05T08:10:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 602),
        source: 'Amazon',
        author: 'Peter Simmons',
        rating: 3,
        title: 'Good but a bit shiny',
        body: 'Provides great protection but leaves a dewy finish that is too glowy for my oily T-zone.',
        created_at: '2025-09-17T11:45:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 601),
        source: 'BestBuy',
        author: 'Zoe Fisher',
        rating: 4,
        title: 'Reliable everyday sunscreen',
        body: 'Wears well under makeup and does not pill. Slight fragrance but it fades quickly.',
        created_at: '2025-09-22T14:30:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 601),
        source: 'Walmart',
        author: 'Richard Perry',
        rating: 5,
        title: 'Perfect for daily use',
        body: 'Lightweight, non-greasy, and no breakouts. I use it every morning.',
        created_at: '2025-09-29T10:40:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 8: Velvet Matte Foundation
  '8': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 701),
        source: 'Amazon',
        author: 'Victoria Bell',
        rating: 5,
        title: 'Flawless matte finish',
        body: 'Covers redness and blemishes without looking cakey. Lasts through a full workday.',
        created_at: '2025-09-08T10:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 702),
        source: 'Amazon',
        author: 'Carl Peterson',
        rating: 4,
        title: 'Nice coverage, slightly drying',
        body: 'Great for oily skin but can cling to dry patches if I skip moisturizer.',
        created_at: '2025-09-16T13:15:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 701),
        source: 'BestBuy',
        author: 'Angela Bryant',
        rating: 5,
        title: 'My new go-to foundation',
        body: 'Blends easily with a sponge and looks smooth in photos. Shade range is impressive.',
        created_at: '2025-09-12T11:05:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 701),
        source: 'Walmart',
        author: 'Jerry Howard',
        rating: 4,
        title: 'Great coverage',
        body: 'Covers acne marks nicely and holds up well even in humidity.',
        created_at: '2025-09-25T15:20:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 9: Perfect Cover Concealer
  '9': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 801),
        source: 'Amazon',
        author: 'Noah Martinez',
        rating: 5,
        title: 'Covers dark circles perfectly',
        body: 'Very creamy and does not crease when set with powder. A tiny bit is enough.',
        created_at: '2025-09-07T09:00:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 802),
        source: 'Amazon',
        author: 'Ella Lee',
        rating: 3,
        title: 'Good but too thin for blemishes',
        body: 'Looks natural under the eyes but does not fully cover my darker acne spots.',
        created_at: '2025-09-19T16:20:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 801),
        source: 'BestBuy',
        author: 'Samuel Cook',
        rating: 4,
        title: 'Nice everyday concealer',
        body: 'Blends out easily and brightens my under-eye area. Works best with a hydrating eye cream.',
        created_at: '2025-09-23T13:50:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 801),
        source: 'Walmart',
        author: 'Maria Ramirez',
        rating: 5,
        title: 'Great for spot concealing',
        body: 'Stays put all day on my blemishes and does not turn orange.',
        created_at: '2025-09-28T11:45:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 10: Silky Pressed Powder
  '10': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 901),
        source: 'Amazon',
        author: 'Henry Edwards',
        rating: 5,
        title: 'Keeps shine away all day',
        body: 'Sets my foundation beautifully and makes my pores look smaller without looking heavy.',
        created_at: '2025-09-06T08:40:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 902),
        source: 'Amazon',
        author: 'Chloe Rivera',
        rating: 4,
        title: 'Smooth and lightweight powder',
        body: 'Gives a soft-focus finish but I wish it had a bit more oil control on very hot days.',
        created_at: '2025-09-15T14:05:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 901),
        source: 'BestBuy',
        author: 'Jason Bell',
        rating: 5,
        title: 'Blurs pores nicely',
        body: 'Great for touch-ups. Does not cake up, even when layered.',
        created_at: '2025-09-10T11:15:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 901),
        source: 'Walmart',
        author: 'Tiffany Morris',
        rating: 4,
        title: 'Very nice setting powder',
        body: 'Feels silky on the skin and the compact is sturdy, but the included sponge is just average.',
        created_at: '2025-09-26T17:10:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 11: Rose Glow Blush
  '11': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1101),
        source: 'Amazon',
        author: 'Natalie Brooks',
        rating: 5,
        title: 'Beautiful natural flush',
        body: 'The rosy shade looks very natural and blends like a dream. Lasts all day on my cheeks.',
        created_at: '2025-09-06T09:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 1102),
        source: 'Amazon',
        author: 'Dylan Myers',
        rating: 4,
        title: 'Pigmented but easy to blend',
        body: 'You need a light hand but it sheers out nicely. Gives a healthy glow without shimmer overload.',
        created_at: '2025-09-14T14:20:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1101),
        source: 'BestBuy',
        author: 'Sophia Rogers',
        rating: 5,
        title: 'My everyday blush',
        body: 'Goes with every makeup look and never looks patchy.',
        created_at: '2025-09-11T08:55:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1101),
        source: 'Walmart',
        author: 'Aaron Bailey',
        rating: 4,
        title: 'Lovely color payoff',
        body: 'Stays on most of the day, fades a bit in very humid weather but still looks good.',
        created_at: '2025-09-20T16:40:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 12: Nude Eyeshadow Palette
  '12': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1201),
        source: 'Amazon',
        author: 'Grace Howard',
        rating: 5,
        title: 'Perfect everyday shades',
        body: 'Great mix of mattes and shimmers. The shadows blend easily and do not crease with primer.',
        created_at: '2025-09-07T12:10:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 1202),
        source: 'Amazon',
        author: 'Logan Reed',
        rating: 3,
        title: 'Pretty but some fallout',
        body: 'Colors are beautiful but the shimmers can be a bit dusty during application.',
        created_at: '2025-09-17T15:35:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1201),
        source: 'BestBuy',
        author: 'Kayla Morris',
        rating: 4,
        title: 'Good neutral palette',
        body: 'Perfect for work looks. Pigmentation is solid and buildable.',
        created_at: '2025-09-23T10:10:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1201),
        source: 'Walmart',
        author: 'Jacob Phillips',
        rating: 5,
        title: 'Highly versatile palette',
        body: 'I can create soft daytime looks and smoky night looks with the same palette. Love it.',
        created_at: '2025-09-29T14:05:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 13: Waterproof Mascara
  '13': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1301),
        source: 'Amazon',
        author: 'Megan Stewart',
        rating: 5,
        title: 'Stays put all day',
        body: 'No smudging or flaking even after a long workday. Adds great length to my lashes.',
        created_at: '2025-09-08T10:50:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 1302),
        source: 'Amazon',
        author: 'Ethan Rogers',
        rating: 4,
        title: 'Great hold, harder to remove',
        body: 'Keeps the curl in my lashes but I need a good remover at night. Totally expected for waterproof.',
        created_at: '2025-09-18T09:20:00Z',
        verified_purchase: true
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1301),
        source: 'BestBuy',
        author: 'Isabella Turner',
        rating: 5,
        title: 'Perfect for humid weather',
        body: 'Does not budge at all, even when I sweat at the gym.',
        created_at: '2025-09-25T11:35:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1301),
        source: 'Walmart',
        author: 'Jason Scott',
        rating: 4,
        title: 'Nice volume and length',
        body: 'Lashes look fuller and longer but can clump if I apply too many coats.',
        created_at: '2025-09-22T13:15:00Z',
        verified_purchase: false
      }
    ]
  },

  // Product 14: Velvet Red Lipstick
  '14': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1401),
        source: 'Amazon',
        author: 'Tara Mitchell',
        rating: 5,
        title: 'Stunning classic red',
        body: 'Rich color payoff in one swipe and the velvet finish looks so elegant.',
        created_at: '2025-09-05T08:25:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 1402),
        source: 'Amazon',
        author: 'Ryan Bennett',
        rating: 4,
        title: 'Beautiful shade, slightly drying',
        body: 'Lasts for hours but I need a lip balm underneath to keep my lips comfortable.',
        created_at: '2025-09-16T14:00:00Z',
        verified_purchase: true
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1401),
        source: 'BestBuy',
        author: 'Lucy Mitchell',
        rating: 5,
        title: 'My go-to evening lipstick',
        body: 'Does not smudge easily and looks great in photos. Lots of compliments when I wear it.',
        created_at: '2025-09-21T12:45:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1401),
        source: 'Walmart',
        author: 'Nathan James',
        rating: 4,
        title: 'Long-lasting color',
        body: 'Stays on through dinner with minimal fading, but can stain cups.',
        created_at: '2025-09-28T14:20:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 15: Argan Oil Shampoo
  '15': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1501),
        source: 'Amazon',
        author: 'Chloe King',
        rating: 5,
        title: 'Hair feels soft and nourished',
        body: 'Cleans well without stripping my hair. My ends look less frizzy and more manageable.',
        created_at: '2025-09-07T09:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 1502),
        source: 'Amazon',
        author: 'Brandon Cox',
        rating: 3,
        title: 'Smells great but a bit heavy',
        body: 'Nice moisturizing shampoo, but if I use too much it can weigh my fine hair down.',
        created_at: '2025-09-17T18:10:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1501),
        source: 'BestBuy',
        author: 'Mia Rogers',
        rating: 4,
        title: 'Good for dry hair',
        body: 'Leaves my hair shiny and smooth. I just need to double-rinse near the roots.',
        created_at: '2025-09-24T11:55:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1501),
        source: 'Walmart',
        author: 'Evan Gonzalez',
        rating: 5,
        title: 'Great value shampoo',
        body: 'A little goes a long way and my hair smells amazing all day.',
        created_at: '2025-09-27T13:40:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 16: Argan Oil Conditioner
  '16': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1601),
        source: 'Amazon',
        author: 'Hannah Foster',
        rating: 4,
        title: 'Detangles really well',
        body: 'Makes my hair easy to comb through and leaves it silky without feeling greasy.',
        created_at: '2025-09-06T10:20:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 1602),
        source: 'Amazon',
        author: 'Liam Mitchell',
        rating: 3,
        title: 'Moisturizing but a bit heavy',
        body: 'Great on my ends, but if I apply it near the scalp my hair looks flat.',
        created_at: '2025-09-12T14:50:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1601),
        source: 'BestBuy',
        author: 'Zoe Clarke',
        rating: 5,
        title: 'Highly recommended conditioner',
        body: 'Leaves my curls soft, defined, and frizz-free. Rinses out cleanly.',
        created_at: '2025-09-21T08:40:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1601),
        source: 'Walmart',
        author: 'Noah Bennett',
        rating: 4,
        title: 'Good purchase',
        body: 'Nice slip for detangling and the scent is pleasant but not overpowering.',
        created_at: '2025-09-29T16:35:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 17: Silky Hair Serum
  '17': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1701),
        source: 'Amazon',
        author: 'Ella Morgan',
        rating: 5,
        title: 'Super smooth and shiny hair',
        body: 'Just a pump on damp hair eliminates frizz and adds a beautiful shine without greasiness.',
        created_at: '2025-08-30T11:10:00Z',
        verified_purchase: true
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1701),
        source: 'BestBuy',
        author: 'Lucas Hayes',
        rating: 4,
        title: 'Great finishing serum',
        body: 'Tames flyaways and makes my hair look polished. Can feel heavy if I use too much.',
        created_at: '2025-09-03T15:15:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1701),
        source: 'Walmart',
        author: 'Aria Brooks',
        rating: 4,
        title: 'Good but a bit pricey',
        body: 'Really helps with frizz on humid days, but the bottle is small for the price.',
        created_at: '2025-09-11T09:45:00Z',
        verified_purchase: false
      }
    ]
  },

  // Product 18: Shea Butter Body Lotion
  '18': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1801),
        source: 'Amazon',
        author: 'Isaac Reed',
        rating: 3,
        title: 'Very rich texture',
        body: 'Deeply moisturizing but takes a little time to absorb on my skin.',
        created_at: '2025-09-14T13:20:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1801),
        source: 'BestBuy',
        author: 'Sophia Turner',
        rating: 5,
        title: 'Fantastic for dry skin',
        body: 'Leaves my legs soft all day with no greasy feel. Perfect winter body lotion.',
        created_at: '2025-09-18T10:05:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1801),
        source: 'Walmart',
        author: 'Ethan Russell',
        rating: 4,
        title: 'Great everyday moisturizer',
        body: 'Nice light scent and keeps my skin comfortable after showering.',
        created_at: '2025-09-25T17:25:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 19: Citrus Body Wash
  '19': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 1901),
        source: 'Amazon',
        author: 'Leah Collins',
        rating: 5,
        title: 'Smells so refreshing',
        body: 'The citrus scent wakes me up in the morning and the foam is very creamy.',
        created_at: '2025-08-22T12:30:00Z',
        verified_purchase: true
      },
      {
        review_id: generateReviewId('AMZ', 1902),
        source: 'Amazon',
        author: 'Grant Foster',
        rating: 4,
        title: 'Nice scent and gentle cleanse',
        body: 'Does not dry out my skin and leaves a light fresh fragrance afterward.',
        created_at: '2025-08-29T18:00:00Z',
        verified_purchase: false
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 1901),
        source: 'BestBuy',
        author: 'Caroline Adams',
        rating: 4,
        title: 'Good for daily showers',
        body: 'Lathers well with just a small amount and rinses clean.',
        created_at: '2025-09-01T09:15:00Z',
        verified_purchase: true
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 1901),
        source: 'Walmart',
        author: 'Oliver Simmons',
        rating: 5,
        title: 'Favorite body wash',
        body: 'My whole bathroom smells amazing after I use this. Skin feels soft too.',
        created_at: '2025-09-07T14:10:00Z',
        verified_purchase: true
      }
    ]
  },

  // Product 20: Floral Perfume Mist
  '20': {
    amazon: [
      {
        review_id: generateReviewId('AMZ', 2001),
        source: 'Amazon',
        author: 'Nina Walker',
        rating: 4,
        title: 'Light and feminine scent',
        body: 'Perfect everyday fragrance for work. Soft floral notes that are not overpowering.',
        created_at: '2025-09-10T12:20:00Z',
        verified_purchase: true
      }
    ],
    bestbuy: [
      {
        review_id: generateReviewId('BB', 2001),
        source: 'BestBuy',
        author: 'Henry Lawson',
        rating: 3,
        title: 'Pretty scent, fades quickly',
        body: 'Smells lovely at first but I have to reapply after a few hours.',
        created_at: '2025-09-15T16:50:00Z',
        verified_purchase: false
      }
    ],
    walmart: [
      {
        review_id: generateReviewId('WM', 2001),
        source: 'Walmart',
        author: 'Jack Barrett',
        rating: 4,
        title: 'Nice everyday body mist',
        body: 'Great for layering over lotion. Scent lasts longer on clothes than on skin.',
        created_at: '2025-09-22T10:45:00Z',
        verified_purchase: true
      }
    ]
  }
};

module.exports = mockReviews;
