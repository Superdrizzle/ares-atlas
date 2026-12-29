/* Ares Atlas — curated Mars places and inline icon set. All coordinates are approximate. */
(function () {
  var S = 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  window.MARS_ICONS = {
    rover: '<svg viewBox="0 0 24 24" ' + S + '><rect x="5" y="9.2" width="11" height="5.6" rx="1.5"/><path d="M10.4 9.2V5.8h3.4"/><circle cx="14.6" cy="5.8" r="1.1"/><path d="M16 12.2h3.2M7.2 15v1.5M11.2 15v1.5M15.2 15v1.5"/><circle cx="6.4" cy="18.2" r="2"/><circle cx="11.4" cy="18.2" r="2"/><circle cx="16.4" cy="18.2" r="2"/></svg>',
    lander: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 3v5.5"/><circle cx="12" cy="3.2" r="1.1"/><path d="M8.5 9.2h7l2 5-5.5 4.2-5.5-4.2 2-5Z"/><path d="M6.5 14.2 4 20.2M17.5 14.2 20 20.2M12 18.4v2.4"/></svg>',
    volcano: '<svg viewBox="0 0 24 24" ' + S + '><path d="m2.8 19.5 6-11.2h6.4l6 11.2H2.8Z"/><path d="M8.8 8.3c0-2 1.4-3.3 3.2-3.3s3.2 1.3 3.2 3.3"/><path d="M12 2v1.6M8.2 5.3 6.9 4.1M15.8 5.3l1.3-1.2"/><path d="m8.2 19.5 2.2-4.7h3.2l2.2 4.7"/></svg>',
    canyon: '<svg viewBox="0 0 24 24" ' + S + '><path d="M2.5 18h19M4.8 18v-6.6l3-2.1 2.7 2.5 2.6-3.4 3.2 3.2 3-1.7V18"/><path d="M8 18v-3.3M12.6 18v-4.4M17 18v-3.4"/></svg>',
    crater: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="8.4"/><ellipse cx="12" cy="12" rx="4.8" ry="3.5"/><path d="M5.2 7.1c2 1.2 4 1.8 6.2 1.8M15.2 16.1c1.5-.1 2.9-.6 4-1.3"/></svg>',
    basin: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2.2"/></svg>',
    polar: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 2.5v19M4 7.2l16 9.6M20 7.2 4 16.8"/><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2M4.6 10.2l3.1-.5-.6-3.1M19.4 13.8l-3.1.5.6 3.1M19.4 10.2l-3.1-.5.6-3.1M4.6 13.8l3.1.5-.6 3.1"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>'
  };

  window.MARS_PLACES = [
    {
      id: 'perseverance', name: 'Perseverance', sub: 'Jezero Crater · Mars 2020', cat: 'mission', type: 'rover',
      tag: 'Active rover', lat: 18.4447, lng: 77.4508, zoom: 14.2, labelSide: 'right', live: true,
      desc: "NASA's Mars 2020 rover is exploring an ancient river delta in Jezero Crater, caching rock cores for a future sample-return mission. It landed on 18 February 2021.",
      facts: [{ k: 'Coordinates', v: '18.44°N · 77.45°E' }, { k: 'Elevation', v: '−2,570 m' }, { k: 'Status', v: 'Active · since 2021' }],
      keywords: 'mars 2020 rover jezero octavia butler landing site sample cache percy'
    },
    {
      id: 'curiosity', name: 'Curiosity', sub: 'Gale Crater · Mars Science Laboratory', cat: 'mission', type: 'rover',
      tag: 'Active rover', lat: -5.4, lng: 137.8, zoom: 6.4, labelSide: 'right',
      desc: "The Mars Science Laboratory rover has been climbing Aeolis Mons (Mount Sharp) since 2012, studying whether Gale Crater once offered habitable conditions.",
      facts: [{ k: 'Coordinates', v: '5.40°S · 137.80°E' }, { k: 'Landed', v: '6 Aug 2012' }, { k: 'Status', v: 'Active · Mount Sharp' }],
      keywords: 'mars science laboratory msl gale crater mount sharp aeolis mons rover'
    },
    {
      id: 'insight', name: 'InSight', sub: 'Elysium Planitia · Discovery 12', cat: 'mission', type: 'lander',
      tag: 'Lander · 2018–2022', lat: 4.502, lng: 135.623, zoom: 6.5, labelSide: 'left',
      desc: "InSight listened to marsquakes and measured the planet's interior for four years, detecting more than 1,300 seismic events.",
      facts: [{ k: 'Coordinates', v: '4.50°N · 135.62°E' }, { k: 'Detected', v: '1,300+ marsquakes' }, { k: 'Mission', v: '2018–2022' }],
      keywords: 'insight lander marsquakes seismometer elysium planitia interior'
    },
    {
      id: 'opportunity', name: 'Opportunity', sub: 'Meridiani Planum · MER-B', cat: 'mission', type: 'rover',
      tag: 'Rover · 2004–2018', lat: -1.9462, lng: 354.4734, zoom: 6.5, labelSide: 'left',
      desc: 'Opportunity drove 45.16 km across Meridiani Planum, setting a NASA record for the longest off-world traverse.',
      facts: [{ k: 'Coordinates', v: '1.95°S · 354.47°E' }, { k: 'Distance', v: '45.16 km driven' }, { k: 'Mission', v: '2004–2018' }],
      keywords: 'opportunity mars exploration rover mer-b meridiani planum'
    },
    {
      id: 'spirit', name: 'Spirit', sub: 'Gusev Crater · MER-A', cat: 'mission', type: 'rover',
      tag: 'Rover · 2004–2010', lat: -14.5718, lng: 175.4785, zoom: 6.5, labelSide: 'right',
      desc: 'Spirit explored Gusev Crater and the Columbia Hills, finding evidence of ancient volcanic and hydrothermal activity.',
      facts: [{ k: 'Coordinates', v: '14.57°S · 175.48°E' }, { k: 'Distance', v: '7.73 km driven' }, { k: 'Mission', v: '2004–2010' }],
      keywords: 'spirit mars exploration rover mer-a gusev crater columbia hills'
    },
    {
      id: 'viking1', name: 'Viking 1', sub: 'Chryse Planitia · Viking Program', cat: 'mission', type: 'lander',
      tag: 'Lander · 1976–1982', lat: 22.48, lng: 312.0, zoom: 6.4, labelSide: 'right',
      desc: 'The first lander to operate on Mars sent home the first pictures from the surface and ran the Viking biology experiments.',
      facts: [{ k: 'Coordinates', v: '22.48°N · 312.00°E' }, { k: 'Region', v: 'Chryse Planitia' }, { k: 'Mission', v: '1976–1982' }],
      keywords: 'viking 1 lander chryse planitia first pictures biology'
    },
    {
      id: 'viking2', name: 'Viking 2', sub: 'Utopia Planitia · Viking Program', cat: 'mission', type: 'lander',
      tag: 'Lander · 1976–1980', lat: 48.27, lng: 134.0, zoom: 6.4, labelSide: 'right',
      desc: 'Viking 2 touched down in Utopia Planitia and returned the first color images of the Martian surface.',
      facts: [{ k: 'Coordinates', v: '48.27°N · 134.00°E' }, { k: 'Region', v: 'Utopia Planitia' }, { k: 'Mission', v: '1976–1980' }],
      keywords: 'viking 2 lander utopia planitia first color images'
    },
    {
      id: 'phoenix', name: 'Phoenix', sub: 'Vastitas Borealis · Scout Mission', cat: 'mission', type: 'lander',
      tag: 'Lander · 2008', lat: 68.22, lng: 234.25, zoom: 6.2, labelSide: 'right',
      desc: 'Phoenix dug into the northern arctic plains and confirmed water ice just below the surface.',
      facts: [{ k: 'Coordinates', v: '68.22°N · 234.25°E' }, { k: 'Region', v: 'Vastitas Borealis' }, { k: 'Mission', v: '2008' }],
      keywords: 'phoenix lander arctic north water ice vastitas borealis'
    },
    {
      id: 'jezero', name: 'Jezero Crater', sub: 'Ancient lake delta · Syrtis Major', cat: 'landmark', type: 'crater',
      tag: 'Ancient lake delta', lat: 18.27, lng: 77.72, zoom: 11.6, labelSide: 'bottom',
      desc: 'A 45 km impact crater that once held a lake. Its fan-shaped delta preserves clay minerals and is the landing site of Perseverance.',
      facts: [{ k: 'Coordinates', v: '18.27°N · 77.72°E' }, { k: 'Diameter', v: '~45 km' }, { k: 'Age', v: 'Lake ~3.7 Ga' }],
      keywords: 'jezero crater lake delta syrtis major hirise perseverance'
    },
    {
      id: 'olympus', name: 'Olympus Mons', sub: 'Tharsis · Shield volcano', cat: 'landmark', type: 'volcano',
      tag: 'Tallest volcano in the Solar System', lat: 18.65, lng: 226.2, zoom: 5.9, labelSide: 'right',
      desc: 'The tallest volcano in the Solar System, rising about 22 km above the surrounding plains and spanning roughly 600 km.',
      facts: [{ k: 'Coordinates', v: '18.65°N · 226.20°E' }, { k: 'Height', v: '21.9 km' }, { k: 'Width', v: '~600 km' }],
      keywords: 'olympus mons volcano tharsis tallest mountain shield'
    },
    {
      id: 'valles', name: 'Valles Marineris', sub: 'Equatorial canyon system', cat: 'landmark', type: 'canyon',
      tag: 'Grand canyon of Mars', lat: -13.9, lng: 300.8, zoom: 5.5, labelSide: 'right',
      desc: 'A vast rift system stretching more than 4,000 km across the equator, with walls up to 7 km high.',
      facts: [{ k: 'Coordinates', v: '13.90°S · 300.80°E' }, { k: 'Length', v: '4,000+ km' }, { k: 'Depth', v: 'Up to 7 km' }],
      keywords: 'valles marineris canyon rift chasma grand canyon'
    },
    {
      id: 'hellas', name: 'Hellas Planitia', sub: 'Southern highlands · Impact basin', cat: 'landmark', type: 'basin',
      tag: 'Vast ancient impact basin', lat: -42.4, lng: 70.5, zoom: 5.0, labelSide: 'right',
      desc: 'One of the largest impact basins in the Solar System, roughly 2,300 km across and over 7 km deep.',
      facts: [{ k: 'Coordinates', v: '42.40°S · 70.50°E' }, { k: 'Diameter', v: '~2,300 km' }, { k: 'Depth', v: '~7.1 km' }],
      keywords: 'hellas planitia basin impact crater southern highlands'
    },
    {
      id: 'tharsis', name: 'Tharsis Montes', sub: 'Tharsis rise · Volcano chain', cat: 'landmark', type: 'volcano',
      tag: 'Three great shield volcanoes', lat: 0.8, lng: 247.6, zoom: 5.3, labelSide: 'left',
      desc: 'Ascraeus, Pavonis and Arsia Mons form a 1,500 km chain of giant shield volcanoes on the Tharsis rise.',
      facts: [{ k: 'Coordinates', v: '0.80°N · 247.60°E' }, { k: 'Chain', v: '3 shield volcanoes' }, { k: 'Length', v: '~1,500 km' }],
      keywords: 'tharsis montes ascraeus pavonis arsia mons volcano chain'
    },
    {
      id: 'elysium', name: 'Elysium Mons', sub: 'Elysium Planitia · Shield volcano', cat: 'landmark', type: 'volcano',
      tag: 'Volcano of the Elysium province', lat: 25.02, lng: 147.2, zoom: 5.8, labelSide: 'right',
      desc: 'The second-largest volcanic province on Mars, centered on Elysium Mons and surrounded by lava flows.',
      facts: [{ k: 'Coordinates', v: '25.02°N · 147.20°E' }, { k: 'Height', v: '~12.6 km' }, { k: 'Province', v: 'Elysium Planitia' }],
      keywords: 'elysium mons volcano elysium planitia shield'
    },
    {
      id: 'boreum', name: 'Planum Boreum', sub: 'North polar ice cap', cat: 'landmark', type: 'polar',
      tag: 'North polar ice cap', lat: 86.5, lng: 0.0, zoom: 4.1, labelSide: 'bottom',
      desc: 'A dome of water ice and dust up to 3 km thick, cut by spiraling troughs and surrounded by vast sand seas.',
      facts: [{ k: 'Coordinates', v: '86.50°N · 0.00°E' }, { k: 'Diameter', v: '~1,100 km' }, { k: 'Ice', v: 'Up to 3 km thick' }],
      keywords: 'planum boreum north pole polar ice cap arctic'
    }
  ];
})();
