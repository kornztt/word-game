// LETTERLINK — word bank + puzzle generator (written fresh for this game).
//
// A puzzle is five words with one blank each. The same letter fills every
// blank. The generator draws five words that share a letter, blanks one
// occurrence of it in each, then proves the set is fair: exactly one letter
// completes all five, and at least one decoy letter completes four of five.
// All checks run against this same word list, so a set is never unfair.

export const WORDS = [
  // A–D
  'ABLE','ACID','AGED','ALSO','AREA','ARMY','AWAY','BABY','BACK','BAKE','BALL','BAND','BANK','BARE','BARK','BARN','BASE','BATH','BEAM','BEAN','BEAR','BEAT','BEEF','BEEN','BEER','BELL','BELT','BEND','BENT','BEST','BIKE','BILL','BIRD','BITE','BLOW','BLUE','BOAT','BODY','BOIL','BOLD','BOLT','BOND','BONE','BOOK','BOOM','BOOT','BORN','BOSS','BOTH','BOWL','BULK','BURN','BUSH','BUSY','CAKE','CALL','CALM','CAME','CAMP','CANE','CAPE','CARD','CARE','CART','CASE','CASH','CAST','CAVE','CELL','CHAP','CHAR','CHAT','CHEAP','CHECK','CHEF','CHEW','CHIN','CHIP','CHOP','CITE','CITY','CLAD','CLAM','CLAN','CLAP','CLAW','CLAY','CLIP','CLUB','CLUE','COAL','COAT','CODE','COIL','COIN','COLD','COLT','COME','COOK','COOL','COPE','COPY','CORD','CORE','CORK','CORN','COST','COZY','CRAB','CREW','CRIB','CROP','CROW','CUBE','CUFF','CULL','CULT','CUP','CURB','CURE','CURL','CUTE','DAMP','DARE','DARK','DART','DASH','DATA','DATE','DAWN','DEAD','DEAF','DEAL','DEAR','DEBT','DECK','DEED','DEEM','DEEP','DEER','DEMO','DEN','DENT','DENY','DESK','DIAL','DICE','DIED','DIET','DIG','DIM','DINE','DING','DIP','DIRT','DISH','DIVE','DOCK','DOES','DOG','DOLL','DOME','DONE','DOOR','DOSE','DOVE','DOWN','DRAG','DRAW','DREW','DRIP','DROP','DRUM','DUCK','DUDE','DUE','DULL','DUMP','DUNE','DUSK','DUST','DUTY',
  // E–L
  'EACH','EAGER','EAGLE','EAR','EARLY','EARN','EARTH','EASE','EAST','EASY','EAT','EDGE','EDIT','EEL','EGG','EGO','EIGHT','ELBOW','ELDER','ELECT','ELF','ELITE','ELK','ELM','ELSE','EMIT','END','ENEMY','ENJOY','ENOUGH','ENTER','ENTRY','ENVY','EPIC','ERA','ERROR','ESSAY','EVEN','EVER','EVERY','EVIL','EXACT','EXAM','EXCEL','EXCEPT','EXCITE','EXCUSE','EXIT','EXPECT','EXPERT','EXPLAIN','EXPORT','EXPOSE','EXPRESS','EXTEND','EXTRA','EYE','FACE','FACT','FAIL','FAIR','FAITH','FALL','FALSE','FAME','FAMILY','FAMOUS','FAN','FANCY','FAR','FARM','FAST','FAT','FATE','FATHER','FAULT','FAVOR','FEAR','FEAST','FEATHER','FEATURE','FEE','FEED','FEEL','FELLOW','FENCE','FEVER','FEW','FIELD','FIERCE','FIGHT','FIGURE','FILE','FILL','FILM','FINAL','FINANCE','FIND','FINE','FINGER','FINISH','FIRE','FIRM','FIRST','FISH','FIT','FIX','FLAG','FLAME','FLASH','FLAT','FLAVOR','FLEE','FLEET','FLESH','FLIGHT','FLOAT','FLOOD','FLOOR','FLOUR','FLOW','FLOWER','FLU','FLUID','FLY','FOCUS','FOG','FOLD','FOLK','FOLLOW','FOND','FOOD','FOOL','FOOT','FORCE','FOREST','FORGET','FORK','FORM','FORMER','FORTH','FORTUNE','FORWARD','FOUND','FRAME','FREE','FREEZE','FRESH','FRIEND','FROM','FRONT','FROST','FRUIT','FUEL','FULL','FUN','FUND','FUNNY','FUR','FUTURE','GAIN','GAME','GAP','GARDEN','GAS','GATE','GATHER','GAVE','GEAR','GEM','GENDER','GENE','GENERAL','GENTLE','GET','GHOST','GIANT','GIFT','GIRL','GIVE','GLAD','GLASS','GLIDE','GLOBAL','GLORY','GLOVE','GLOW','GLUE','GO','GOAL','GOAT','GOD','GOLD','GOLF','GONE','GOOD','GOT','GRAB','GRACE','GRADE','GRAIN','GRAND','GRANT','GRAPE','GRAPH','GRASP','GRASS','GRATEFUL','GRAY','GREAT','GREEN','GREET','GREY','GRID','GRIEF','GRIN','GRIP','GROUND','GROUP','GROW','GROWTH','GUARD','GUESS','GUEST','GUIDE','GUILT','GUITAR','GUN','GUY','HABIT','HAIR','HALF','HALL','HAND','HANDLE','HANG','HAPPEN','HAPPY','HARD','HARM','HARVEST','HAT','HATE','HAVE','HAWK','HAY','HEAD','HEAL','HEALTH','HEAR','HEART','HEAT','HEAVEN','HEAVY','HEEL','HEIGHT','HELD','HELL','HELLO','HELP','HEN','HER','HERB','HERE','HERO','HERS','HEY','HIDDEN','HIGH','HIKE','HILL','HINT','HIP','HIRE','HIS','HISTORY','HIT','HOBBY','HOLD','HOLE','HOLIDAY','HOLLOW','HOLY','HOME','HONEST','HONEY','HONOR','HOOK','HOPE','HORIZON','HORN','HORSE','HOSE','HOSPITAL','HOST','HOT','HOTEL','HOUR','HOUSE','HOW','HUGE','HUMAN','HUMOR','HUNT','HURRY','HURT','HUSBAND','ICE','IDEA','IDEAL','IDLE','IF','IGNORE','ILL','IMAGE','IMAGINE','IMPACT','IMPLY','IMPORT','IMPROVE','IN','INCH','INCLUDE','INCOME','INDEED','INDEX','INDOOR','INFANT','INFO','INJURY','INNER','INPUT','INSECT','INSIDE','INSIGHT','INSIST','INSPIRE','INSTALL','INSTANT','INSTEAD','INSULT','INTACT','INTAKE','INTEND','INTENSE','INTENT','INTEREST','INTERNAL','INTERNET','INTO','INTRODUCE','INVENT','INVEST','INVITE','INVOLVE','IRON','ISLAND','ISSUE','IT','ITEM','ITSELF','JACKET','JAM','JAR','JAW','JAZZ','JEANS','JET','JEWEL','JOB','JOIN','JOINT','JOKE','JOURNAL','JOURNEY','JOY','JUDGE','JUICE','JUMP','JUNGLE','JUNIOR','JUST','KEEN','KEEP','KEY','KICK','KID','KILL','KIND','KING','KISS','KIT','KITCHEN','KNEE','KNIFE','KNOCK','KNOW','LAB','LABEL','LABOR','LACK','LADDER','LADY','LAKE','LAMP','LAND','LANE','LANGUAGE','LAP','LARGE','LAST','LATE','LAUGH','LAW','LAWN','LAYER','LAZY','LEAD','LEAF','LEAGUE','LEAN','LEARN','LEAST','LEATHER','LEAVE','LECTURE','LEFT','LEG','LEGAL','LEMON','LEND','LENGTH','LENS','LESS','LESSON','LET','LETTER','LEVEL','LIAR','LIBERTY','LIBRARY','LID','LIE','LIFE','LIFT','LIGHT','LIKE','LIKELY','LIMB','LIMIT','LINE','LINK','LION','LIP','LIQUID','LIST','LISTEN','LITTLE','LIVE','LOAD','LOAN','LOCAL','LOCATE','LOCK','LOG','LONE','LONG','LOOK','LOOSE','LORD','LOSE','LOSS','LOST','LOT','LOUD','LOVE','LOW','LUCK','LUNCH','LUNG',
  // M–Z
  'MACHINE','MAD','MADE','MAGIC','MAIL','MAIN','MAJOR','MAKE','MALE','MALL','MAN','MANAGE','MANNER','MANUAL','MANY','MAP','MARK','MARKET','MARRIAGE','MARRIED','MARRY','MASK','MASS','MASTER','MATCH','MATE','MATH','MATTER','MAY','MAYBE','MAYOR','MEAL','MEAN','MEANT','MEASURE','MEAT','MEDIA','MEET','MEMBER','MEMORY','MENTAL','MENTION','MENU','MERE','MESS','METAL','METER','METHOD','MIDDLE','MIGHT','MILE','MILK','MILL','MIND','MINE','MINOR','MINUTE','MIRROR','MISS','MISSION','MISTAKE','MIX','MODE','MODEL','MODERN','MODEST','MOM','MOMENT','MONEY','MONITOR','MONTH','MOOD','MOON','MORAL','MORE','MORNING','MOST','MOTHER','MOTION','MOTOR','MOUNT','MOUSE','MOUTH','MOVE','MOVIE','MUCH','MURDER','MUSCLE','MUSEUM','MUSIC','MUST','MY','MYSELF','NAIL','NAME','NARROW','NATION','NATIVE','NATURAL','NATURE','NEAR','NEARLY','NEAT','NECK','NEED','NEEDLE','NEGATIVE','NEIGHBOR','NEITHER','NERVE','NEST','NET','NETWORK','NEVER','NEW','NEWS','NEXT','NICE','NIGHT','NO','NOBLE','NOBODY','NOD','NOISE','NONE','NOON','NOR','NORMAL','NORTH','NOSE','NOTE','NOTHING','NOTICE','NOTION','NOVEL','NOW','NUMBER','NURSE','NUT','OAK','OBEY','OBJECT','OBSERVE','OBTAIN','OBVIOUS','OCCASION','OCEAN','ODD','OF','OFF','OFFER','OFFICE','OFFICER','OFTEN','OH','OIL','OLD','ON','ONCE','ONE','ONLY','ONTO','OPEN','OPERA','OPINION','OPPOSE','OPTION','OR','ORAL','ORANGE','ORDER','ORGAN','ORIGIN','OTHER','OUGHT','OUR','OUT','OUTCOME','OUTER','OUTPUT','OUTSIDE','OVEN','OVER','OWE','OWN','OWNER','PACE','PACK','PAGE','PAIN','PAINT','PAIR','PALACE','PALE','PAN','PANEL','PANIC','PAPER','PARADE','PARENT','PARK','PART','PARTY','PASS','PAST','PATH','PATIENT','PATTERN','PAUSE','PAY','PEACE','PEACH','PEAK','PEANUT','PEAR','PEN','PENCIL','PEOPLE','PEPPER','PER','PERFECT','PERFORM','PERHAPS','PERIOD','PERMIT','PERSON','PET','PHASE','PHONE','PHOTO','PHRASE','PIANO','PICK','PICTURE','PIECE','PIG','PILE','PILOT','PIN','PINK','PIPE','PITCH','PITY','PLACE','PLAIN','PLAN','PLANE','PLANET','PLANT','PLASTIC','PLATE','PLAY','PLEASE','PLENTY','PLOT','PLUS','POCKET','POEM','POET','POINT','POLE','POLICE','POLICY','POLITE','POND','POOL','POOR','POP','POPULAR','PORT','POSE','POSITION','POSITIVE','POSSIBLE','POST','POT','POTATO','POUND','POUR','POWDER','POWER','PRAISE','PRAY','PRECISE','PREDICT','PREFER','PREPARE','PRESENT','PRESS','PRESSURE','PRETTY','PREVENT','PRICE','PRIDE','PRIEST','PRIMARY','PRIME','PRINCE','PRINT','PRIOR','PRISON','PRIVATE','PRIZE','PROBLEM','PROCEED','PROCESS','PRODUCE','PRODUCT','PROFILE','PROFIT','PROGRAM','PROJECT','PROMISE','PROMPT','PROOF','PROPER','PROPOSE','PROTECT','PROUD','PROVE','PROVIDE','PUBLIC','PULL','PULSE','PUMP','PUNCH','PUPIL','PURE','PURPLE','PURPOSE','PUSH','PUT','QUALITY','QUARTER','QUEEN','QUESTION','QUICK','QUIET','QUITE','QUOTE','RACE','RADIO','RAIL','RAIN','RAISE','RANGE','RANK','RAPID','RARE','RATE','RATHER','RAW','REACH','READ','READY','REAL','REALLY','REASON','REBEL','RECEIVE','RECENT','RECIPE','RECORD','RED','REDUCE','REFER','REFLECT','REFORM','REFUSE','REGARD','REGION','REGRET','REGULAR','RELATE','RELAX','RELEASE','RELIEF','RELY','REMAIN','REMARK','REMEDY','REMEMBER','REMIND','REMOTE','REMOVE','RENT','REPAIR','REPEAT','REPLACE','REPLY','REPORT','REQUEST','REQUIRE','RESCUE','RESEARCH','RESERVE','RESIST','RESOLVE','RESORT','RESOURCE','RESPECT','RESPOND','REST','RESULT','RETIRE','RETURN','REVEAL','REVENUE','REVIEW','REWARD','RICE','RICH','RIDE','RIGHT','RING','RISE','RISK','RIVER','ROAD','ROCK','ROLE','ROLL','ROOF','ROOM','ROOT','ROPE','ROSE','ROUGH','ROUND','ROUTE','ROW','ROYAL','RUB','RUDE','RUG','RULE','RUN','RURAL','RUSH','SAD','SAFE','SAIL','SALAD','SALE','SALT','SAME','SAMPLE','SAND','SAVE','SAY','SCALE','SCAN','SCARE','SCENE','SCHOOL','SCIENCE','SCOPE','SCORE','SCOUT','SCRAP','SCREEN','SCREW','SEA','SEAL','SEARCH','SEASON','SEAT','SECOND','SECRET','SECTION','SECURE','SEE','SEED','SEEK','SEEM','SELECT','SELL','SEND','SENIOR','SENSE','SENT','SEPARATE','SERIES','SERIOUS','SERVE','SET','SETTLE','SEVEN','SEVERAL','SEX','SHADE','SHAKE','SHALL','SHAME','SHAPE','SHARE','SHARP','SHE','SHEEP','SHEET','SHELF','SHELL','SHIFT','SHINE','SHIP','SHIRT','SHOCK','SHOE','SHOOT','SHOP','SHORE','SHORT','SHOT','SHOULD','SHOUT','SHOW','SHUT','SHY','SICK','SIDE','SIGH','SIGHT','SIGN','SIGNAL','SILENCE','SILK','SILLY','SILVER','SIMILAR','SIMPLE','SINCE','SING','SINGLE','SINK','SIR','SISTER','SIT','SITE','SIX','SIZE','SKILL','SKIN','SKIRT','SKY','SLEEP','SLICE','SLIDE','SLIGHT','SLIM','SLIP','SLOPE','SLOW','SMALL','SMART','SMELL','SMILE','SMOKE','SMOOTH','SNAKE','SNAP','SNOW','SO','SOAP','SOCCER','SOCIAL','SOCK','SODA','SOFA','SOFT','SOIL','SOLAR','SOLD','SOLDIER','SOLID','SOLVE','SOME','SON','SONG','SOON','SORRY','SORT','SOUL','SOUND','SOUP','SOURCE','SOUTH','SPACE','SPARE','SPEAK','SPECIAL','SPEECH','SPEED','SPELL','SPEND','SPHERE','SPIN','SPIRIT','SPLIT','SPOIL','SPOKE','SPORT','SPOT','SPRAY','SPREAD','SPRING','SQUARE','STABLE','STAFF','STAGE','STAIR','STAND','STAR','START','STATE','STATION','STAY','STEADY','STEAK','STEAL','STEAM','STEEL','STEEP','STEM','STEP','STICK','STILL','STING','STIR','STOCK','STOMACH','STONE','STOOD','STOP','STORE','STORM','STORY','STOVE','STRAIGHT','STRANGE','STRAW','STREAM','STREET','STRESS','STRETCH','STRICT','STRIKE','STRING','STRIP','STROKE','STRONG','STUDENT','STUDIO','STUDY','STUFF','STUPID','STYLE','SUBJECT','SUBMIT','SUCH','SUDDEN','SUFFER','SUGAR','SUIT','SUM','SUMMER','SUN','SUPER','SUPPLY','SUPPORT','SUPPOSE','SURE','SURFACE','SURPRISE','SURROUND','SURVEY','SURVIVE','SUSPECT','SWAP','SWEAR','SWEEP','SWEET','SWIM','SWING','SWITCH','SYMBOL','SYSTEM','TABLE','TAIL','TAKE','TALE','TALK','TALL','TANK','TAP','TAPE','TARGET','TASK','TASTE','TAX','TEA','TEACH','TEAM','TEAR','TELL','TEN','TEND','TENNIS','TENT','TERM','TEST','TEXT','THAN','THANK','THAT','THE','THEIR','THEM','THEN','THEORY','THERE','THESE','THEY','THICK','THIN','THING','THINK','THIRD','THIS','THOSE','THOUGH','THOUGHT','THOUSAND','THREAT','THREE','THROAT','THROUGH','THROW','THUMB','THUS','TICKET','TIE','TIGHT','TIME','TIN','TINY','TIP','TIRED','TITLE','TO','TOAST','TODAY','TOE','TOGETHER','TOILET','TOKEN','TOLD','TOMATO','TOMORROW','TON','TONE','TONGUE','TONIGHT','TOO','TOOL','TOOTH','TOP','TOPIC','TOTAL','TOUCH','TOUGH','TOUR','TOWARD','TOWEL','TOWER','TOWN','TOY','TRACE','TRACK','TRADE','TRAFFIC','TRAIL','TRAIN','TRANSFER','TRAP','TRAVEL','TRAY','TREAD','TREAT','TREE','TREND','TRIAL','TRIBE','TRICK','TRIP','TROOP','TROUBLE','TRUCK','TRUE','TRUNK','TRUST','TRUTH','TRY','TUBE','TUNE','TURN','TWICE','TWIN','TWO','TYPE','TYPICAL','UGLY','UNABLE','UNCLE','UNDER','UNDO','UNFAIR','UNFOLD','UNIFORM','UNION','UNIT','UNITED','UNIVERSE','UNKNOWN','UNLESS','UNTIL','UPON','UPPER','UPSET','URBAN','URGE','US','USE','USED','USEFUL','USER','USUAL','VALID','VALUE','VAN','VARY','VAST','VEHICLE','VENTURE','VERB','VERY','VIA','VICTIM','VIDEO','VIEW','VILLAGE','VISIT','VISUAL','VITAL','VOICE','VOLUME','VOTE','WAIT','WAKE','WALK','WALL','WANT','WAR','WARM','WARN','WASH','WASTE','WATCH','WATER','WAVE','WAY','WE','WEAK','WEALTH','WEAPON','WEAR','WEATHER','WEAVE','WEB','WEDDING','WEEK','WEIGH','WEIRD','WELCOME','WELL','WEST','WET','WHALE','WHAT','WHEAT','WHEEL','WHEN','WHERE','WHICH','WHILE','WHISPER','WHITE','WHO','WHOLE','WHOM','WHOSE','WHY','WIDE','WIFE','WILD','WILL','WIN','WIND','WINDOW','WINE','WING','WINNER','WINTER','WIPE','WIRE','WISE','WISH','WITH','WITHIN','WITHOUT','WITNESS','WOLF','WOMAN','WONDER','WOOD','WOOL','WORD','WORK','WORLD','WORRY','WORTH','WOULD','WOUND','WRAP','WRIST','WRITE','WRONG','YARD','YEAR','YELL','YELLOW','YES','YET','YIELD','YOU','YOUNG','YOUR','YOUTH','ZERO','ZONE',
];

