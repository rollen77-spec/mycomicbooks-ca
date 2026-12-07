/**
 * Inventory copy mirrored from https://mycomicbooks.ca/whats-in-stock
 * (wording matches the published page, including legacy typos.)
 * Cover photos: pulled from the same page (GoDaddy CDN) and saved under /public/site/stock/.
 */

/** URL-safe anchor id for an inventory item, e.g. "ASM #20" → "asm-20". */
export function stockSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const stockPage = {
  title: 'COMIC INVENTORY',
  navLabel: "What's in stock",
  intro: {
    heading: 'Contact us for pricing info',
    body: 'Ask about availability, grades, and holds — we will get back to you.',
    ctaLabel: 'Contact us for pricing',
    to: '/contact',
  },
  midCta: {
    heading: 'Contact us for pricing info',
    body: 'See something you like? Send a message and we will confirm pricing.',
    ctaLabel: 'Contact us for pricing',
    to: '/contact',
  },
}

export const stockSections = [
  {
    id: 'a',
    items: [
      {
        name: 'ASM #20',
        cover: '/site/stock/IMG_8812.jpeg',
        bullets: [
          'First appearance of the Scorpion.',
          'Dated: 01/1965',
          'CGC graded 8.0',
          'Cover art: Steve Ditko, story by Stan Lee',
        ],
      },
      {
        name: 'Daredevil #131',
        cover: '/site/stock/IMG_0204.jpeg',
        bullets: [
          'First appearance of the Bullseye',
          'Dated: 01/1965',
          'VF (8.0)',
          'Cover art: Rich Buckler, story by Marv Wolfman',
        ],
      },
      {
        name: 'New Mutants #98',
        cover: '/site/stock/71770901991__ECEBBE34-6D8D-4022-B972-D4618975.jpeg',
        bullets: [
          'First appearance of tCable',
          'Dated: 02/1991',
          'CGC graded 9.6',
          'Cover art: Rob Liefeld, story by Fabian Nicieza',
        ],
      },
      {
        name: 'ASM #40',
        cover: '/site/stock/IMG_8813.jpeg',
        bullets: [
          'First appearance of Rhino',
          'Dated: 01/1965',
          'CGC graded (7.5)',
          'Cover art: Rich Buckler, story by Marv Wolfman',
        ],
      },
      {
        name: 'Daredevil #1',
        cover: '/site/stock/71770907473__3600A7F0-1C00-4DE0-837B-485A5B72.jpeg',
        bullets: [
          'First appearance of Daredevil',
          'Dated: 01/1965',
          'CGC graded (1.8)',
          'Cover art: Bill Everett, story by Jack Kirby',
        ],
      },
      {
        name: 'X factor #6',
        cover: '/site/stock/IMG_0208.jpeg',
        bullets: [
          'First appearance of Apocalypse',
          'Dated: 01/1986',
          'VG .(8.0)',
          'Cover art: Rob Frenz, story by Louise Simonson',
        ],
      },
      {
        name: 'Tales of Suspense #39',
        cover: '/site/stock/IMG_8736.jpeg',
        bullets: [
          'First appearance of Iron Man',
          'Dated: 03/1963',
          'CGC graded (5.0)',
          'Cover art: Steve Ditko, story by Stan Lee',
        ],
      },
      {
        name: 'Web of Spiderman #1',
        cover: '/site/stock/IMG_8788.jpeg',
        bullets: [
          'First appearance of Vulturions',
          'Dated: 04/1985',
          'VF (8.5)',
          'Cover art: Jim Mooney, story by Louise Simonson',
        ],
      },
      {
        name: 'ASM #129',
        cover: '/site/stock/blob-4caee63.png',
        bullets: [
          'First appearance of Punisher',
          'Dated: 02/1974',
          'CGC graded (9.4)',
          'Cover art: John Romita, story by Garry Conway',
        ],
      },
    ],
  },
  {
    id: 'b',
    items: [
      {
        name: 'Daredevil #168',
        cover: '/site/stock/IMG_0222.jpeg',
        bullets: [
          'First appearance of Elektra',
          'Dated: 04/1981',
          'VF (8.0)',
          'Cover art by Frank Miller and Klaus Janson, story by Frank Miller',
        ],
      },
      {
        name: 'Giant Size X-men #1',
        cover: '/site/stock/IMG_1181.png',
        /** Wide screenshot — crops poorly in the homepage rotating gallery. */
        hideFromHomeGallery: true,
        bullets: [
          'First appearance of the New X-men (Storm, NightCrawler, Colossus and Thunderbird)',
          'Dated: 01/1965',
          'VF (5.5)',
          'Cover art: Rich Buckler, story by Marv Wolfman',
        ],
      },
      {
        name: 'New Mutants #87',
        cover: '/site/stock/IMG_0205.jpeg',
        bullets: [
          'First appearance of Cable',
          'Dated: 02/1991',
          'NM (9.2)',
          'Cover art: Rob Lefield, story by Fabien Nicieza',
        ],
      },
      {
        name: 'Avengers Annual #10',
        cover: '/site/stock/IMG_0214.jpeg',
        bullets: [
          'First appearance of Rogu',
          'Dated: 02/1981',
          'NM (9.2)',
          'Cover art: Michael Golden story by Chris Claremont',
        ],
      },
      {
        name: 'ASM #300',
        cover: '/site/stock/IMG_8809.jpeg',
        bullets: [
          'First appearance of Venom',
          'Dated: 02/1988',
          'NM (9.2)',
          'Cover art by Todd McFarlane, story by David Michelinie',
        ],
      },
      {
        name: 'Captain America #100',
        cover: '/site/stock/IMG_8811.jpeg',
        bullets: [
          'First appearance of Venom',
          'Dated: 04/1968',
          'CGC graded (7.5)',
          'Cover art by Jack Kirby, story by Stan Lee',
        ],
      },
      {
        name: 'Omega Men #3',
        cover: '/site/stock/IMG_0220.jpeg',
        bullets: [
          'First appearance of Lobo',
          'Dated: 06/1983',
          'VF+ (8.5)',
          'Cover art by Keith Giffen, story by Mike DeCarlo',
        ],
      },
      {
        name: 'Fantastic Four #39',
        cover: '/site/stock/IMG_0223.jpeg',
        bullets: [
          'Doctor Doom appearance',
          'Dated: 04/1968',
          'Fine (7.0)',
          'Cover art by Jack Kirby, story by Stan Lee',
        ],
      },
      {
        name: 'XMEN #28',
        cover: '/site/stock/IMG_8785.jpeg',
        bullets: [
          'First appearance of Banshee',
          'Dated: 03/1967',
          'Fine (7.0)',
          'Cover art by John Tartaglione, story by Werner Roth',
        ],
      },
      {
        name: 'Marvel Premier #15',
        cover: '/site/stock/IMG_8737-56e4876.jpeg',
        bullets: [
          'First appearance of Iron fist',
          'Dated: 04/1974',
          'CGC graded (8.5)',
          'Cover art by Gil Kane, story by Roy Thomas',
        ],
      },
      {
        name: 'ASM #136',
        cover: '/site/stock/IMG_8787.jpeg',
        bullets: [
          'First appearance of Harry Osborne - New Green Goblin',
          'Dated: 02/1974',
          'Fine (7.0)',
          'Cover art by John Romita Sr., story by Gerry Conway',
        ],
      },
      {
        name: 'Iron Fist #55',
        cover: '/site/stock/IMG_8738.jpeg',
        bullets: [
          'First appearance of Thanos',
          'Dated: 02/1973',
          'CGC graded (8.0), SIGNED by Stan Lee',
          'Cover art by Jim Starlin, story by Mike Friedrich',
        ],
      },
    ],
  },
]
