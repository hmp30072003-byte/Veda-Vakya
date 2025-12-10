import { Sloka, TopicCategory, Scholar } from './types';

// --- SCHOLARS DATABASE ---
export const SCHOLARS: Scholar[] = [
  {
    name: "Aryabhatta",
    period: "476–550 CE",
    field: "Astronomy & Mathematics",
    contribution: "Calculated the Earth's circumference with 99.8% accuracy, proposed the Heliocentric model where Earth rotates on its axis, and approximated Pi to 3.1416.",
  },
  {
    name: "Sushruta",
    period: "c. 800 BCE",
    field: "Surgery (Shalya-chikitsa)",
    contribution: " revered as the 'Father of Plastic Surgery'. His treatise, the Sushruta Samhita, describes rhinoplasty, cataract extraction, and the use of over 300 surgical instruments.",
  },
  {
    name: "Panini",
    period: "c. 500 BCE",
    field: "Linguistics & Meta-Logic",
    contribution: "Constructed the 'Ashtadhyayi', a comprehensive formal grammar system. His rules for Sanskrit morphology function like modern computer algorithms and Backus-Naur Form.",
  },
  {
    name: "Pingala",
    period: "c. 300 BCE",
    field: "Mathematics (Combinatorics)",
    contribution: "Author of the Chandas Shastra. He conceptualized the Binary system (using light and heavy syllables) and discovered Pascal's Triangle (Meru Prastara) centuries before Pascal.",
  },
  {
    name: "Kanada",
    period: "c. 600 BCE",
    field: "Physics & Atomism",
    contribution: "Founder of the Vaisheshika school of philosophy. He proposed the Atomic Theory (Paramanu), stating that the universe is composed of indivisible, indestructible particles of matter.",
  },
  {
    name: "Brahmagupta",
    period: "598–668 CE",
    field: "Mathematics & Astronomy",
    contribution: "The first mathematician to define formal rules for arithmetic operations with Zero. He also postulated that gravity is a force of attraction (Gurutvakarshan).",
  },
  {
    name: "Baudhayana",
    period: "c. 800 BCE",
    field: "Geometry (Sulba Sutras)",
    contribution: "Explicitly stated the theorem known today as the Pythagorean Theorem for constructing fire altars. He also calculated the square root of 2 to five decimal places.",
  },
  {
    name: "Charaka",
    period: "c. 300 BCE",
    field: "Medicine (Ayurveda)",
    contribution: "The principal contributor to Ayurveda. His Charaka Samhita emphasizes digestion, immunity, and the concept that prevention is better than cure.",
  },
  {
    name: "Varahamihira",
    period: "505–587 CE",
    field: "Polymath",
    contribution: "Authored the Brihat Samhita, an encyclopedic work covering trigonometry, planetary movements, optics, and hydrology (groundwater detection).",
  },
  {
    name: "Patanjali",
    period: "c. 200 BCE",
    field: "Psychology & Yoga",
    contribution: "Codified the Yoga Sutras, a systematic analysis of the human mind, consciousness, and the path to psychological liberation.",
  }
];

