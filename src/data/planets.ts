
import { Planet } from '../models/planet.model';

export const PLANETS: Planet[] = [
  {
    name: 'Mercury',
    distanceAU: '0.39 AU',
    texture: 'https://www.solarsystemscope.com/images/textures/full/2k_makemake_fictional.jpg',
    color: '#E8927C',
    shadowColor: 'rgba(234, 205, 199, 0.6)',
    detailImage: 'https://i2.wp.com/www.astronomytrek.com/wp-content/uploads/2012/11/mercury-1.jpg?fit=678%2C381&ssl=1',
    description: 'The closest planet to the sun. It circles the sun faster than all the other planets, which is why Romans named it after their swift-footed messenger god.',
    facts: [
      { title: 'A year on Mercury is just 88 days long.', content: 'One solar day on Mercury lasts the equivalent of 176 Earth days while the sidereal day lasts 59 Earth days.' },
      { title: 'Smallest planet', content: 'Mercury is the smallest planet in the Solar System, just 4,879 Kilometres across its equator.' }
    ]
  },
  {
    name: 'Venus',
    distanceAU: '0.723 AU',
    texture: 'https://nasa3d.arc.nasa.gov/shared_assets/images/ven0aaa2/ven0aaa2-copy-428-321.jpg',
    color: '#b45d15',
    shadowColor: '#ffcb9c',
    detailImage: 'https://3c1703fe8d.site.internapcdn.net/newman/gfx/news/hires/2014/2-whatistheave.jpg',
    description: 'Named for the Roman goddess of love and beauty. In ancient times, Venus was often thought to be two different stars, the evening star and the morning star.',
    facts: [
      { title: 'Longer day than year', content: 'It takes 243 Earth days to rotate once on its axis, but only 225 Earth days to orbit the Sun.' },
      { title: 'Opposite rotation', content: 'Venus rotates in the opposite direction to most other planets (retrograde rotation).' }
    ]
  },
  {
    name: 'Earth',
    distanceAU: '1 AU',
    texture: 'https://img00.deviantart.net/04ef/i/2009/114/3/e/new_earth_texture_map_by_lightondesigns.jpg',
    color: '#26daaa',
    shadowColor: '#8cbaff',
    detailImage: 'https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg?auto=compress&cs=tinysrgb&h=350',
    description: 'Earth, our home. It is the only planet known to have an atmosphere containing free oxygen, oceans of liquid water on its surface, and, of course, life.',
    moons: [
       { name: 'Moon', top: -160, left: 800, scale: 0.45, texture: 'https://img2.cgtrader.com/items/702173/682fad2a11/92k-moon-color-map-3d-model.jpg' }
    ],
    facts: [
      { title: 'Slowing rotation', content: 'The Earth’s rotation is gradually slowing at approximately 17 milliseconds per hundred years.' },
      { title: 'Powerful magnetic field', content: 'Caused by the nickel-iron core and rapid rotation, protecting us from solar wind.' }
    ]
  },
  {
    name: 'Mars',
    distanceAU: '1.524 AU',
    texture: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/217233/mars_texture.jpg',
    color: '#e55f45',
    shadowColor: '#e86363',
    detailImage: 'https://1.bp.blogspot.com/-ou7Je3OVg6U/WYtxDqjNp_I/AAAAAAAACSQ/fsopS5VtFg4bmlv8hQNfiRYfJqTygCotQCLcBGAs/s2048/Martian%2Blandscape%2Bby%2BAmante%2BLombardi.jpg',
    description: 'Fourth planet from the Sun and the second smallest planet in the solar system. Named after the Roman god of war often described as the "Red Planet".',
    moons: [
       { name: 'Deimos', top: -100, left: 900, scale: 0.45, texture: 'https://www.jpl.nasa.gov/spaceimages/images/largesize/PIA07782_hires.jpg' },
       { name: 'Phobos', top: -160, left: 100, scale: 0.5, texture: 'https://www.jpl.nasa.gov/spaceimages/images/largesize/PIA07782_hires.jpg' }
    ],
    facts: [
      { title: 'Tallest mountain', content: 'Olympus Mons is 21km high and 600km in diameter, the largest volcano in the solar system.' },
      { title: 'Same landmass', content: 'Mars and Earth have approximately the same landmass despite Mars being smaller, as Earth is mostly water.' }
    ]
  },
  {
    name: 'Jupiter',
    distanceAU: '5.203 AU',
    texture: 'https://www.jpl.nasa.gov/spaceimages/images/largesize/PIA07782_hires.jpg',
    color: 'orange',
    shadowColor: 'rgba(234, 205, 199, 0.6)',
    detailImage: 'http://hanaleikauaivacation.com/wp-content/uploads/parser/jupiter-landscape-1.jpg',
    description: 'Jupiter is the largest planet in the solar system. Fittingly, it was named after the king of the gods in Roman mythology.',
    moons: [
      { name: 'Io', top: -100, left: 100, scale: 0.4, texture: 'http://stevealbers.net/albers/sos/jupiter/io/io_rgb_cyl.jpg' },
      { name: 'Europa', top: -210, left: 400, scale: 0.45, texture: 'http://i.imgur.com/ZZBiHOH.jpg' },
      { name: 'Ganymede', top: -70, left: 900, scale: 0.4, texture: 'https://vignette.wikia.nocookie.net/planet-texture-maps/images/1/14/Ganymede.jpg/revision/latest?cb=20180104001948' }
    ],
    facts: [
      { title: 'Shortest day', content: 'Jupiter turns on its axis once every 9 hours and 55 minutes.' },
      { title: 'Great Red Spot', content: 'A giant storm bigger than Earth that has raged for hundreds of years.' }
    ]
  },
  {
    name: 'Saturn',
    distanceAU: '9.539 AU',
    texture: 'https://www.solarsystemscope.com/images/textures/full/2k_saturn.jpg',
    color: '#b29d81',
    shadowColor: 'rgba(234, 205, 199, 0.6)',
    detailImage: 'http://ak0.picdn.net/shutterstock/videos/4049260/thumb/1.jpg',
    description: 'Saturn is the sixth planet from the sun and the second largest planet in the solar system. Famous for its extraordinary ring system.',
    rings: true,
    moons: [
      { name: 'Titan', top: -100, left: 100, scale: 0.4, texture: 'https://pre00.deviantart.net/bea3/th/pre/i/2017/057/7/f/titan_texture_map_8k_by_fargetanik-db0f8m0.png' },
      { name: 'Dione', top: -210, left: 400, scale: 0.45, texture: 'https://www.jpl.nasa.gov/spaceimages/images/wallpaper/PIA12577-640x350.jpg' },
      { name: 'Enceladus', top: -70, left: 900, scale: 0.4, texture: 'https://img.purch.com/w/660/aHR0cDovL3d3dy5zcGFjZS5jb20vaW1hZ2VzL2kvMDAwLzA0NC8yMzkvb3JpZ2luYWwvZW5jZWxhZHVzLW1hcC1jYXNzaW5pLmpwZw==' }
    ],
    facts: [
      { title: 'Flattest planet', content: 'Its polar diameter is 90% of its equatorial diameter due to low density and fast rotation.' },
      { title: 'Visible rings', content: 'Saturn\'s rings are the most extensive and visible in the solar system.' }
    ]
  },
  {
    name: 'Uranus',
    distanceAU: '19.18 AU',
    texture: 'https://img00.deviantart.net/957c/i/2017/165/4/9/uranus_texture_map_by_jcpag2010-db7yjwb.png',
    color: '#8dcdd8',
    shadowColor: 'rgba(127, 188, 171, 0.6)',
    detailImage: 'http://www.cosmosup.com/wp-content/uploads/2016/02/Uranus-Facts-About-the-Planet-Uranus-700x325.jpg',
    description: 'The first planet to be discovered by scientists. The planet is notable for its dramatic tilt, which causes its axis to point nearly directly at the sun.',
    moons: [
       { name: 'Miranda', top: -100, left: 100, scale: 0.4, texture: 'http://celestia.simulatorlabbs.com/CelSL/textures/medres/miranda.jpg' },
       { name: 'Ariel', top: -210, left: 400, scale: 0.45, texture: 'http://celestia.freedoors.org/Celestia-Doors/textures/medres/ariel.jpg' },
       { name: 'Umbriel', top: -70, left: 900, scale: 0.4, texture: 'http://celestia.freedoors.org/Celestia-Doors/textures/medres/titania.jpg' }
    ],
    facts: [
      { title: 'Rolling planet', content: 'Uranus rotates on its side with an axial tilt of 98 degrees.' },
      { title: 'Ice Giant', content: 'Composed mostly of fluids: water, methane, and ammonia above a rocky core.' }
    ]
  },
  {
    name: 'Neptune',
    distanceAU: '30.06 AU',
    texture: 'https://www.solarsystemscope.com/images/textures/full/2k_neptune.jpg',
    color: '#4f83e2',
    shadowColor: '#2d4153',
    detailImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy8Dd14tbXAzh1iz-EJl9tulRwH7Bb-SxX6sXpKFDbqb-NKwpE',
    description: 'Neptune is the eighth planet from the sun. It was the first planet to get its existence predicted by mathematical calculations before it was seen.',
    moons: [
       { name: 'Triton', top: -100, left: 100, scale: 0.4, texture: 'https://img00.deviantart.net/b934/i/2016/198/b/0/triton_texture_map_14k_by_fargetanik-daac9tm.png' },
       { name: 'Proteus', top: -210, left: 400, scale: 0.45, texture: 'http://2.bp.blogspot.com/-NrsDNbSk8TU/VKmLHdOgw0I/AAAAAAAAHvY/dod1Kqv2Ta8/s1600/NereidTxt2.jpg' },
       { name: 'Nereid', top: -70, left: 900, scale: 0.4, texture: 'http://4.bp.blo.gspot.com/-3eyaVs4az74/VKmMpLo6FYI/AAAAAAAAHvs/zK5NTllQYnk/s1600/NereidTxt.jpg' }
    ],
    facts: [
      { title: 'Fast winds', content: 'Neptune has the strongest winds in the solar system, reaching 2,100 km/h.' },
      { title: 'Blue color', content: 'Methane in the upper atmosphere absorbs red light, giving Neptune its blue hue.' }
    ]
  },
  {
    name: 'Pluto',
    distanceAU: '39.5 AU',
    texture: 'https://pre00.deviantart.net/4677/th/pre/f/2015/314/4/e/pluto_map__2015_nov_10__by_snowfall_the_cat-d918tlb.png',
    color: '#FF8732',
    shadowColor: '#2d4153',
    detailImage: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/217233/asd.jpeg',
    description: 'Pluto, once considered the ninth planet, is now the largest known dwarf planet in the solar system and a member of the Kuiper Belt.',
    facts: [
      { title: 'Reclassified', content: 'In 2006, Pluto was reclassified as a dwarf planet by the IAU.' },
      { title: 'Five moons', content: 'Pluto has five known moons: Charon, Styx, Nix, Kerberos, and Hydra.' }
    ]
  }
];
