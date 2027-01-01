/* Hawaii Arcade: game 25, the Quiz. Quiz Bot writes 5 new questions every time, and Judge Bot marks the answers. */
/* [question, answers that are right (split by |), close or half-right answers (split by |)] */
const list=(t,s)=>s.trim().split('\n').map(l=>{const[a,b,c]=l.split(';').map(x=>x.trim());return[t.replace('#',a),b,c||'']});
const QUIZ={
History:[...list('In which year did this happen? #',`
The first people walked on the Moon;1969
World War II ended;1945
World War I began;1914
The Berlin Wall opened;1989
The Titanic sank;1912
The American Declaration of Independence was adopted;1776
The French Revolution began;1789
Columbus first reached the Americas;1492
Hawaii became a US state;1959
The Korean War began;1950
King Sejong officially announced Hangul;1446
Magna Carta was sealed;1215
Seoul hosted the Summer Olympics;1988
The first modern Olympic Games were held in Athens;1896
The Battle of Hastings was fought;1066
The Soviet Union broke up;1991
The Eiffel Tower opened;1889
The Joseon dynasty was founded;1392
Vesuvius buried Pompeii (AD);79
The Wright brothers made their first powered flight;1903
Nelson Mandela became president of South Africa;1994
The Panama Canal opened;1914
Hong Kong was handed back to China;1997`),...list('Who was this? #',`
The first president of the United States;George Washington|Washington
The first person to step on the Moon;Neil Armstrong|Armstrong;Buzz Aldrin|Aldrin
The king who united the Hawaiian Islands;Kamehameha I|Kamehameha|King Kamehameha|Kamehameha the Great
The first person to fly in space;Yuri Gagarin|Gagarin
The Korean admiral famous for his turtle ships;Yi Sun-sin|Yi Sunsin|Admiral Yi|Lee Sun-sin|Yi Sun shin
The French general who crowned himself emperor in 1804;Napoleon Bonaparte|Napoleon|Bonaparte|Napoleon I
The last active ruler of ancient Egypt's Ptolemaic kingdom;Cleopatra VII|Cleopatra
The first emperor of a united China;Qin Shi Huang|Qin Shihuang|Qin Shi Huangdi|Shi Huangdi
The leader of India's Salt March in 1930;Mahatma Gandhi|Gandhi|Mohandas Gandhi
Britain's prime minister for most of World War II;Winston Churchill|Churchill;Neville Chamberlain|Chamberlain
The founder of the Mongol Empire;Genghis Khan|Chinggis Khan|Temujin;Kublai Khan
The last queen of Hawaii;Liliuokalani|Queen Liliuokalani|Lili uokalani
The nurse called the Lady with the Lamp;Florence Nightingale|Nightingale
The first Roman emperor;Augustus|Octavian|Caesar Augustus;Julius Caesar
The US president during the American Civil War;Abraham Lincoln|Lincoln
The young woman who led French troops at Orleans;Joan of Arc|Jeanne d Arc
The Portuguese captain who first sailed from Europe to India;Vasco da Gama|da Gama
The leader of the expedition that first sailed around the world;Ferdinand Magellan|Magellan;Juan Sebastian Elcano|Elcano
The Macedonian king who built an empire reaching India;Alexander the Great|Alexander|Alexander III`)],
Literature:list('Who wrote #?',`
Romeo and Juliet;William Shakespeare|Shakespeare
Pride and Prejudice;Jane Austen|Austen
Nineteen Eighty-Four;George Orwell|Orwell|Eric Blair
the Odyssey;Homer
Don Quixote;Miguel de Cervantes|Cervantes
Moby-Dick;Herman Melville|Melville
The Great Gatsby;F. Scott Fitzgerald|Fitzgerald|Scott Fitzgerald
Alice's Adventures in Wonderland;Lewis Carroll|Carroll|Charles Dodgson
Treasure Island;Robert Louis Stevenson|Stevenson
The Adventures of Tom Sawyer;Mark Twain|Twain|Samuel Clemens
Oliver Twist;Charles Dickens|Dickens
Frankenstein;Mary Shelley|Shelley;Percy Shelley
Dracula;Bram Stoker|Stoker
The Little Prince;Antoine de Saint-Exupéry|Saint-Exupéry|Saint Exupery
War and Peace;Leo Tolstoy|Tolstoy
Crime and Punishment;Fyodor Dostoevsky|Dostoevsky|Dostoyevsky
Les Misérables;Victor Hugo|Hugo
The Three Musketeers;Alexandre Dumas|Dumas
the Divine Comedy;Dante Alighieri|Dante
Faust;Johann Wolfgang von Goethe|Goethe;Christopher Marlowe|Marlowe
The Old Man and the Sea;Ernest Hemingway|Hemingway
The Metamorphosis, about a man who turns into an insect;Franz Kafka|Kafka
Jane Eyre;Charlotte Brontë;Emily Brontë|Anne Brontë|Brontë
Wuthering Heights;Emily Brontë;Charlotte Brontë|Anne Brontë|Brontë
Little Women;Louisa May Alcott|Alcott
Charlotte's Web;E. B. White|White
The Hobbit;J. R. R. Tolkien|Tolkien|JRR Tolkien
Robinson Crusoe;Daniel Defoe|Defoe
Gulliver's Travels;Jonathan Swift|Swift
Around the World in Eighty Days;Jules Verne|Verne
The Time Machine;H. G. Wells|Wells|HG Wells
Peter Pan;J. M. Barrie|Barrie|JM Barrie
The Jungle Book;Rudyard Kipling|Kipling
Anne of Green Gables;L. M. Montgomery|Lucy Maud Montgomery|Montgomery
The Wonderful Wizard of Oz;L. Frank Baum|Baum|Frank Baum
Heidi;Johanna Spyri|Spyri
The Adventures of Pinocchio;Carlo Collodi|Collodi|Carlo Lorenzini
To Kill a Mockingbird;Harper Lee
The Vegetarian;Han Kang
Charlie and the Chocolate Factory;Roald Dahl|Dahl
the fairy tale The Little Mermaid;Hans Christian Andersen|Andersen
The Call of the Wild;Jack London|London
Of Mice and Men;John Steinbeck|Steinbeck`),
Science:[...list('Which element has the chemical symbol #?',`
H;hydrogen
He;helium
C;carbon
N;nitrogen
O;oxygen
Na;sodium
Mg;magnesium
Al;aluminium|aluminum
Cl;chlorine
K;potassium
Ca;calcium
Fe;iron
Cu;copper
Zn;zinc
Ag;silver
Sn;tin
Au;gold
Hg;mercury
Pb;lead
Ne;neon`),...list('#?',`
Which planet is the largest in our solar system;Jupiter;Saturn
Which planet is closest to the Sun;Mercury;Venus
Which planet is called the Red Planet;Mars
What gas do plants take in for photosynthesis;carbon dioxide|CO2;carbon
What is the centre of an atom called;nucleus|atomic nucleus;proton|neutron
Which particle in an atom has a negative charge;electron
What force pulls objects toward the Earth;gravity|gravitational force
Which organ pumps blood around the body;heart
What is the largest organ of the human body;skin
What molecule carries genetic information in most living things;DNA|deoxyribonucleic acid;RNA|gene|genes
What is molten rock called when it reaches the surface;lava;magma
What is the hardest natural mineral;diamond
Who proposed the theory of general relativity;Albert Einstein|Einstein
Who wrote On the Origin of Species;Charles Darwin|Darwin;Alfred Russel Wallace|Wallace
At what temperature in Celsius does water boil at sea level;100
How many bones does a typical adult human have;206
What do we call animals that eat only plants;herbivores|herbivore
What is the largest animal that has ever lived;blue whale|the blue whale;whale
Which blood cells carry oxygen;red blood cells|red blood cell|erythrocytes|red;blood cells
What galaxy do we live in;Milky Way|the Milky Way`)],
Philosophy:[...list('Who wrote #?',`
the Republic, with its allegory of the cave;Plato;Socrates
the Critique of Pure Reason;Immanuel Kant|Kant
Thus Spoke Zarathustra;Friedrich Nietzsche|Nietzsche
Being and Nothingness;Jean-Paul Sartre|Sartre;Martin Heidegger|Heidegger
The Second Sex;Simone de Beauvoir|de Beauvoir|Beauvoir
Leviathan;Thomas Hobbes|Hobbes
The Social Contract;Jean-Jacques Rousseau|Rousseau
On Liberty;John Stuart Mill|Mill|JS Mill
the Meditations of a Roman emperor;Marcus Aurelius
Ethics, set out like a geometry book;Baruch Spinoza|Spinoza|Benedict Spinoza
The Myth of Sisyphus;Albert Camus|Camus
A Theory of Justice, with its veil of ignorance;John Rawls|Rawls
An Essay Concerning Human Understanding;John Locke|Locke
Either/Or;Søren Kierkegaard|Kierkegaard
the Tractatus Logico-Philosophicus;Ludwig Wittgenstein|Wittgenstein
the Phenomenology of Spirit;G. W. F. Hegel|Hegel|Georg Hegel
Being and Time;Martin Heidegger|Heidegger;Jean-Paul Sartre|Sartre
The World as Will and Representation;Arthur Schopenhauer|Schopenhauer
The Prince;Niccolò Machiavelli|Machiavelli
Candide;Voltaire
the Nicomachean Ethics;Aristotle;Plato`),...list('#?',`
Who said "I think, therefore I am";René Descartes|Descartes
Which philosopher was sentenced to drink hemlock;Socrates;Plato
Who was the teacher of Alexander the Great;Aristotle;Plato
Who was the teacher of Plato;Socrates;Aristotle
Whose sayings are collected in the Analects;Confucius|Kongzi|Kong Fuzi;Mencius
Who is traditionally named as the author of the Tao Te Ching;Laozi|Lao Tzu|Lao Tse;Zhuangzi
Who dreamed of being a butterfly;Zhuangzi|Chuang Tzu|Zhuang Zhou;Laozi
Who said you cannot step into the same river twice;Heraclitus
Who argued for believing in God as a wager;Blaise Pascal|Pascal
Who designed the Panopticon prison;Jeremy Bentham|Bentham
Who said the world is made of monads;Gottfried Leibniz|Leibniz|Gottfried Wilhelm Leibniz
What is the study of knowledge called;epistemology|theory of knowledge
What is the study of right and wrong called;ethics|moral philosophy|morality
What is the study of beauty and art called;aesthetics|esthetics
What is the study of being and existence called;ontology|metaphysics;existentialism
What is the study of correct reasoning called;logic;reason
Which school says the best action brings the most happiness to the most people;utilitarianism;consequentialism|hedonism
Which ancient school taught calm acceptance of what we cannot control;Stoicism|Stoics|the Stoics;Epicureanism
What question-and-answer way of teaching is named after Socrates;Socratic method|the Socratic method;dialogue|Socratic`)],
Religion:list('#?',`
What is the holy book of Islam;Quran|Koran|the Quran|Qur an
In which city is the Kaaba;Mecca|Makkah;Medina
What title is given to Siddhartha Gautama;Buddha|the Buddha
What is a Jewish house of worship called;synagogue|a synagogue|shul|temple
What is a Muslim house of worship called;mosque|a mosque|masjid
In which month do Muslims fast from dawn to sunset;Ramadan
What is the first book of the Bible;Genesis|book of Genesis;Exodus
Which Christian feast celebrates the resurrection of Jesus;Easter|Easter Sunday|Pascha;Good Friday
What is the holy book of Sikhism;Guru Granth Sahib|the Guru Granth Sahib|Granth Sahib|Adi Granth
What is the Hindu festival of lights;Diwali|Deepavali|Divali;Holi
Who built the ark in the Bible;Noah
Who led the Israelites out of Egypt;Moses;Aaron|Joshua
What is the scroll of the first five books of the Hebrew Bible called;Torah|the Torah|Pentateuch;Bible|Talmud
What is the final goal, freedom from rebirth, called in Buddhism;nirvana|nibbana;enlightenment
Who is the head of the Roman Catholic Church;the Pope|Pope|Bishop of Rome;cardinal|bishop
How many commandments did Moses receive;10|ten
How many daily prayers are a pillar of Islam;5|five
Which river is the most sacred in Hinduism;Ganges|Ganga|the Ganges|Ganges River;Yamuna
In which country did Shinto begin;Japan
Who founded Sikhism;Guru Nanak|Nanak|Guru Nanak Dev;Guru Gobind Singh
Under what kind of tree did the Buddha reach enlightenment;Bodhi tree|Bodhi|fig|fig tree|sacred fig
Who defeated Goliath;David|King David
How many apostles did Jesus choose;12|twelve
In which town was Jesus born, according to the Gospels;Bethlehem;Nazareth
Who wrote the Ninety-five Theses;Martin Luther|Luther;John Calvin|Calvin
What is the Jewish day of rest called;Sabbath|Shabbat|the Sabbath;Saturday
Who is the Hawaiian goddess of volcanoes;Pele|Madame Pele
What is the pilgrimage to Mecca called;Hajj|the Hajj|Haj;Umrah
In Indian religions, what word means that actions bring results;karma;dharma
Who was swallowed by a great fish in the Bible;Jonah
What are Matthew, Mark, Luke and John called together;Gospels|the Gospels|the four Gospels|Gospel;New Testament
What is the Jewish New Year called;Rosh Hashanah|Rosh Hashana;Yom Kippur
Which Jewish festival lasts eight nights with candles;Hanukkah|Chanukah|Hanukah;Passover
Which Hindu god has the head of an elephant;Ganesha|Ganesh;Shiva
How many Noble Truths did the Buddha teach;4|four
Which king of Israel was famous for his wisdom;Solomon|King Solomon;David
Which Hindu epic tells the story of Rama;Ramayana|the Ramayana;Mahabharata
What is the Jewish Day of Atonement called;Yom Kippur;Rosh Hashanah
What is the coming-of-age ceremony for a Jewish boy called;bar mitzvah|a bar mitzvah;bat mitzvah
Which two-sided symbol stands for balance in Taoism;yin and yang|yin yang|yinyang|taijitu;yin|yang`),
Engineering:list('#?',`
What is the unit of electrical resistance;ohm|ohms
What is the unit of electric current;ampere|amp|amps|amperes;volt|coulomb
What is the unit of electric potential;volt|volts|voltage
What is the unit of power;watt|watts;joule|horsepower
What is the unit of force;newton|newtons
What is the unit of frequency;hertz|Hz
What is the SI unit of pressure;pascal|pascals|Pa;bar|psi
What is the SI unit of energy;joule|joules;calorie|watt hour
Who patented the telephone in 1876;Alexander Graham Bell|Bell|Graham Bell;Elisha Gray|Antonio Meucci
Who invented dynamite;Alfred Nobel|Nobel
Who invented the World Wide Web;Tim Berners-Lee|Berners-Lee
Who brought movable-type printing to Europe;Johannes Gutenberg|Gutenberg
What does CPU stand for;central processing unit;processing unit|processor|central processor
What does LED stand for;light-emitting diode|light emitting diode;light diode|diode
What does CAD stand for;computer-aided design|computer aided design|computer assisted design;design
What does GPS stand for;Global Positioning System;positioning system|global position
Steel is an alloy made mostly of which metal;iron|Fe;carbon
What kind of bridge hangs its deck from cables between tall towers;suspension bridge|suspension|a suspension bridge;cable-stayed bridge|cable stayed
What machine turns wind into electricity;wind turbine|a wind turbine|turbine;windmill|generator
What device turns electricity into motion;electric motor|motor|a motor;engine
What device turns motion into electricity;generator|electric generator|dynamo|alternator;turbine
What do we call useful output energy divided by input energy;efficiency|energy efficiency
Who made the first powered airplane flight;Wright brothers|the Wright brothers|Orville and Wilbur Wright|Orville Wright;Wright|Wilbur Wright
Whose better steam engine helped start the Industrial Revolution;James Watt|Watt;Thomas Newcomen|Newcomen
How do you write the number 5 in binary;101|0101
How many bits are in one byte;8|eight
Which element are most computer chips made from;silicon|Si;germanium
What safety part melts to break an overloaded circuit;fuse|a fuse;circuit breaker|breaker
What instrument measures temperature;thermometer|a thermometer;thermocouple|thermostat
What instrument measures air pressure;barometer|a barometer;manometer
Which simple machine uses a wheel and a rope to lift things;pulley|a pulley;crane|wheel and axle
Which simple machine is a flat surface set at a slope;inclined plane|an inclined plane|ramp|a ramp;wedge
Who made the first true battery, the pile;Alessandro Volta|Volta;Luigi Galvani|Galvani
Which dot-and-dash code was used for telegraphs;Morse code|Morse
Who invented the diesel engine;Rudolf Diesel|Diesel
Whose company built the famous iron tower in Paris;Gustave Eiffel|Eiffel
What is a wall built across a river to hold back water;dam|a dam;levee|dike
What metal bars make reinforced concrete strong when pulled;steel|steel bars|rebar;iron
What toothed wheels pass on turning force;gears|gear|cogs|cogwheels;wheels
What does a lever turn around;fulcrum|a fulcrum|pivot|the fulcrum`)};
const SUBJECTS=['History','Math','Literature','Science','Philosophy','Religion','Engineering'];
/* ---------- facts that Quiz Bot combines into new questions ---------- */
const pairs=t=>t.trim().split('\n').map(l=>l.split(';').map(x=>x.trim()));
const EVENTS=pairs(`
the founding of the Joseon dynasty;1392
the announcement of Hangul;1446
Columbus reaching the Americas;1492
the sealing of Magna Carta;1215
the Battle of Hastings;1066
the American Declaration of Independence;1776
the start of the French Revolution;1789
the first modern Olympic Games;1896
the opening of the Eiffel Tower;1889
the first powered flight of the Wright brothers;1903
the sinking of the Titanic;1912
the start of World War I;1914
the end of World War I;1918
the start of World War II;1939
the end of World War II;1945
the start of the Korean War;1950
Hawaii becoming a US state;1959
the first person in space;1961
the first Moon landing;1969
the Seoul Summer Olympics;1988
the opening of the Berlin Wall;1989
the breakup of the Soviet Union;1991
Nelson Mandela becoming president;1994
the handover of Hong Kong to China;1997
the fall of Constantinople to the Ottomans;1453
the start of Martin Luther's Reformation;1517
the Great Fire of London;1666
Napoleon crowning himself emperor;1804
the Battle of Waterloo;1815
the start of the American Civil War;1861
the opening of the Suez Canal;1869
the discovery of penicillin;1928
the first climb of Mount Everest;1953
the nuclear accident at Chernobyl;1986
the Korea and Japan World Cup;2002`).map(([a,b])=>[a,+b]);
const THINKERS='Confucius -551,Socrates -470,Plato -428,Aristotle -384,Epicurus -341,Marcus Aurelius 121,Augustine 354,Thomas Aquinas 1225,Machiavelli 1469,Francis Bacon 1561,Thomas Hobbes 1588,Descartes 1596,John Locke 1632,Leibniz 1646,Voltaire 1694,David Hume 1711,Kant 1724,Jeremy Bentham 1748,Hegel 1770,Schopenhauer 1788,John Stuart Mill 1806,Karl Marx 1818,Nietzsche 1844,Bertrand Russell 1872,Wittgenstein 1889,Sartre 1905,Camus 1913,John Rawls 1921'.split(',').map(t=>{const i=t.lastIndexOf(' ');return[t.slice(0,i),+t.slice(i)]});
const ELEMENTS='H hydrogen,He helium,Li lithium,Be beryllium,B boron,C carbon,N nitrogen,O oxygen,F fluorine,Ne neon,Na sodium,Mg magnesium,Al aluminium|aluminum,Si silicon,P phosphorus,S sulfur|sulphur,Cl chlorine,Ar argon,K potassium,Ca calcium,Sc scandium,Ti titanium,V vanadium,Cr chromium,Mn manganese,Fe iron,Co cobalt,Ni nickel,Cu copper,Zn zinc,Ga gallium,Ge germanium,As arsenic,Se selenium,Br bromine,Kr krypton,Rb rubidium,Sr strontium,Y yttrium,Zr zirconium,Nb niobium,Mo molybdenum,Tc technetium,Ru ruthenium,Rh rhodium,Pd palladium,Ag silver,Cd cadmium,In indium,Sn tin,Sb antimony,Te tellurium,I iodine,Xe xenon'.split(',').map((t,i)=>{const k=t.indexOf(' ');return[t.slice(0,k),t.slice(k+1),i+1]});
const MOLECULES=pairs(`
water;H2O;3
carbon dioxide;CO2;3
methane;CH4;5
ammonia;NH3;4
glucose;C6H12O6;24
ozone;O3;3
ethanol;C2H6O;9
sulfuric acid;H2SO4;7
hydrogen peroxide;H2O2;4
propane;C3H8;11
nitric acid;HNO3;5
benzene;C6H6;12
carbon monoxide;CO;2
butane;C4H10;14
acetic acid;C2H4O2;8`);
const FAITHS={Judaism:['the Torah','the Talmud','Hanukkah','Passover','Yom Kippur','Rosh Hashanah','the synagogue','the kippah','the bar mitzvah','the Western Wall'],Christianity:['Easter','Christmas','baptism','the New Testament','Pentecost','the Lord\'s Prayer','the Vatican','Good Friday'],Islam:['the Quran','Ramadan','the Hajj','the mosque','the Kaaba','Eid al-Fitr','the minaret','the Hadith'],Hinduism:['the Vedas','Diwali','the Bhagavad Gita','Ganesha','Holi','Vishnu','the Ramayana','Shiva'],Buddhism:['the Tripitaka','the stupa','Vesak','the Noble Eightfold Path','the Bodhi tree','the Four Noble Truths','the Dhammapada'],Sikhism:['the Guru Granth Sahib','the gurdwara','the kirpan','Guru Nanak','the Golden Temple at Amritsar','the langar'],Shinto:['the torii gate','the kami','Ise Shrine','Amaterasu']};
const quizBot={
 maths(R){const n=(a,b)=>a+Math.floor(R()*(b-a+1)),T=[()=>{const a=n(12,29),b=n(11,19);return[`What is ${a} × ${b}?`,a*b]},()=>{const b=n(6,19),q=n(12,48);return[`What is ${b*q} ÷ ${b}?`,q]},()=>{const x=n(3,15),a=n(2,9),b=n(4,40);return[`Solve for x: ${a}x + ${b} = ${a*x+b}`,x]},()=>{const a=n(11,25);return[`What is ${a} squared?`,a*a]},()=>{const p=n(1,9)*10,q=n(3,24)*20;return[`What is ${p}% of ${q}?`,p*q/100]},()=>{const a=n(6,24),b=n(5,18);return[`A beach towel is ${a*10} cm by ${b*10} cm. What is its area in square centimetres?`,a*b*100]},()=>{const a=n(30,80),b=n(20,70);return[`Two angles of a triangle are ${a}° and ${b}°. How many degrees is the third?`,180-a-b]},()=>{const a=n(2,9),d=n(3,12),k=n(8,15);return[`A sequence starts ${a}, ${a+d}, ${a+2*d}. What is term number ${k}?`,a+(k-1)*d]},()=>{const[a,b,c]=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][n(0,3)],k=n(1,3);return[`A right triangle has short sides ${a*k} and ${b*k}. How long is the longest side?`,c*k]},()=>{const v=n(8,24)*5,h=n(2,6);return[`A boat sails ${v*h} km in ${h} hours. What is its average speed in km per hour?`,v]},()=>{const a=Array.from({length:4},()=>n(4,30));a.push(5*n(14,22)-a.reduce((x,y)=>x+y));if(a[4]<1)a[4]+=Math.ceil((1-a[4])/5)*5;return[`What is the average of ${a.join(', ')}?`,a.reduce((x,y)=>x+y)/5]}];
  const[q,a]=T[n(0,T.length-1)]();return[q,String(a),'']},
 /* one way to ask, per subject. Each returns [question, right answers, half-right answers, choices] */
 ways:{
  Math:[R=>quizBot.maths(R)],
  History:[(R,k)=>{const a=k.one(EVENTS),b=k.one(EVENTS,x=>x[1]!==a[1]);return[`How many years were there between ${a[0]} and ${b[0]}?`,String(Math.abs(a[1]-b[1])),'']},(R,k)=>{const L=k.some(EVENTS,3,x=>x[1]),w=R()<.5,s=[...L].sort((a,b)=>a[1]-b[1]);return k.pick(`Which came ${w?'first':'last'}`,L.map(x=>x[0]),(w?s[0]:s[2])[0])},(R,k)=>{const a=k.one(EVENTS);return[`Which century was it? The event is ${a[0]}. Answer with a number.`,String(Math.ceil(a[1]/100))+'|'+Math.ceil(a[1]/100)+'th|'+Math.ceil(a[1]/100)+'th century','']}],
  Literature:[(R,k)=>{const L=QUIZ.Literature,a=k.one(L),o=k.some(L.filter(x=>x[1].split('|')[0]!==a[1].split('|')[0]),2);return k.pick(`Which of these did ${a[1].split('|')[0]} write`,[a,...o].sort(()=>R()-.5).map(k.book),k.book(a))},(R,k)=>{const L=QUIZ.Literature,a=k.one(L),o=k.some(L.filter(x=>x[1].split('|')[0]!==a[1].split('|')[0]),2,x=>x[1]);const q=k.pick(`Who wrote ${k.book(a)}`,[a,...o].sort(()=>R()-.5).map(x=>x[1].split('|')[0]),a[1].split('|')[0]);q[1]=a[1];return q},(R,k)=>{let b,w,a;do{a=k.one(QUIZ.Literature);b=k.book(a);w=b.split(' ').slice(1).filter(x=>/^[A-Za-z]{4,}$/.test(x))}while(!w.length);const x=k.one(w);return[`Fill in the missing word of this title by ${a[1].split('|')[0]}: ${b.replace(x,'____')}`,x,'']}],
  Science:[(R,k)=>{const e=k.one(ELEMENTS);return[`What is the chemical symbol of ${e[1].split('|')[0]}?`,e[0],'']},(R,k)=>{const e=k.one(ELEMENTS);return[`Which element has the symbol ${e[0]}?`,e[1],'']},(R,k)=>{const e=k.one(ELEMENTS);return[`Which element has ${e[2]} proton${e[2]>1?'s':''} in its nucleus?`,e[1],'']},(R,k)=>{const e=k.one(ELEMENTS);return[`What is the atomic number of ${e[1].split('|')[0]}?`,String(e[2]),'']},(R,k)=>{const m=k.one(MOLECULES);return[`How many atoms are in one molecule of ${m[0]} (${m[1]})?`,m[2],'']},(R,k)=>{const m=k.n(2,40),a=k.n(2,15);return[`What force in newtons gives a ${m} kg canoe an acceleration of ${a} metres per second squared?`,String(m*a),'']},(R,k)=>{const d=k.n(2,19),v=k.n(3,30);return[`A rock has a mass of ${d*v} g and a volume of ${v} cubic centimetres. What is its density in g per cubic centimetre?`,String(d),'']},(R,k)=>{const c=k.n(-4,20)*5;return[`A thermometer reads ${c} °C. What is that in °F?`,String(c*9/5+32),'']},(R,k)=>{const v=k.n(3,20)*340,t=v/340;return[`You hear thunder ${t} seconds after the lightning. Sound travels 340 metres per second. How many metres away was it?`,String(v),'']}],
  Philosophy:[(R,k)=>{let L;do L=k.some(THINKERS,3).sort((a,b)=>a[1]-b[1]);while(L[1][1]-L[0][1]<10||L[2][1]-L[1][1]<10);const w=R()<.5;return k.pick(`Who was born ${w?'first':'last'}`,[...L].sort(()=>R()-.5).map(x=>x[0]),(w?L[0]:L[2])[0])},(R,k)=>{const[a,b,c]=k.some(['surfers','swimmers','sailors','dancers','painters','fishers','singers','divers','cooks','gardeners','poets','pilots'],3),n=k.one(['Kai','Leilani','Mina','Noa','Joon','Maya','Koa','Sora','Hana','Theo']),t=k.n(0,5),X=w=>w.replace(/s$/,'');
    const y='yes|true|yes it must|yes she is|yes he is',no='no|false|no never',u='cannot tell|cant tell|we cannot tell|unknown|not enough information|cannot say|maybe|cannot know|we cant tell';
    const S=[[`All ${a} are ${b}. ${n} is one of the ${a}. Is ${n} one of the ${b}?`,y],[`All ${a} are ${b}. ${n} is one of the ${b}. Is ${n} one of the ${a}?`,u],[`No ${a} are ${b}. ${n} is one of the ${a}. Is ${n} one of the ${b}?`,no],[`All ${a} are ${b}. All ${b} are ${c}. ${n} is one of the ${a}. Is ${n} one of the ${c}?`,y],[`All ${a} are ${b}. ${n} is not one of the ${b}. Is ${n} one of the ${a}?`,no],[`Some ${a} are ${b}. ${n} is one of the ${a}. Is ${n} one of the ${b}?`,u]][t];return[`Logic puzzle. ${S[0]} Answer yes, no or cannot tell.`,S[1],'']}],
  Religion:[(R,k)=>{const F=Object.keys(FAITHS),f=k.one(F),x=k.one(FAITHS[f]);return[`Which religion is this part of? ${x[0].toUpperCase()+x.slice(1)}`,f+{Islam:'|Muslim',Judaism:'|Jewish',Christianity:'|Christian',Hinduism:'|Hindu',Buddhism:'|Buddhist',Sikhism:'|Sikh',Shinto:'|Shintoism'}[f],'']},(R,k)=>{const F=Object.keys(FAITHS),f=k.one(F),g=k.one(F,x=>x!==f),L=k.some(FAITHS[f],3),x=k.one(FAITHS[g]);return k.pick(`Which one does not belong to ${f}`,[...L,x].sort(()=>R()-.5),x)},(R,k)=>{const F=Object.keys(FAITHS),f=k.one(F),o=k.some(F.filter(x=>x!==f),2),x=k.one(FAITHS[f]);return k.pick(`Which one belongs to ${f}`,[x,...o.map(z=>k.one(FAITHS[z]))].sort(()=>R()-.5),x)}],
  Engineering:[(R,k)=>{const i=k.n(2,12),r=k.n(3,40);return[`A current of ${i} A flows through a ${r} Ω resistor. What is the voltage in volts?`,String(i*r),'']},(R,k)=>{const v=k.one([5,12,24,110,220]),i=k.n(2,15);return[`A machine runs on ${v} V and draws ${i} A. What is its power in watts?`,String(v*i),'']},(R,k)=>{const a=k.n(9,63);return[`What is the binary number ${a.toString(2)} in ordinary decimal?`,String(a),'']},(R,k)=>{const a=k.n(9,63);return[`How do you write ${a} in binary?`,a.toString(2),'']},(R,k)=>{const a=k.n(8,15),g=k.n(2,6);return[`A gear with ${a} teeth turns a gear with ${a*g} teeth. How many times must the small gear turn to turn the big one once?`,String(g),'']},(R,k)=>{const u=k.n(1,19)*5,t=k.n(2,9)*100;return[`A motor takes in ${t} J and does ${t*u/100} J of useful work. What is its efficiency in percent?`,String(u),'']},(R,k)=>{const f=k.n(2,20)*10,d=k.n(2,6),e=k.n(1,4);return[`On a seesaw, ${f*e} N pushes down ${d} m from the pivot. What force in newtons balances it ${e} m from the pivot?`,String(f*d),'']},(R,k)=>{const w=k.n(5,60)*20,h=k.n(2,15);return[`A crane lifts a ${w} N load ${h} m. How much work does it do in joules?`,String(w*h),'']},(R,k)=>{const b=k.n(2,40);return[`How many bits are in ${b} bytes?`,String(b*8),'']}]},
 hash(t){let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return(h>>>0).toString(36)},
 /* 5 questions that this player has not seen: 2 or so from the fact bank while it lasts, the rest newly written */
 round(s,seed,seen){const R=bot.rng('quiz-'+s+'-'+seed),old=new Set(seen),n=(a,b)=>a+Math.floor(R()*(b-a+1)),k={n,one:(L,f)=>{const X=f?L.filter(f):L;return X[n(0,X.length-1)]},some:(L,c,key=x=>x)=>{const X=[...L],o=[];while(o.length<c&&X.length){const x=X.splice(n(0,X.length-1),1)[0];if(!o.some(y=>key(y)===key(x)))o.push(x)}return o},book:x=>x[0].replace(/^Who wrote /,'').replace(/\?$/,'').split(', ')[0].replace(/^the fairy tale /,''),pick:(q,O,a)=>[`${q}: ${O.slice(0,-1).join(', ')} or ${O.at(-1)}?`,a,'',O]};
  const out=[],add=q=>{const h=this.hash(q[0]);if(old.has(h))return false;old.add(h);out.push(q);return true},bank=(QUIZ[s]||[]).filter(q=>!old.has(this.hash(q[0]))),W=this.ways[s];for(const q of k.some(bank,2))add(q);let last=-1;for(let g=0;g<400&&out.length<5;g++){let w=n(0,W.length-1);if(W.length>1&&w===last&&g<200)w=(w+1)%W.length;if(add(W[w](R,k)))last=w}return out.map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])},
 norm:t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ø/g,'o').replace(/['’ʻ]/g,'').replace(/(\d),(?=\d{3})/g,'$1').replace(/[^a-z0-9.\s-]/g,' ').replace(/[-.](?!\d)/g,' ').replace(/^\s*(the|a|an|it is|its|he is|she is)\s+/,'').replace(/\s+/g,' ').trim(),
 typo(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}const k=[...a].findIndex((c,i)=>c!==b[i]);return a.length===b.length&&k>=0&&a[k]===b[k+1]&&a[k+1]===b[k]&&a.slice(k+2)===b.slice(k+2)?1:p[b.length]},
 words:'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),tens:'twenty thirty forty fifty sixty seventy eighty ninety'.split(' '),
 number(a){const p=a.replace(/-/g,' ').replace(/ and /g,' ').split(' ');let v=0;for(const w of p){const i=this.words.indexOf(w),j=this.tens.indexOf(w);if(i>=0)v+=i;else if(j>=0)v+=20+j*10;else if(w==='hundred')v=(v||1)*100;else if(w==='thousand')v=(v||1)*1000;else return a}return String(v)},
 /* Judge Bot: 700 correct, 500 correct in substance (a typo or extra words), 300 half right, 50 makes sense, 0 no */
 judge(s,q,t){const N=this.norm;let a=N(t);if(/^-?\d/.test(q[1])&&/^[a-z]/.test(a))a=this.number(a);const yes=q[1].split('|').map(N),half=q[2]?q[2].split('|').map(N):[],n=/^-?\d+(\.\d+)?$/.test(yes[0]);if(!a)return 0;if(yes.includes(a))return 700;
  if(n){const m=a.match(/-?\d+(\.\d+)?/g);if(!m)return 0;const v=+m[0],w=+yes[0],year=/which year/.test(q[0]);if(m.length===1&&v===w)return /[a-z]/.test(a)?500:700;if(m.length>1)return 50;return Math.abs(v-w)<=(year?5:Math.max(1,Math.abs(w)*.05))?300:50}
  const has=(x,y)=>(' '+x+' ').includes(' '+y+' ');const neg=/\b(not|never|isnt)\b/.test(a),words=a.split(' ');if(half.includes(a))return 300;if(!neg&&words.length<=yes[0].split(' ').length+6&&!half.some(h=>has(a,h)&&!yes.some(y=>has(h,y)||has(y,h)))&&yes.some(y=>y.length>2&&has(a,y)))return 500;
  if(yes.some(y=>y.length>4&&this.typo(a,y)<=(y.length>6?2:1)))return 500;if(half.some(h=>has(a,h)||h.length>4&&this.typo(a,h)<=1))return 300;const long=yes[0].split(' ').filter(w=>w.length>3);if(long.length>1&&long.filter(w=>words.includes(w)).length>=long.length/2)return 300;
  if(q[3]&&q[3].map(N).includes(a))return 50;const pool=(QUIZ[s]||[]).flatMap(z=>(z[1]+'|'+z[2]).split('|').map(N)).filter(z=>z&&!/^\d/.test(z));return pool.includes(a)?50:0}};