// --- STATIC CHATBOT KNOWLEDGE BASE ---
export const CHAT_KNOWLEDGE = {
  greetings: [
    "Namaste. I am an interactive archive of the Veda Vijnana. How may I guide you through the ancient wisdom?",
  ],
  // UPDATED FALLBACK MESSAGE AS REQUESTED
  default: "Sorry, we are coming soon with more knowledge and wisdom on the Vedas. Currently, we can only talk about the scholars listed on this page (like Aryabhatta, Sushruta) and the specific scientific verses regarding Astronomy, Mathematics, and Medicine presented here. Please ask about those topics.",
  topics: {
    "rig": "The **Rig Veda** is the oldest known Vedic text. Beyond its spiritual hymns, it contains profound cosmological inquiries (Nasadiya Sukta) and astronomical observations, such as the speed of light calculation in Sayana's commentary.",
    "sama": "The **Sama Veda** is the Veda of melodies and chants. It emphasizes the science of vibration and sound (Nada Brahma), suggesting that the fabric of the universe is vibratory in nature.",
    "yajur": "The **Yajur Veda** is primarily a ritual text, but it houses the **Sulba Sutras**. These are ancient manuals on geometry used for altar construction, containing the earliest expression of the Pythagorean theorem.",
    "atharva": "The **Atharva Veda** deals with daily life and is considered the precursor to Ayurveda. It contains the earliest references to anatomy, microbes (krimis), and the medicinal properties of plants.",
    "math": "Ancient India gave the world the **Decimal System** and the concept of **Zero (Shunya)** as a number. Without these fundamental contributions, modern mathematics and computing would be impossible.",
    "science": "The Vedic approach to science was holistic. They explored **Atomism (Kanada)**, **Gravity (Brahmagupta)**, and **Heliocentrism** through observation and logic, centuries before the scientific revolution in the West.",
    "learn": "To deepen your understanding, I recommend studying the **Sulba Sutras** for mathematics, the **Sushruta Samhita** for surgical history, or the **Vaisheshika Sutras** for ancient physics.",
    "start": "You can begin by exploring the 'Library' section below. It features cards with original Sanskrit verses alongside their scientific translations.",
    "zero": "**Zero** (Shunya) is India's greatest gift to mathematics. It was not just a placeholder but defined as a number with its own operational rules by Brahmagupta in the 7th century.",
    "scholars": "We feature scholars like **Aryabhatta** (Astronomer), **Sushruta** (Surgeon), **Kanada** (Physicist), and **Pingala** (Mathematician). Ask me about any of them!"
  }
};

