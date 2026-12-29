'use strict';
/* Every step: what Jumbo says, where he stands, and how long he takes.
   room: 0 bedroom, 1 bathroom, 2 kitchen, 3 hall. x, y: where he stands in it. cam: what the picture is centred on.
   secs: how long Jumbo takes; the tick turns green when he has finished, so nobody can tap through the morning in ten seconds.
   mins: how long a child may take before Jumbo asks again.
   looks: [what changes, his pose], one for each part of the step; the last one is "finished" and stays for the steps after it, unless after: says otherwise.
          'x' puts something on, '-x' takes it away, '=a b' changes his clothes into a and b.
   silly: once a morning one step goes wrong first, and the child puts it right. */
const STEPS = {
  wee: { name: 'Go to the toilet', room: 1, x: 131, y: -62, cam: 196, secs: 30, mins: 3,
    go: "Let's go to the toilet.", ta: "I've been to the toilet. Have you?", ask: ['Have you been to the toilet?', "Toilet time. Off you go!"],
    looks: [['', 'sit'], ['', 'sit'], ['', 'sit arms-up up']], silly: ['roll', 'sit arms-up oh', 'Oh no! The toilet roll is stuck on my trunk!'] },
  hands: { name: 'Wash your hands', room: 1, x: 380, y: -30, cam: 392, secs: 20, mins: 2,
    go: "Let's wash our hands. Lots of bubbles!", ta: 'My hands are clean. Are yours?', ask: ['Are your hands nice and clean?', "Don't forget to wash your hands. Use soap!"],
    looks: [['water suds', 'in-front'], ['water suds sinkfoam', 'in-front'], ['', 'arms-up up']], silly: ['beard suds sinkfoam', 'arms-up oh', "Look at me! I've got a bubble beard!"] },
  face: { name: 'Wash your face', room: 1, x: 380, y: -30, cam: 392, secs: 20, mins: 2,
    go: "Let's wash our faces. Cheeks, nose and chin.", ta: 'My face is clean. Is yours?', ask: ['Is your face nice and clean?', "Don't forget to wash your face."],
    looks: [['mud flannel water', 'at-cheek'], ['flannel water', 'at-cheek'], ['', 'up arms-up']], silly: ['mud flannelhat', 'oh', 'Oh no! My flannel is on my head!'] },
  eat: { name: 'Eat your breakfast', room: 2, x: 376, y: -6, cam: 376, secs: 90, mins: 12,
    go: "Breakfast time! Sit down and eat up. I'll have mine too.", ta: "Yum! I've eaten it all up. Have you finished?", ask: ['Have you finished your breakfast?', "Eat up, then tap the tick when you're done."],
    looks: [['spoon', 'at-mouth'], ['spoon -milk', 'at-mouth'], ['-milk -cereal', 'up arms-up']], silly: ['bowlhat -cereal', 'arms-up oh', 'Oh no! My breakfast is on my head!'] },
  dress: { name: 'Get dressed', room: 0, x: 543, y: 0, cam: 524, secs: 60, mins: 6,
    go: "Let's get dressed. Pants first!", ta: "Ta-da! I'm dressed. Are you?", ask: ['Are you dressed yet?', 'Keep going! Have you got your clothes on?'],
    looks: [['=pants', ''], ['=trousers', ''], ['=trousers jumper', 'up arms-up']], silly: ['=pjtop pjlegs panthat', 'arms-up oh', 'Oh no! My pants are on my head!'] },
  hair: { name: 'Brush your hair', room: 0, x: 543, y: 0, cam: 524, secs: 20, mins: 2,
    go: "Let's brush our hair.", ta: 'My hair is neat. Is yours?', ask: ['Is your hair nice and neat?', "Don't forget to brush your hair."],
    looks: [['hairbrush messy -neat', 'up'], ['hairbrush messy -neat', 'up'], ['neat -messy', 'up arms-up']] },
  teeth: { name: 'Brush your teeth', room: 1, x: 380, y: -30, cam: 436, secs: 120, mins: 4,
    go: "Let's brush our teeth. A grown-up can help with the toothpaste.", ta: "All done! Spit it out. You don't need to rinse.", ask: ['Have you brushed your teeth?', "Don't forget your teeth. Top and bottom!"],
    says: ['Top teeth first. Round and round.', 'Now the bottom teeth.', 'Now the teeth right at the back.', 'Now the front teeth. Big smile!'],
    looks: [['brush foam chart', 'at-mouth'], ['brush foam chart', 'at-mouth'], ['brush foam chart', 'at-mouth'], ['brush foam chart', 'at-mouth'], ['', 'up arms-up']], silly: ['brush', 'at-ear oh', "Oops! That's not my mouth, that's my ear!"] },
  bag: { name: 'Get your bag ready', room: 3, x: 196, y: 0, cam: 216, secs: 20, mins: 3,
    go: "Let's get our bags ready.", ta: 'My bag is on my back. Is yours ready?', ask: ['Is your bag ready?', "Don't forget your bag."],
    looks: [['bench packbook packbottle packlunch', ''], ['bench packlunch', ''], ['bag -hookbag', 'up arms-up']] },
  shoes: { name: 'Put your shoes on', room: 3, x: 209, y: 0, cam: 226, secs: 30, mins: 3,
    go: 'Shoes on! One foot, then the other.', ta: 'My shoes are on. Are yours?', ask: ['Have you got your shoes on?', "Shoes, please! We can't go out in our socks."],
    looks: [['shoesoff', ''], ['shoe1 -shoesoff shoeoff2', ''], ['shoes -shoesoff', 'up arms-up']], silly: ['handshoes -shoesoff', 'arms-up oh', 'Oh no! My shoes are on my hands!'] },
  coat: { name: 'Put your coat on', room: 3, x: 322, y: 0, cam: 330, secs: 20, mins: 2,
    go: 'Coat on! One arm, then the other.', ta: "I've got my coat on. Have you?", ask: ['Have you got your coat on?', 'Coat on, please. Nearly there!'],
    looks: [['', ''], ['coat -hookcoat', ''], ['coat hat -hookcoat', 'up arms-up']], silly: ['coat hat -hookcoat', 'arms-up oh blind', "Oh no! Who turned the lights off? My hat is too big!"] },
  tidy: { name: 'Tidy up your toys', room: 0, x: 524, y: 0, cam: 530, secs: 60, mins: 6,
    go: "Let's put the toys away. Everything goes back in its place.", ta: 'All my toys are in the box. Are yours put away?', ask: ['Have you put your toys away?', 'A few more toys, then you are done.'],
    looks: [['', ''], ['-toy2 -toy3', ''], ['toysin -toy1 -toy2 -toy3', 'up arms-up']] },
  bath: { name: 'Have a bath', room: 1, x: 593, y: -6, cam: 566, secs: 90, mins: 15,
    go: 'Bath time. Splish, splash.', ta: "I'm all clean. Are you?", ask: ['Are you all clean?', 'Time to get out and get dry.'],
    looks: [['= tubfoam', ''], ['= tubfoam beard', ''], ['= tubfoam', 'up arms-up']], after: '=pants' },
  pj: { name: 'Put your pyjamas on', room: 0, x: 543, y: 0, cam: 524, secs: 45, mins: 5,
    go: "Let's put our pyjamas on.", ta: "I'm in my pyjamas. Are you?", ask: ['Are you in your pyjamas?', 'Pyjamas on, please. Nearly time for a story.'],
    looks: [['=pants', ''], ['=pjlegs', ''], ['=pjtop pjlegs', 'arms-up up']] },
  book: { name: 'Choose a story', room: 0, x: 500, y: 0, cam: 528, secs: 12, mins: 3,
    go: "Let's choose a book for tonight.", ta: "I've got my book. Have you got yours?", ask: ['Have you chosen a book?', 'Pick a book, then into bed.'],
    looks: [['', ''], ['book', 'in-front'], ['book', 'in-front']], after: '' },
  own: { name: 'Something else', room: 3, x: 420, y: 0, cam: 420, secs: 15, mins: 4,
    go: '', ta: "I've done it. Have you?", ask: ['Have you done it yet?', "Don't forget!"],
    looks: [['card', 'in-front'], ['card', 'in-front'], ['', 'up arms-up']] },
};
const OFFER = {   // what a grown-up can pick from, in the usual order
  m: ['wee', 'hands', 'face', 'eat', 'teeth', 'dress', 'hair', 'bag', 'shoes', 'coat', 'own'],   // teeth before the uniform: no toothpaste on the jumper
  b: ['tidy', 'bath', 'hands', 'face', 'pj', 'hair', 'teeth', 'wee', 'book', 'own'],
};
const PRAISE = ['Well done!', 'Brilliant!', 'Lovely!', 'You did it!', 'Super!', 'Good work!'];
const HUSH = ['Well done.', 'Lovely.', 'Good.', 'Thank you.'];
const EARLY = ["Wait for me! I'm not finished yet.", 'Nearly done. Wait for me!'];