const quizCss=document.createElement('style');quizCss.textContent='#panel.quiz{width:min(560px,96%);bottom:50%;transform:translate(-50%,50%);text-align:left}#panel.quiz h3{text-align:center}.subj{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}.subj button{background:#f6e3b8;border-radius:12px;padding:8px 12px;display:flex;justify-content:space-between;align-items:center;gap:6px;font-weight:900;font-size:16px;text-align:left}.subj button.full{background:#cfe3bb}.subj small{font-size:14px;white-space:nowrap}@media(max-width:560px){.subj button{font-size:14.5px;padding:8px 9px}.subj small{font-size:13px}}#panel.quiz form{display:grid;gap:12px}#panel.quiz label{font-size:20px;line-height:1.35}#panel.quiz input{font:inherit;font-size:18px;padding:10px 14px;border:3px solid #e3c48f;border-radius:12px;background:#fff;color:inherit;width:100%}#panel.quiz input:focus{outline:3px solid var(--palm)}#panel.quiz .acts{margin-top:14px}#panel.quiz .big{justify-content:flex-start;margin:8px 0}.subj~p{font-size:15px}';document.head.append(quizCss);
function quizGame(){let S,Q={};const keep=()=>{save.quiz=S;store()},show=(h,a)=>{panel(h,a);$('panel').className='quiz'};
 const fresh=s=>{const o=S.sub[s];S.sub[s]={n:(o?.n||0)+1,seed:bot.seed(),got:[]};Q[s]=null;return S.sub[s]};
 const load=s=>{const o=S.sub[s]||fresh(s);if(!Q[s]){Q[s]=quizBot.round(s,o.seed,S.seen[s]||[])}return o};
 const finish=s=>{S.seen[s]=[...(S.seen[s]||[]),...Q[s].map(q=>quizBot.hash(q[0]))].slice(-900)};
 const api={w:720,h:560,always:true,start(){S=save.quiz;if(S?.v!==2)S=save.quiz={v:2,sub:{},seen:{}};Q={}},
 intro(){running=false;this.menu();return true},
 menu(){show(`<h3>Endless Quiz</h3><p>Quiz Bot writes 5 new questions every time. Choose a subject and type your answer in English. You get one try at each question.</p><div class="subj">${SUBJECTS.map(s=>{const o=S.sub[s],k=o?.got.length||0;return`<button data-s="${s}">${s}<small>${k&&k<5?k+' of 5':'Round '+num((o?.n||0)+(k===5||!o?1:0))}</small></button>`}).join('')}</div><p>Judge Bot marks your answers. Correct 700 C. Right in substance 500 C. Half right 300 C. It at least makes sense 50 C.</p>`,[['All games',home]]);$('panel').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=b.dataset.s;if(S.sub[s]?.got.length>=5)fresh(s);this.ask(s)})},
 ask(s){const o=load(s),i=o.got.length;if(i>=5){const t=o.got.reduce((a,b)=>a+b,0);show(`<h3>${s}, round ${num(o.n)}</h3>${calc(Q[s].map((q,i)=>[q[0]+' <b>'+q[1].split('|')[0]+'</b>',o.got[i]+' C']))}<div class="big"><i>C</i>${num(t)}</div>`,[['5 new questions',()=>{fresh(s);this.ask(s)}],['Subjects',()=>this.menu()]]);return}
  show(`<h3>${s}, ${i+1} of 5</h3><form id="qf"><label for="qa">${Q[s][i][0]}</label><input id="qa" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120" placeholder="Your answer"><button class="btn">Answer</button></form>`,[['Subjects',()=>this.menu()]]);$('panel').querySelector('.acts .btn').className='btn alt';$('qa').focus({preventScroll:true});
  $('qf').onsubmit=e=>{e.preventDefault();const t=$('qa').value.trim();if(!t||o.got.length!==i){$('qa').focus();return}const c=quizBot.judge(s,Q[s][i],t);o.got.push(c);if(i===4)finish(s);keep();if(c)mark(c);else beep(190,.3);show(`<h3>${{700:'Correct!',500:'Right in substance!',300:'Half right',50:'It makes sense, but no',0:'Not this time'}[c]}</h3><p>${Q[s][i][0]}</p><ul class="calc" style="margin-top:10px"><li><span>Your answer</span><b id="ya"></b></li><li><span>Answer</span><b>${Q[s][i][1].split('|')[0]}</b></li></ul><div class="big"><i>C</i>+${c}</div>`,[[i<4?'Next question':'See results',()=>this.ask(s)],['Subjects',()=>this.menu()]]);$('ya').textContent=t}},
 draw(g){beach(g,720,560,.5,.5,.4);drawPalm(g,70,520,1.2);drawPalm(g,655,530,1);person(g,360,520,0,undefined,1.4)}};return api}
GAMES.push({id:'quiz',set:'Luck and wits',name:'Endless Quiz',tag:'New questions every time',make:quizGame,rules:[],
 art(g){beach(g,320,180,.5,.5,.4);drawPalm(g,46,172,.5);[['History',88,44,'#e2364a'],['Math',226,40,'#1f8fa3'],['Science',238,92,'#2f8f5b'],['Literature',92,98,'#7a4fb0']].forEach(([t,x,y,c])=>{rr(g,x-52,y-18,104,36,18,c);text(g,t,x,y+1,18,'#fff')});circle(g,164,136,32,'#ffc62e');text(g,'?',164,139,46)}});