// --- EXISTING SLOKAS (Keeping the original list) ---
export const STATIC_SLOKAS: Sloka[] = [
  // --- ASTRONOMY (Jyotisha) ---
  {
    category: TopicCategory.ASTRONOMY,
    source: "Rig Veda 1.164.48",
    sanskrit: "द्वादश प्रधयश्चक्रमेकं त्रीणि नभ्यानि क उ तच्चिकेत ।\nतस्मिन्त्साकं त्रिशता न शङ्कवोऽर्पिताः षष्टिर्न चलाचलासः ॥",
    transliteration: "Dvādaśa pradhayaścakramekaṃ trīṇi nabhyāni ka u tacciketa |\nTasmin-tsākaṃ triśatā na śaṅkavo'rpitāḥ ṣaṣṭirna calācalāsaḥ ||",
    meaning: "The wheel of time has twelve spokes, one wheel, and three naves. Who understands this? In it are set together three hundred and sixty pins, which do not loosen.",
    scientificContext: "Describes the Solar Year: 1 wheel (Year), 12 spokes (Months), 3 naves (Seasons), and 360 pins (Days).",
    modernRelevance: "Foundation of the Luni-Solar calendar and timekeeping systems."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Aitareya Brahmana 3.44",
    sanskrit: "स वा एष न कदाचन अस्तमेति नोदेति... तस्य ह वा एष न कदाचनास्तमेति नोदेति ।",
    transliteration: "Sa vā eṣa na kadācana astameti nodeti...",
    meaning: "The Sun does never set nor rise. When people think the Sun is setting, it is not so; they are mistaken.",
    scientificContext: "Recognizes that sunrise/sunset are relative phenomena caused by Earth's motion, not the Sun's.",
    modernRelevance: "Early intuition of relative motion and questioning the geocentric sensory experience."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Rig Veda 1.50.4 (Sayana Commentary)",
    sanskrit: "तथा च स्मर्यते योजनानां सहस्रे द्वे द्वे शते द्वे च योजने ।\nएकेन निमिषार्धेन क्रममाण नमोऽस्तु ते ॥",
    transliteration: "Yojanānāṃ sahasre dve dve śate dve ca yojane...",
    meaning: "O Sun, I bow to you, you who traverse 2,202 yojanas in half a nimesha.",
    scientificContext: "Calculates speed of light to ~186,000 miles/sec (2202 yojanas / 0.5 nimesha).",
    modernRelevance: "Matches modern speed of light (186,282 miles/sec) with astonishing precision."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Rig Veda 10.85.1",
    sanskrit: "सत्येनोत्तभिता भूमिः...",
    transliteration: "Satyenottabhitā bhūmiḥ...",
    meaning: "The Earth is upheld by Truth (Satya/Universal Law); the heavens are upheld by the Sun.",
    scientificContext: "Suggests Earth is suspended in space by a cosmic law (Gravity/Forces) rather than resting on pillars.",
    modernRelevance: "Gravitational equilibrium."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Aryabhatiya (Golapada 6)",
    sanskrit: "भूगोलो सर्वतो वृत्तः...",
    transliteration: "Bhūgolo sarvato vṛttaḥ...",
    meaning: "The Earth is round like a Kadamba flower, surrounded by space.",
    scientificContext: "Explicit statement of Earth's spherical shape (Spherical Astronomy).",
    modernRelevance: "Dispels the myth that ancients believed in a flat earth."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Yajur Veda 23.9-10",
    sanskrit: "कः स्विदेकाकी चरति...",
    transliteration: "Kaḥ svidekākī carati...",
    meaning: "Who moves alone? The Sun. Who is born again? The Moon.",
    scientificContext: "Differentiates between the constant nature of the star (Sun) and the phases/regeneration of the satellite (Moon).",
    modernRelevance: "Planetary mechanics classification."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Rig Veda 1.84.15",
    sanskrit: "अत्राह गोरमन्वत नाम...",
    transliteration: "Atrāha goramanvata nāma...",
    meaning: "The light of the moon is not its own, but reflected from the sun.",
    scientificContext: "Understanding of albedo/reflection. The moon is visible only due to solar light.",
    modernRelevance: "Basic astrophysics of celestial bodies."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Rig Veda 1.25.8",
    sanskrit: "वेद मासो धृतव्रतो...",
    transliteration: "Veda māso dhṛtavrato...",
    meaning: "He knows the twelve months and the intercalary month (Adhika Masa) born of them.",
    scientificContext: "Knowledge of the need for a leap month to align lunar and solar calendars.",
    modernRelevance: "Calendar adjustment techniques used in modern times."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Rig Veda 1.35.2",
    sanskrit: "आ कृष्णेन रजसा...",
    transliteration: "Ā kṛṣṇena rajasā...",
    meaning: "Moving through the dark space, Savitar (Sun) establishes the mortal and immortal worlds.",
    scientificContext: "Describes the Sun moving through a dark vacuum (Rajas/Space), establishing orbits.",
    modernRelevance: "Solar system dynamics within the vacuum of space."
  },
  {
    category: TopicCategory.ASTRONOMY,
    source: "Surya Siddhanta 12.32",
    sanskrit: "मध्ये समन्तादण्डस्य भूगोलो...",
    transliteration: "Madhye samantādaṇḍasya bhūgolo...",
    meaning: "The sphere of the earth stands at the center of the universe in space.",
    scientificContext: "Though geocentric, it accurately conceptualizes the Earth as a sphere 'Bhugola' suspended in void.",
    modernRelevance: "Spherical geometry of planets."
  },

  // --- MATHEMATICS (Ganita) ---
  {
    category: TopicCategory.MATHEMATICS,
    source: "Baudhayana Sulba Sutra 1.48",
    sanskrit: "दीर्घचतुरश्रस्याक्ष्णया रज्जुः...",
    transliteration: "Dīrghacaturaśrasyākṣṇayā rajjuḥ...",
    meaning: "The diagonal of a rectangle produces the area which its length and breadth produce separately.",
    scientificContext: "Pythagorean Theorem (a² + b² = c²) stated centuries before Pythagoras.",
    modernRelevance: "Fundamental theorem of Euclidean geometry."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Yajur Veda 17.2",
    sanskrit: "एकं च दश च शतं च...",
    transliteration: "Ekaṃ ca daśa ca śataṃ ca...",
    meaning: "One, ten, hundred... up to Parardha (10^12).",
    scientificContext: "Decimal place value system and terminology for massive numbers.",
    modernRelevance: "Basis of modern mathematics and computing."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Baudhayana Sulba Sutra 1.61",
    sanskrit: "चतुरश्रं मण्डलं चिकीर्षन्...",
    transliteration: "Caturaśraṃ maṇḍalaṃ cikīrṣan...",
    meaning: "To turn a square into a circle (Squaring the Circle).",
    scientificContext: "Geometric transformation requiring approximation of Pi.",
    modernRelevance: "Mathematical constants and approximation theories."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Pingala Chandas Sutra 8.23",
    sanskrit: "द्विरर्धे...",
    transliteration: "Dvirardhe...",
    meaning: "Process of halving and doubling (describing binary progression).",
    scientificContext: "First description of the Binary number system (Laghu/Guru syllables).",
    modernRelevance: "Foundation of computer code (0s and 1s)."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Pingala (Meru Prastara)",
    sanskrit: "परे पूर्णम्...",
    transliteration: "Pare pūrṇam...",
    meaning: "The Meru Prastara (Mountain of Jewels).",
    scientificContext: "Pascal's Triangle for calculating binomial coefficients, discovered by Pingala 1500 years before Pascal.",
    modernRelevance: "Combinatorics and Probability theory."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Aryabhatiya (Ganitapada 10)",
    sanskrit: "चतुरधिकं शतमष्टगुणं...",
    transliteration: "Caturadhikaṃ śatamaṣṭaguṇaṃ...",
    meaning: "Add 4 to 100, multiply by 8, and add 62,000. This is the approximate circumference of a circle with diameter 20,000.",
    scientificContext: "Calculates Pi as 3.1416 (62832/20000).",
    modernRelevance: "High precision value of Pi used in engineering."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Sulba Sutra (Square Root of 2)",
    sanskrit: "समस्य द्विकरणी...",
    transliteration: "Samasya dvikaraṇī...",
    meaning: "Increase the measure by its third, and this third by its own fourth less the thirty-fourth part of that fourth.",
    scientificContext: "1 + 1/3 + 1/(3*4) - 1/(3*4*34) = 1.4142156.",
    modernRelevance: "Calculates sqrt(2) correct to 5 decimal places."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Yajur Veda 18.24",
    sanskrit: "एका च मे तिस्रश्च मे...",
    transliteration: "Ekā ca me tisraśca me...",
    meaning: "One, three, five, seven... (Odd number sequence).",
    scientificContext: "Arithmetic progressions (Series theory).",
    modernRelevance: "Number theory sequences."
  },
  {
    category: TopicCategory.MATHEMATICS,
    source: "Yajur Veda 18.25",
    sanskrit: "चतस्रश्च मेऽष्टौ च मे...",
    transliteration: "Catasraśca me'ṣṭau ca me...",
    meaning: "Four, eight, twelve, sixteen... (Multiples of 4).",
    scientificContext: "Arithmetic series and multiplication tables.",
    modernRelevance: "Basic arithmetic operations."
  },

  // --- PHYSICS (Vaisheshika) ---
  {
    category: TopicCategory.PHYSICS,
    source: "Vaisheshika Sutra 1.1.4",
    sanskrit: "कारणभावात्कार्यभावः ।",
    transliteration: "Kāraṇabhāvātkāryabhāvaḥ |",
    meaning: "Existence of effect arises from the existence of cause.",
    scientificContext: "Law of Causality (Cause and Effect).",
    modernRelevance: "Fundamental axiom of all scientific inquiry."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Vaisheshika Sutra 5.1.7",
    sanskrit: "संयोगाभावे गुरुत्वात् पतनम् ।",
    transliteration: "Saṃyogābhāve gurutvāt patanam |",
    meaning: "In absence of support, falling results from Gravity (Gurutva).",
    scientificContext: "Identification of Gravity as a force inherent in mass.",
    modernRelevance: "Pre-Newtonian gravity concepts."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Vaisheshika Sutra 5.1.17",
    sanskrit: "नोदनविशेषाद्भाविनो द्रव्यस्य वेगः...",
    transliteration: "Nodanaviśeṣādbhāvino dravyasya vegaḥ...",
    meaning: "Velocity results from special impulse (Nodan) on matter.",
    scientificContext: "Relationship between Force (Impulse) and Velocity.",
    modernRelevance: "Newton's First/Second Law of Motion."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Vaisheshika Sutra 1.1.13",
    sanskrit: "कर्म कर्मसाध्यं न विद्यते...",
    transliteration: "Karma karmasādhyaṃ na vidyate...",
    meaning: "Action cannot cause another action (motion cannot cause motion without resistance/transfer).",
    scientificContext: "Conservation of momentum/energy concepts.",
    modernRelevance: "Thermodynamics and Mechanics."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Prashastapada Bhashya (on Sound)",
    sanskrit: "वीचीतरङ् गन्यायेन...",
    transliteration: "Vīcītaraṅ ganyāyena...",
    meaning: "Sound travels like waves in water (Ripples).",
    scientificContext: "Wave theory of sound propagation.",
    modernRelevance: "Acoustics and Wave Physics."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Rig Veda 6.47.29",
    sanskrit: "वर्षिष्ठं दुन्दुभिः...",
    transliteration: "Varṣiṣṭhaṃ dundubhiḥ...",
    meaning: "The war drum sends out its voice across the expanse.",
    scientificContext: "Transmission of sound energy through air.",
    modernRelevance: "Acoustics."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Vaisheshika Sutra (Paramanu)",
    sanskrit: "जालसूर्यमरीचिस्थम्...",
    transliteration: "Jālasūryamarīcistham...",
    meaning: "The smallest particle visible in a sunbeam contains atoms.",
    scientificContext: "Atomic Theory (Paramanu - indivisible particle).",
    modernRelevance: "Atomic Physics and Particle Science."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Rig Veda 1.164.20",
    sanskrit: "द्वा सुपर्णा सयुजा...",
    transliteration: "Dvā suparṇā sayujā...",
    meaning: "Two birds sit on the same tree; one eats, the other watches.",
    scientificContext: "Metaphor often interpreted as Matter (Prakriti) vs Observer (Purusha).",
    modernRelevance: "Quantum Mechanics: The Observer Effect."
  },

  // --- MEDICINE (Ayurveda/Human Body) ---
  {
    category: TopicCategory.MEDICINE,
    source: "Atharva Veda 10.2.31",
    sanskrit: "अष्टचक्रा नवद्वारा देवानां पूरयोध्या ।",
    transliteration: "Aṣṭacakrā navadvārā...",
    meaning: "The body is a city with 8 circles and 9 gates.",
    scientificContext: "Anatomical description: 9 orifices (gates) and plexuses (chakras).",
    modernRelevance: "Systemic Anatomy."
  },
  {
    category: TopicCategory.MEDICINE,
    source: "Garbha Upanishad",
    sanskrit: "कललं त्वेकरात्रेण...",
    transliteration: "Kalalaṃ tvekarātreṇa...",
    meaning: "By one night it becomes a nodule (kalala); by ten days, a bubble (budbuda).",
    scientificContext: "Detailed Embryology: Stages of fetal development from conception.",
    modernRelevance: "Developmental Biology."
  },
  {
    category: TopicCategory.MEDICINE,
    source: "Sushruta Samhita (Sutrasthana)",
    sanskrit: "यत्र शस्त्रं तत्र...",
    transliteration: "Yatra śastraṃ tatra...",
    meaning: "Descriptions of surgical instruments resembling lion jaws, etc.",
    scientificContext: "Invention of surgical tools (forceps, scalpels) and Rhinoplasty.",
    modernRelevance: "Father of Plastic Surgery."
  },
  {
    category: TopicCategory.MEDICINE,
    source: "Charaka Samhita",
    sanskrit: "वातपित्तश्लेष्माणः...",
    transliteration: "Vātapittaśleṣmāṇaḥ...",
    meaning: "Vata, Pitta, and Kapha are the three doshas.",
    scientificContext: "Homeostasis theory: Health is balance of bio-energies/humors.",
    modernRelevance: "Personalized Medicine and Endocrinology."
  },
  {
    category: TopicCategory.MEDICINE,
    source: "Rig Veda 10.163.1",
    sanskrit: "अक्षीभ्यां ते नासिकाभ्यां...",
    transliteration: "Akṣībhyāṃ te nāsikābhyāṃ...",
    meaning: "I banish disease from your eyes, nose, ears, chin, head, and tongue.",
    scientificContext: "Detailed listing of body parts and localized pathology.",
    modernRelevance: "Anatomy and Pathology."
  },
  {
    category: TopicCategory.MEDICINE,
    source: "Rig Veda 1.116.15",
    sanskrit: "सद्यो जङ्घामायसीं...",
    transliteration: "Sadyo jaṅghāmāyasīṃ...",
    meaning: "Given a leg of iron (Ayasi) to Vispala so she could run.",
    scientificContext: "Earliest mention of prosthetics (artificial limb).",
    modernRelevance: "Biomedical Engineering."
  },
  {
    category: TopicCategory.MEDICINE,
    source: "Atharva Veda 1.17.1",
    sanskrit: "अमूर्या यन्ति योषितः...",
    transliteration: "Amūryā yanti yoṣitaḥ...",
    meaning: "Stop the bleeding from the veins (Hira).",
    scientificContext: "Knowledge of veins (Hira) and arteries (Dhamani) and hemostasis.",
    modernRelevance: "Circulatory System physiology."
  },

  // --- COSMOLOGY (Srishti) ---
  {
    category: TopicCategory.COSMOLOGY,
    source: "Nasadiya Sukta (Rig Veda 10.129)",
    sanskrit: "नासदासीन्नो सदासीत्...",
    transliteration: "Nāsadāsīnno sadāsīttadānīṃ...",
    meaning: "There was neither existence nor non-existence then...",
    scientificContext: "Speculation on pre-Big Bang state (Quantum Vacuum).",
    modernRelevance: "Quantum Cosmology."
  },
  {
    category: TopicCategory.COSMOLOGY,
    source: "Hiranyagarbha Sukta (Rig Veda 10.121)",
    sanskrit: "हिरण्यगर्भः समवर्तताग्रे...",
    transliteration: "Hiraṇyagarbhaḥ samavartatāgre...",
    meaning: "The Golden Womb existed first.",
    scientificContext: "Singularity Theory: Universe expanding from a dense point.",
    modernRelevance: "Big Bang Theory."
  },
  {
    category: TopicCategory.COSMOLOGY,
    source: "Vishnu Purana 1.3",
    sanskrit: "सहस्रयुगपर्यन्तमहर्यद्ब्रह्मणो...",
    transliteration: "Sahasrayugaparyantamaharyadbrahmaṇo...",
    meaning: "A day of Brahma equals 1000 Mahayugas (4.32 billion years).",
    scientificContext: "Deep Time: Scales of time matching geological/cosmic ages.",
    modernRelevance: "Age of Earth (4.5 billion years) vs 4.32 billion year cycle."
  },
  {
    category: TopicCategory.COSMOLOGY,
    source: "Bhagavata Purana (Story of Kakudmi)",
    sanskrit: "कालोऽयं परमाणु...",
    transliteration: "Kālo'yaṃ paramāṇu...",
    meaning: "While Kakudmi waited a few moments in Brahma-loka, eons passed on Earth.",
    scientificContext: "Time Dilation: Time flows differently in different gravity wells/planes.",
    modernRelevance: "Theory of Relativity (Einstein)."
  },
  {
    category: TopicCategory.COSMOLOGY,
    source: "Rig Veda 10.72.2",
    sanskrit: "ब्रह्मणस्पतिरेता...",
    transliteration: "Brahmaṇaspatiretā...",
    meaning: "Brahmanaspati forged these births like a smith... Existence sprang from Non-existence.",
    scientificContext: "Matter formation from energy/void.",
    modernRelevance: "Particle Physics."
  },
  {
    category: TopicCategory.COSMOLOGY,
    source: "Atharva Veda 19.53.1",
    sanskrit: "कालो अश्वो वहति...",
    transliteration: "Kālo aśvo vahati...",
    meaning: "Time drives like a horse with seven reins... it generates the sky and earth.",
    scientificContext: "Time as a fundamental dimension driving entropy and creation.",
    modernRelevance: "Spacetime continuum."
  },

  // --- GENERAL SCIENCE / BOTANY ---
  {
    category: TopicCategory.GENERAL_SCIENCE,
    source: "Rig Veda 1.32.1",
    sanskrit: "अहन्नहिं पर्वते...",
    transliteration: "Ahannahim parvate...",
    meaning: "Indra slew the dragon and released the waters held in the mountain.",
    scientificContext: "Hydrologic Cycle: Metaphor for clouds (mountains/dragons) releasing rain.",
    modernRelevance: "Meteorology."
  },
  {
    category: TopicCategory.GENERAL_SCIENCE,
    source: "Atharva Veda 12.1.12",
    sanskrit: "माता भूमिः पुत्रो अहं पृथिव्याः...",
    transliteration: "Mātā bhūmiḥ putro ahaṃ pṛthivyāḥ...",
    meaning: "The Earth is my mother, I am her son.",
    scientificContext: "Ecological consciousness and biosphere interdependence.",
    modernRelevance: "Environmental Science."
  },
  {
    category: TopicCategory.GENERAL_SCIENCE,
    source: "Rig Veda 10.97.1",
    sanskrit: "या ओषधीः पूर्वा...",
    transliteration: "Yā oṣadhīḥ pūrvā...",
    meaning: "The herbs that sprung up three ages before the gods...",
    scientificContext: "Plant classification and evolution of flora before fauna.",
    modernRelevance: "Botany and Paleobotany."
  },
  {
    category: TopicCategory.GENERAL_SCIENCE,
    source: "Atharva Veda 2.31.2",
    sanskrit: "ये क्रिमयः पर्वतेषु...",
    transliteration: "Ye krimayaḥ parvateṣu...",
    meaning: "The worms (krimis) that are in the mountains, forests, and cattle...",
    scientificContext: "Germ Theory: Identification of invisible microbes/parasites causing disease.",
    modernRelevance: "Microbiology."
  },
  {
    category: TopicCategory.GENERAL_SCIENCE,
    source: "Rig Veda 7.49.2",
    sanskrit: "या आपो दिव्या...",
    transliteration: "Yā āpo divyā...",
    meaning: "Waters from the sky, from rivers, or from digging (groundwater).",
    scientificContext: "Classification of water sources.",
    modernRelevance: "Hydrology."
  },
  {
    category: TopicCategory.METALLURGY,
    source: "Rig Veda 5.62.7",
    sanskrit: "घृतं न पूतं भिद्रं...",
    transliteration: "Ghṛtaṃ na pūtaṃ bhidraṃ...",
    meaning: "Like clarified butter, the gold is purified...",
    scientificContext: "Smelting and purification of ores (Ayas/Hiranya).",
    modernRelevance: "Material Science."
  },
  {
    category: TopicCategory.METALLURGY,
    source: "Atharva Veda 11.3.7",
    sanskrit: "श्याममयोऽस्य मांसानि...",
    transliteration: "Śyāmamayo'sya māṃsāni...",
    meaning: "Describing iron (Shyama - black metal) and copper (Lohita - red metal).",
    scientificContext: "Distinction between ferrous and non-ferrous metals.",
    modernRelevance: "Metallurgy history."
  },
  {
    category: TopicCategory.GENERAL_SCIENCE,
    source: "Vrikshayurveda",
    sanskrit: "पादपैः सह...",
    transliteration: "Pādapaiḥ saha...",
    meaning: "Plants have life, sensation, and happiness/misery.",
    scientificContext: "Plant sensitivity (Jagadish Chandra Bose later proved this).",
    modernRelevance: "Plant Biology."
  },
  {
    category: TopicCategory.GENERAL_SCIENCE,
    source: "Rig Veda 1.164.2",
    sanskrit: "सप्त युञ्जन्ति रथमेकचक्रं...",
    transliteration: "Sapta yuñjanti rathamekacakraṃ...",
    meaning: "Seven horses draw the one-wheeled chariot.",
    scientificContext: "Spectroscopy: Sunlight comprises 7 colors/rays.",
    modernRelevance: "Optics."
  },
  {
    category: TopicCategory.PHYSICS,
    source: "Rig Veda 1.169.3",
    sanskrit: "अपां नपात्...",
    transliteration: "Apāṃ napāt...",
    meaning: "Agni (Fire/Energy) is the child of waters.",
    scientificContext: "Hydro-energy concept? Or potential energy in water.",
    modernRelevance: "Energy forms."
  }
];
