// Who everyone is, and what gets said about them.
import { parse } from './chess.ts';

export interface Person {
  name: string;
  /** Said when they are taken. */
  falls: string;
}
const who = (name: string, falls: string): Person => ({ name, falls });

/** Everybody, by the square they start on. */
export const ROSTER: Record<number, Person> = Object.fromEntries(
  Object.entries({
    a1: who('Minas Tirith', 'Minas Tirith is taken. The beacons go out one after another.'),
    b1: who('Éowyn', 'Éowyn is thrown from the saddle. The Mark will not forget it.'),
    // Bishops never leave their colour. This one starts on a dark square and the other on a light one.
    c1: who('Gandalf the Grey', 'Gandalf the Grey falls. It has happened before, and it went badly for them later.'),
    d1: who('Galadriel', 'Galadriel goes into the West early. The light goes with her.'),
    e1: who('Aragorn', ''),
    f1: who('Gandalf the White', 'Gandalf the White is gone. You have used up the spare.'),
    g1: who('Éomer', 'Éomer is down. Somewhere behind you a horn stops.'),
    h1: who('Helm\'s Deep', 'Helm\'s Deep is breached. It was the drain again.'),
    a2: who('Lobelia Sackville-Baggins', 'Lobelia Sackville-Baggins is taken, still swinging the umbrella.'),
    b2: who('Rosie Cotton', 'Rosie Cotton is taken. Sam must not hear of this.'),
    c2: who('Merry', 'Merry is taken. He got his sword in first.'),
    d2: who('Frodo', 'Frodo is taken on the road.'),
    e2: who('Sam', 'Sam is taken. They kept the frying pan as evidence.'),
    f2: who('Pippin', 'Pippin is taken. He asked them about lunch.'),
    g2: who('Bilbo', 'Bilbo is taken, at one hundred and thirty-one, and complaining.'),
    h2: who('Fatty Bolger', 'Fatty Bolger is taken. He did say he would rather stay home.'),
    a8: who('Orthanc', 'Orthanc falls. The Ents were very thorough.'),
    b8: who('a fell beast', 'The fell beast comes down in one piece, and then in several.'),
    c8: who('Saruman', 'Saruman is finished. He was in the middle of a speech.'),
    d8: who('the Witch-king', 'The Witch-king is unmade. All over the field, the Nine lose their nerve.'),
    e8: who('Sauron', ''),
    f8: who('the Mouth of Sauron', 'The Mouth of Sauron is shut.'),
    g8: who('a fell beast', 'A fell beast hits the ground hard enough to crack it.'),
    h8: who('Barad-dûr', 'A tower of Barad-dûr goes down, and the Eye loses its perch.'),
    a7: who('Grishnákh', 'Grishnákh is gone. Nobody on either side is sorry.'),
    b7: who('Uglúk', 'Uglúk is down. The Uruk-hai argue about who is in charge.'),
    c7: who('Snaga', 'Snaga is dead. There are always more called Snaga.'),
    d7: who('Gothmog', 'Gothmog is down, mid-order.'),
    e7: who('Shagrat', 'Shagrat is gone, and so is the shirt he was holding.'),
    f7: who('Gorbag', 'Gorbag is down. Shagrat did warn him.'),
    g7: who('Lugdush', 'Lugdush is dead. He had one job.'),
    h7: who('Mauhúr', 'Mauhúr is dead. His lads came out of the woods too late.'),
  }).map(([s, p]) => [parse(s), p]),
);

/** Particular people meeting particular ends: [taker's home, taken's home] */
export const MEETINGS: Record<string, string> = {
  'b1 d8': 'The Witch-king had it on good authority that no living man could kill him. Nobody mentioned Éowyn.',
  'c2 d8': 'Merry gets the Witch-king behind the knee, and that is the end of him.',
  'g1 b8': 'Éomer takes the beast out of the air with one throw.',
  'c1 c8': 'Gandalf breaks Saruman\'s staff, politely.',
  'f1 c8': 'Gandalf the White takes Saruman, and his job.',
  'c1 f8': 'The Mouth of Sauron starts to negotiate. Gandalf does not.',
  'e1 f8': 'Aragorn ends the parley early.',
  'a2 c8': 'Lobelia Sackville-Baggins takes Saruman. He never should have moved into Bag End.',
  'e2 f7': 'Sam takes Gorbag with a frying pan.',
  'e2 e7': 'Sam takes Shagrat with a frying pan.',
  'f2 c8': 'Pippin takes Saruman. Treebeard is delighted.',
  'd8 a1': 'The Witch-king breaks the gate of Minas Tirith, as rehearsed.',
  'c8 h1': 'Saruman blows a hole in Helm\'s Deep.',
  'c8 c1': 'Saruman puts Gandalf the Grey on the roof.',
  'a7 c2': 'Grishnákh takes Merry, and goes through his pockets.',
  'b7 c2': 'Uglúk takes Merry. He is carrying him to Isengard.',
  'b7 f2': 'Uglúk takes Pippin. He is carrying him to Isengard.',
};