const WORD_SET = new Set(WORDS);
// Letters weighted toward the ones with many words, so sets are findable.
const LETTER_POOL = 'AAAAAAAAAAAEEEEEEEEEEIIIIIIOOOOOOUUUUTTTTTTTTNNNNNNSSSSSSRRRRRRHHHHHLLLLDDDDCCCUUMMPPFFGGYYWWBBVVKKJXQZ';

/** Deterministic RNG (mulberry32). Same seed, same puzzles. */
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickFrom(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

/** How many of the five patterns `letter` completes. */
export function fitsCount(letter, patterns) {
  let n = 0;
  for (const p of patterns) {
    const word = p.text.slice(0, p.blank) + letter + p.text.slice(p.blank + 1);
    if (WORD_SET.has(word)) n++;
  }
  return n;
}

/**
 * Build one puzzle: five words sharing exactly one letter, with at least one
 * decoy letter that fits four of five. Construction, not luck: pick the
 * answer A and a decoy D first, take four "pair words" that admit BOTH A and
 * D in the blank spot, plus one "key word" that admits A but not D. Then
 * verify the whole set against all 26 letters before accepting it.
 * Returns { patterns: [{text, blank}], answer, decoys: [{letter, fits}],
 * keyIndex } — keyIndex is the row whose word admits the answer but not
 * the decoy: the "key word" that rules the decoy out.
 * `text` holds the word with the answer letter blanked out as '_'.
 */
export function buildPuzzle(rng, usedWords) {
  for (let attempt = 0; attempt < 300; attempt++) {
    const answer = pickFrom(rng, LETTER_POOL);
    const decoy = pickFrom(rng, LETTER_POOL);
    if (decoy === answer) continue;
    const pairs = [];
    const keys = [];
    for (const w of WORDS) {
      if (w.length < 4 || w.length > 6 || usedWords.has(w)) continue;
      const spots = [];
      for (let i = 0; i < w.length; i++) if (w[i] === answer) spots.push(i);
      if (!spots.length) continue;
      const p = spots[Math.floor(rng() * spots.length)];
      const swapped = w.slice(0, p) + decoy + w.slice(p + 1);
      if (WORD_SET.has(swapped)) pairs.push({ word: w, blank: p });
      else keys.push({ word: w, blank: p });
    }
    if (pairs.length < 8 || keys.length < 4) continue;
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
    const chosen = [];
    const seenLengths = new Set();
    for (const cand of pairs) {
      if (chosen.length >= 4) break;
      if (seenLengths.has(cand.word.length) && chosen.length < 2) continue;
      seenLengths.add(cand.word.length);
      chosen.push(cand);
    }
    if (chosen.length < 4) continue;
    const key = keys.find((k) => !chosen.some((c) => c.word === k.word));
    if (!key) continue;
    const all = [...chosen, key];
    // Shuffle the five so the key word is not always last.
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    const keyIndex = all.indexOf(key);
    const patterns = all.map(({ word, blank }) => ({
      text: word.slice(0, blank) + '_' + word.slice(blank + 1),
      blank,
    }));
    // Fairness proof: exactly one letter fits all five; decoy fits four.
    let perfect = 0;
    const decoys = [];
    for (let c = 0; c < 26; c++) {
      const letter = String.fromCharCode(65 + c);
      if (letter === answer) continue;
      const n = fitsCount(letter, patterns);
      if (n === 5) { perfect++; break; }
      if (n === 4) decoys.push({ letter, fits: 4 });
    }
    if (perfect > 0 || decoys.length === 0) continue;
    if (fitsCount(answer, patterns) !== 5) continue;
    if (fitsCount(decoy, patterns) !== 4) continue;
    for (const { word } of all) usedWords.add(word);
    return { patterns, answer, decoys: decoys.slice(0, 3), keyIndex };
  }
  return null;
}

/** Ten puzzles for one game, all different words, from one seed. */
export function buildGamePuzzles(seed) {
  const rng = makeRng(seed);
  const usedWords = new Set();
  const puzzles = [];
  for (let i = 0; i < 10; i++) {
    const p = buildPuzzle(rng, usedWords);
    if (!p) break;
    puzzles.push(p);
  }
  return puzzles;
}