/** The road, one stage a rank. */
export const ROAD = [
  'The Shire', 'Bree', 'Rivendell', 'Moria', 'Lothlórien', 'The Dead Marshes', 'Cirith Ungol', 'Mount Doom',
];
/** Said when the one with the Ring gets to each. */
export const ROAD_NOTES: Record<number, (n: string) => string> = {
  2: (n) => `${n} reaches Rivendell. There is a council about it. It runs long.`,
  3: (n) => `${n} is in Moria. Do not touch anything.`,
  4: (n) => `${n} rests in Lothlórien.`,
  5: (n) => `${n} is in the Dead Marshes. Do not follow the lights.`,
  6: (n) => `${n} is on the stairs of Cirith Ungol. One more square.`,
};

/**
 * Anderssen against Kieseritzky, London, 21 June 1851. He gives away a bishop,
 * both rooks, and the queen, and mates with what is left.
 */
export const IMMORTAL: { san: string; note?: string; hold?: number }[] = [
  { san: 'e4', note: 'London, 21 June 1851. Adolf Anderssen has the West. Lionel Kieseritzky has Mordor. It is a friendly game between rounds.' },
  { san: 'e5' },
  { san: 'f4', note: 'The King\'s Gambit. Pippin is sent out alone.' },
  { san: 'exf4' }, { san: 'Bc4' },
  { san: 'Qh4+', note: 'The Witch-king comes straight for the king.' },
  { san: 'Kf1' }, { san: 'b5' }, { san: 'Bxb5' }, { san: 'Nf6' }, { san: 'Nf3' }, { san: 'Qh6' },
  { san: 'd3' }, { san: 'Nh5' }, { san: 'Nh4' }, { san: 'Qg5' }, { san: 'Nf5' }, { san: 'c6' },
  { san: 'g4' }, { san: 'Nf6' },
  { san: 'Rg1', note: 'Gandalf the White is under attack. Anderssen looks at him, and leaves him there.' },
  { san: 'cxb5', note: 'First gift: a wizard.' },
  { san: 'h4' }, { san: 'Qg6' }, { san: 'h5' }, { san: 'Qg5' }, { san: 'Qf3' },
  { san: 'Ng8', note: 'Mordor is well ahead, and nearly all of it is still in bed.' },
  { san: 'Bxf4' }, { san: 'Qf6' }, { san: 'Nc3' }, { san: 'Bc5' },
  { san: 'Nd5', note: 'Both towers are hanging now. The riders go forward anyway.' },
  { san: 'Qxb2' },
  { san: 'Bd6', note: 'Gandalf the Grey steps past the Enemy\'s front line and offers him Helm\'s Deep and Minas Tirith.', hold: 1.4 },
  { san: 'Bxg1', note: 'Second gift: Helm\'s Deep.' },
  { san: 'e5', note: 'One hobbit, one square. It cuts the Witch-king off from home.' },
  { san: 'Qxa1+', note: 'Third gift: Minas Tirith.' },
  { san: 'Ke2' }, { san: 'Na6' },
  { san: 'Nxg7+' }, { san: 'Kd8' },
  { san: 'Qf6+', note: 'Last gift: Galadriel herself.', hold: 1.6 },
  { san: 'Nxf6' },
  { san: 'Be7#', note: 'Both towers, a wizard, and the Lady are gone. Two riders and an old man in a grey hat are enough. Checkmate.', hold: 2 },
];

/** Said of whoever drops it in. By the square they set out from. */
export const FIRE: Record<string, string> = {
  a2: 'Lobelia Sackville-Baggins has destroyed the One Ring. The Shire will never hear the end of it.',
  b2: 'Rosie Cotton has destroyed the One Ring, and would like to know where Sam is.',
  c2: 'Merry has destroyed the One Ring. Pippin will be telling people it was both of them.',
  d2: 'Frodo has destroyed the One Ring. Ten fingers and everything.',
  e2: 'Sam has destroyed the One Ring. He carried it himself this time.',
  f2: 'Pippin has destroyed the One Ring. Gandalf has asked three times if it was on purpose.',
  g2: 'Bilbo has destroyed the One Ring, seventy-seven years later than he might have.',
  h2: 'Fatty Bolger has destroyed the One Ring. He was only meant to answer the door.',
};
