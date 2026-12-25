import { LoreArticle, Proverb } from "../types";
import mountKenyaImg from "../assets/images/mount_kenya_sacred_1798201832264.jpg";
import baobabImg from "../assets/images/baobab_tree_council_1798201830664.jpg";
import nileImg from "../assets/images/nile_river_unity_1798201832005.jpg";
import lakeVictoriaImg from "../assets/images/lake_victoria_nam_lolwe_1798204125173.jpg";
import kayaForestImg from "../assets/images/kaya_sacred_forest_1798204126205.jpg";
import riftValleyImg from "../assets/images/rift_valley_lengai_1798204127489.jpg";
import greatZimbabweImg from "../assets/images/great_zimbabwe_stone_1798204126592.jpg";

export const LORE_ARTICLES: LoreArticle[] = [
  {
    id: "lore-1",
    title: "Mount Kenya (Kĩrĩnyaga): Throne of Ngai & the Mũgumo Tree",
    subtitle:
      "How Gĩkũyũ, Embu, Meru, and Maasai traditions orient prayer, homesteads, and forest care around East Africa’s glacial peaks.",
    category: "Sacred Geography",
    region: "East Africa",
    location: "Central Highlands, Kenya (5,199 m)",
    peoples: ["Gĩkũyũ", "Embu", "Meru", "Maasai", "Kamba"],
    summary:
      "Rising above the equator with snow-capped peaks Batian, Nelion, and Lenana, Kĩrĩnyaga is revered as a living sanctuary and the water tower sustaining central Kenya.",
    fullText: [
      "Long before modern borders and maps, the communities living around the slopes of Mount Kenya each carried their own name for the mountain’s gleaming peaks. In Gĩkũyũ tradition it is Kĩrĩnyaga (‘the mountain of brightness’ or mottled light where black rock meets white snow); to the Meru it is Kĩrĩmara; to the Kamba, Kĩ-Nyaa; and to the Maasai, Ol Doinyo Keri.",
      "In Gĩkũyũ cosmology, the Supreme Creator Ngai rested upon Kĩrĩnyaga when surveying creation. Traditional homesteads were laid out so their doorways faced the mountain, letting morning light carry blessing into the family compound. Whenever elders gathered to pray for rain, harvest, or healing of the land, they stood beneath the Mũgumo (sacred wild fig tree, Ficus thonningii) with hands raised toward the peaks.",
      "Notice the deep unity in diversity reflected in the mountain itself: different peoples look up from different valleys, speak different names, and offer distinct prayers—yet every stream flowing down those volcanic slopes waters all farms and herds alike."
    ],
    sacredTerms: [
      {
        term: "Kĩrĩnyaga",
        language: "Gĩkũyũ",
        meaning: "Mountain of brightness — the traditional name from which Kenya draws its name."
      },
      {
        term: "Mũgumo",
        language: "Gĩkũyũ",
        meaning: "Sacred wild fig tree serving as a natural shrine for prayer, peace, and rain petitions."
      },
      {
        term: "Ngai",
        language: "Gĩkũyũ / Kamba / Maasai",
        meaning: "The Supreme Creator whose dwelling place is associated with the sky and the high peaks."
      }
    ],
    livingPractice:
      "Traditional Mũgumo trees are protected from cutting across farming ridges; elders mark moments of reconciliation, seasonal transition, and community blessing around their cooling roots while facing the mountain.",
    stewardshipNote:
      "Mount Kenya’s glaciers have retreated sharply over the past century. Safeguarding its highland bamboo and cedar forests protects the headwaters of the Tana and Ewaso Ng’iro rivers for millions of people downstream.",
    relatedProverb: {
      quote:
        "The land does not benefit the one who clears it, but the one who farms it after it is cleared.",
      source: "Kikuyu proverb · Gĩthaka gĩtigunaga mumi, kĩgunaga mũki"
    },
    readTime: "5 min read",
    image: mountKenyaImg
  },
  {
    id: "lore-2",
    title: "Nam Lolwe & Nnalubaale: Sacred Waters of Lake Victoria",
    subtitle:
      "Remembering the living names, canoe craft, and wetland wisdom of the peoples who share Africa’s largest lake.",
    category: "Sacred Geography",
    region: "East Africa",
    location: "Kenya, Uganda & Tanzania Basin",
    peoples: ["Luo", "Baganda", "Basoga", "Luhya", "Kuria", "Sukuma", "Haya"],
    summary:
      "Renamed Lake Victoria in 1858, this vast freshwater sea has always been Nam Lolwe (‘endless lake’) to the Luo and Nnalubaale (‘mother of guardian spirits’) to the Baganda.",
    fullText: [
      "Long before John Hanning Speke recorded the name Lake Victoria in 1858, the nations encircling these waters mapped the lake in song, prayer, and lineage. To the Luo on the eastern shores, it is Nam Lolwe—water stretching beyond sight like an inland sea. To the Baganda on the northern and western shores, it is Nnalubaale—home of the guardian spirits (lubaale) from which the great river Kiira (White Nile) begins its journey north.",
      "Across fishing villages and islands, survival demanded humility before wind and wave. Fishermen read cloud shapes, birds, and shifting lake breezes before launching hand-hewn wooden canoes (yie), recognizing that the water gives freely only to those who respect its seasons and storms.",
      "Shared between Kenya, Uganda, and Tanzania, the lake embodies unity in diversity in geography: dozens of rivers feed it from highland ridges across multiple nations, reminding surrounding communities that pollution, wetland loss, or care on one shore echoes across every shore."
    ],
    sacredTerms: [
      {
        term: "Nam Lolwe",
        language: "Dholuo",
        meaning: "The endless lake — describing water reaching to the horizon without a visible far bank."
      },
      {
        term: "Nnalubaale",
        language: "Luganda",
        meaning: "Mother of guardian spirits — expressing the sacred power and mystery of the lake."
      },
      {
        term: "Riwruok",
        language: "Dholuo",
        meaning: "Solidarity and coming together — the cooperative ethic guiding fishing and village life."
      }
    ],
    livingPractice:
      "Elder fishermen pass down seasonal knowledge of breeding bays and reading weather over open water, paired with songs that pace the oars and keep crews steady across long crossings.",
    stewardshipNote:
      "Papyrus wetlands along the shoreline act as living filters that trap silt and shelter young fish. Protecting marsh edges and preventing runoff helps keep Nam Lolwe alive for coming generations.",
    relatedProverb: {
      quote: "One person alone cannot put a roof on the granary.",
      source: "Luo proverb · Ng’at achiel ok yie tat dero"
    },
    readTime: "6 min read",
    image: lakeVictoriaImg
  },
  {
    id: "lore-3",
    title: "The Kaya Sacred Forests of the Mijikenda Coast",
    subtitle:
      "How nine coastal communities and their councils of elders preserved living biodiversity sanctuaries through customary law.",
    category: "Sacred Sites & Heritage",
    region: "East African Coast",
    location: "Kilifi, Kwale & Mombasa Counties, Kenya",
    peoples: [
      "Giriama",
      "Digo",
      "Duruma",
      "Chonyi",
      "Rabai",
      "Ribe",
      "Kambe",
      "Kauma",
      "Jibana"
    ],
    summary:
      "Established from the 16th century onward as hilltop homes and now revered ancestral sanctuaries, the Kaya forests are protected by elder councils and inscribed on UNESCO’s World Heritage List.",
    fullText: [
      "Along more than 200 kilometers of Kenya’s coastal hills stand forested islands called makaya (singular: kaya). Beginning in the 16th century, the nine closely related Mijikenda communities—Giriama, Digo, Duruma, Chonyi, Rabai, Ribe, Kambe, Kauma, and Jibana—established fortified hilltop clearings within dense indigenous forest.",
      "As families gradually moved into surrounding lowlands during the 20th century, the old village clearings were not abandoned. They transformed into sacred ancestral grounds cared for by the Kambi—traditional councils of elders responsible for prayers, reconciliation oaths, burials, and customary law.",
      "Under strict ancestral rules forbidding tree-cutting, charcoal burning, or farming within the groves, the Kaya forests survived while surrounding landscapes cleared. Today over 50 distinct Kaya sites shelter rare coastal trees, butterflies, birds, and medicinal plants—living proof that spiritual reverence and ecological protection grow from the same root."
    ],
    sacredTerms: [
      {
        term: "Mijikenda",
        language: "Bantu coastal",
        meaning: "Literally ‘the nine villages’ or nine kindred coastal communities sharing Kaya heritage."
      },
      {
        term: "Kaya (pl. Makaya)",
        language: "Mijikenda",
        meaning: "Ancestral hilltop forest clearing revered as a spiritual home and ecological sanctuary."
      },
      {
        term: "Kambi",
        language: "Mijikenda",
        meaning: "Traditional council of elders entrusted with sacred rituals, mediation, and forest rules."
      }
    ],
    livingPractice:
      "Entry into inner Kaya clearings follows elder permission, quiet conduct, and respect for ancient burial markers (vigango), keeping forest paths undisturbed as places of prayer and oath-taking.",
    stewardshipNote:
      "Inscribed as a UNESCO World Heritage Site (2008) with living traditions safeguarded as Intangible Cultural Heritage (2009), the Kayas remain threatened by land pressure and urgently rely on passing elder knowledge to youth.",
    relatedProverb: {
      quote: "A river that forgets its source will surely dry up.",
      source: "Yoruba / Igbo proverb"
    },
    readTime: "6 min read",
    image: kayaForestImg
  },
  {
    id: "lore-4",
    title: "Ol Doinyo Lengai & the Rift Valley: Mountain of God",
    subtitle:
      "Maasai cosmology of sky and rain, pastoral resting grounds, and consensus counsel beneath an active volcanic peak.",
    category: "Sacred Geography",
    region: "East Africa",
    location: "Great Rift Valley, Northern Tanzania & Southern Kenya",
    peoples: ["Maasai", "Samburu", "Sonjo", "Datoga"],
    summary:
      "Rising south of Lake Natron, Ol Doinyo Lengai is the world’s only active carbonatite volcano—honored by the Maasai as the earthly dwelling place of Enkai.",
    fullText: [
      "Standing starkly above the acacia plains of the Great Rift Valley, Ol Doinyo Lengai rises nearly 3,000 meters above sea level. Uniquely on Earth, it erupts natrocarbonatite lava that cools quickly and turns chalk-white in the open air—giving the volcano a shifting appearance against the dry golden plain.",
      "In Maa tradition, the mountain is Ol Doinyo Lengai: ‘The Mountain of God.’ Enkai, meaning both Creator and sky/rain, is understood through living seasonal balance: Enkai Narok (the dark, benevolent sky heavy with life-giving rain) and Enkai Na-nyokie (the stern red sky felt during drought and lightning).",
      "That deep awareness of rain and dry seasons shaped practical stewardship. Rather than exhausting grasslands all year, pastoralist communities set aside reserved pastures (olopololi) close to homesteads so native grasses can rest and seed—sustaining calves, milking herds, and wild grazers together."
    ],
    sacredTerms: [
      {
        term: "Ol Doinyo Lengai",
        language: "Maa",
        meaning: "‘The Mountain of God’ — active sacred volcano in the Great Rift Valley."
      },
      {
        term: "Enkai Narok / Na-nyokie",
        language: "Maa",
        meaning: "The benevolent black rain sky and the stern red drought sky — dual reflections of nature’s power."
      },
      {
        term: "Olopololi",
        language: "Maa",
        meaning: "Protected dry-season grazing reserve allowing grass to regenerate for community livestock."
      }
    ],
    livingPractice:
      "Community decisions are guided by patient age-set dialogue led by spokespersons (olaigwenani), seeking balance between grazing needs, wildlife corridors, and peace with neighboring communities.",
    stewardshipNote:
      "Open rangelands and seasonal migration corridors keep both wild herds and pastoralist livelihoods resilient as rainfall patterns grow less predictable across East Africa.",
    relatedProverb: {
      quote: "A lion can run faster than we can, but we can run farther.",
      source: "Maasai saying on shared endurance"
    },
    readTime: "6 min read",
    image: riftValleyImg
  },
  {
    id: "lore-5",
    title: "The Baobab (Adansonia digitata): Tree of Council & Life",
    subtitle:
      "From West African Griots to coastal Swahili towns, why Africa’s upside-down tree serves as reservoir, pharmacy, and gathering shade.",
    category: "Sacred Flora & Fauna",
    region: "Pan-African",
    location: "Sahel, Savannas & Coastal Lowlands Across Africa",
    peoples: ["Serer", "Wolof", "Dogon", "Shona", "Kamba", "Swahili", "San"],
    summary:
      "Living for centuries to over a thousand years, the baobab holds vast water in its fibrous trunk, nourishes children with Vitamin C-rich fruit, and shelters village counsel.",
    fullText: [
      "Known as mbuyu in Swahili, guy in Wolof, and muuyu in Kamba and Gĩkũyũ, the African baobab (Adansonia digitata) anchors village memory from Senegal to Kenya to Zimbabwe. Because its thick leafless branches resemble gnarled roots raised toward the sky, stories across the continent say the Creator planted it upside down as a gentle lesson in humility.",
      "From that humility grew extraordinary generosity. Its soft fibrous trunk stores large reserves of water through dry seasons. Its tangy fruit pulp (ubuyu), dried leaves, and bark have served as food and traditional medicine for generations, while hollowed ancient trunks have offered shelter and meeting places.",
      "In West African Griot heritage, storytellers, poets, and musicians historically gathered beneath ancient baobabs—recognizing that a community’s memory needs roots as wide and patient as the tree itself."
    ],
    sacredTerms: [
      {
        term: "Mbuyu / Ubuyu",
        language: "Swahili",
        meaning: "The baobab tree and its nutrient-rich dry powdery fruit harvested across coastal and inland towns."
      },
      {
        term: "Griot (Jali)",
        language: "Mandinka / West African",
        meaning: "Living keeper of genealogy, oral history, peacemaking counsel, and song."
      },
      {
        term: "Adansonia digitata",
        language: "Botanical",
        meaning: "The native African baobab species capable of living for over a thousand years."
      }
    ],
    livingPractice:
      "Under baobab shade in countless villages, disputes are mediated calmly, market goods are exchanged, and evening stories pass from grandparents to children before dark.",
    stewardshipNote:
      "Scientists have documented several of southern Africa’s oldest monumental baobabs collapsing in recent decades amid rising temperatures and prolonged droughts, making protection of young saplings vital.",
    relatedProverb: {
      quote:
        "Wisdom is like a baobab tree; no individual can embrace it with their arms alone.",
      source: "Ewe / Akan proverb"
    },
    readTime: "5 min read",
    image: baobabImg
  },
  {
    id: "lore-6",
    title: "The Nile Basin: River of Shared Destiny",
    subtitle:
      "Tracing the waters where the White Nile and Blue Nile meet—binding eleven African nations into one living lifeline.",
    category: "Cosmology",
    region: "East & North Africa",
    location: "From Lake Victoria & Lake Tana to the Mediterranean",
    peoples: ["Baganda", "Acholi", "Shilluk", "Dinka", "Amhara", "Oromo", "Nubian", "Egyptian"],
    summary:
      "Flowing roughly 6,650 kilometers through eleven countries, the Nile teaches a timeless lesson: what happens upstream shapes life for every community downstream.",
    fullText: [
      "Two great arteries form the Nile. The White Nile flows north from the Lake Victoria basin (Kiira / Nnalubaale) through Uganda’s wetlands and South Sudan’s vast Sudd marshes. The Blue Nile (Abay) rushes down from Lake Tana in the Ethiopian Highlands, carrying volcanic silt shaped by highland rains. At Khartoum—known as al-Mogran, the meeting place—the two rivers join without erasing either source.",
      "Across millennia, diverse spiritual and cultural traditions grew along its banks. In ancient Egyptian and Nubian cosmology, the annual flood (Akhet) marked the renewal of soil and harvest. In Ethiopia’s highlands, the source springs of the Blue Nile remain honored in local tradition and centuries-old monastic life.",
      "No single tribe or nation owns the rain falling on highland peaks or the river winding to the delta. Caring for shared watersheds across borders is Ubuntu written in geography."
    ],
    sacredTerms: [
      {
        term: "Abay",
        language: "Amharic",
        meaning: "The Blue Nile — rising from Lake Tana and carrying fertile highland silt."
      },
      {
        term: "Al-Mogran",
        language: "Arabic / Sudanese",
        meaning: "‘The confluence’ at Khartoum where the White Nile and Blue Nile merge."
      },
      {
        term: "Akhet",
        language: "Ancient Egyptian",
        meaning: "The annual season of inundation that brought fresh river silt and agricultural renewal."
      }
    ],
    livingPractice:
      "From highland soil terracing in Ethiopia to papyrus wetland protection in Uganda and seasonal irrigation downstream, generations have learned to read river levels as a shared calendar.",
    stewardshipNote:
      "Eleven African nations share the Nile Basin. Honest dialogue, watershed restoration, and mutual respect among upstream and downstream neighbors remain essential to peace and food security.",
    relatedProverb: {
      quote: "When spider webs unite, they can tie up a lion.",
      source: "Amhara / Oromo proverb · Dir biaber anbesa yiasir"
    },
    readTime: "6 min read",
    image: nileImg
  },
  {
    id: "lore-7",
    title: "Great Zimbabwe (Dzimba dza Mabwe): Stone Without Mortar",
    subtitle:
      "The architectural mastery, ancestral worldview, and trade networks of southern Africa’s medieval city of stone.",
    category: "Sacred Sites & Heritage",
    region: "Southern Africa",
    location: "Masvingo Province, Zimbabwe",
    peoples: ["Shona", "Karanga", "Kalanga", "Venda"],
    summary:
      "Built by Shona ancestors between the 11th and 15th centuries using precision-fitted granite without mortar, Great Zimbabwe stands as a monument to African engineering and spiritual life.",
    fullText: [
      "The name Zimbabwe comes directly from the Shona phrase Dzimba dza mabwe—‘houses of stone’—referring to the towering curved granite walls built between roughly the 11th and 15th centuries in what is now Masvingo Province. Spanning nearly 720 hectares, the Hill Complex, Valley Ruins, and Great Enclosure were crafted from hand-dressed granite blocks laid without a single drop of mortar.",
      "At its height, Great Zimbabwe connected inland gold, copper, and ivory producers to Swahili trading ports along the Indian Ocean coast—linking southern Africa’s plateau with East African, Arabian, and Asian commerce.",
      "Carved into monoliths overlooking the stone enclosures stood eight soapstone birds (Zimbabwe Birds), often linked in Shona tradition to the Hungwe (fish eagle / bateleur eagle), revered as a messenger between ancestors, rain, and living elders. The site reminds every generation that African sovereignty, beauty, and craftsmanship rest on deep, ancient foundations."
    ],
    sacredTerms: [
      {
        term: "Dzimba dza mabwe",
        language: "Shona",
        meaning: "‘Houses of stone’ — describing Great Zimbabwe’s dry-stone granite enclosures."
      },
      {
        term: "Hungwe",
        language: "Shona",
        meaning: "Sacred eagle motif associated with the carved soapstone Zimbabwe Birds."
      },
      {
        term: "Hunhu",
        language: "Shona",
        meaning: "Moral dignity, compassion, and relational humanity — the Shona expression of Ubuntu."
      }
    ],
    livingPractice:
      "Shona tradition honors the ancestral link to the hill, keeping dry-stone masonry skills alive through careful heritage conservation and honoring the Zimbabwe Bird as a lasting symbol of identity.",
    stewardshipNote:
      "Inscribed on UNESCO’s World Heritage List in 1986, Great Zimbabwe requires ongoing traditional stone-wall restoration to protect ancient masonry from erosion and overgrowth.",
    relatedProverb: {
      quote: "A zebra takes its stripes wherever it goes.",
      source: "Maasai proverb on lasting identity and heritage"
    },
    readTime: "6 min read",
    image: greatZimbabweImg
  },
  {
    id: "lore-8",
    title: "Ubuntu, Utu, Botho & Hunhu: The Web of Unity in Diversity",
    subtitle:
      "How different African languages name the same living ethic of mutual care, restorative justice, and belonging.",
    category: "Mythology",
    region: "Pan-African",
    location: "Shared Across Southern, Central, East & West Africa",
    peoples: ["Zulu", "Xhosa", "Swahili", "Sotho", "Tswana", "Shona", "Luo", "Gĩkũyũ"],
    summary:
      "Across dozens of languages, African philosophy declares that a person grows whole only through compassionate relationships—without erasing any tribe’s distinct voice.",
    fullText: [
      "What Zulu and Xhosa speakers call Ubuntu finds close kin across the continent: Utu in Swahili, Botho in Sotho and Tswana, Hunhu in Shona, Riwruok in Dholuo, and Ndundu (unity in counsel) in Gĩkũyũ. Each word holds a distinct cultural flavor, yet together they point toward one living truth: no human being walks entirely alone.",
      "In traditional restorative justice—whether practiced around a Tswana kgotla, a coastal Mijikenda kambi, or a village baraza beneath an acacia—harm is addressed by bringing families together to speak truth, make amends, and repair broken trust so the community heals rather than fractures.",
      "Crucially, Ubuntu never demands that every tribe become identical. True unity in diversity celebrates distinct tongues, beads, dances, and histories—knowing that a cloth woven from one thread alone has neither strength nor pattern."
    ],
    sacredTerms: [
      {
        term: "Ubuntu / Utu",
        language: "Nguni / Swahili",
        meaning: "Humanity expressed through compassion, dignity, and care for others."
      },
      {
        term: "Botho / Hunhu",
        language: "Sotho-Tswana / Shona",
        meaning: "Living character rooted in respect, humility, and responsibility to community."
      },
      {
        term: "Baraza / Kgotla",
        language: "Swahili / Setswana",
        meaning: "Open community gathering place for honest dialogue, mediation, and shared counsel."
      }
    ],
    livingPractice:
      "Asking after a neighbor’s family, cattle, rains, and elders before turning to business affirms that relationships precede transactions.",
    stewardshipNote:
      "Extending Ubuntu beyond human neighbors to rivers, trees, soils, and wildlife helps restore the ecological balance left behind when we treat the living world as a commodity.",
    relatedProverb: {
      quote: "If you want to go fast, go alone. If you want to go far, go together.",
      source: "Pan-African proverb"
    },
    readTime: "5 min read",
    image: "/assets/aistudio/1001082619_734219e5.jpg"
  }
];

export const PROVERBS: Proverb[] = [
  {
    id: "prov-1",
    quote: "If you want to go fast, go alone. If you want to go far, go together.",
    tribe: "Ashanti / Proverbial Consensus",
    country: "Ghana / Pan-African",
    meaning:
      "True achievement requires communal patience, mutual support, and solidarity rather than solitary competition.",
    theme: "Unity",
    pronunciationHint: "An adage celebrated across the continent."
  },
  {
    id: "prov-2",
    quote: "When spider webs unite, they can tie up a lion.",
    tribe: "Amhara / Oromo",
    country: "Ethiopia",
    meaning:
      "Even the smallest and most vulnerable individuals, when organized in harmony and unity, can overcome immense obstacles.",
    theme: "Unity",
    pronunciationHint: "In Amharic: 'Dir biaber anbesa yiasir'."
  },
  {
    id: "prov-3",
    quote: "The earth is not ours; it is a treasure we hold in trust for future generations.",
    tribe: "Yoruba",
    country: "Nigeria",
    meaning:
      "We are stewards, not owners, of nature. Every harvest must leave seed for the children yet unborn.",
    theme: "Nature & Earth",
    pronunciationHint: "Reflects reverence for Mother Earth."
  },
  {
    id: "prov-4",
    quote: "Wisdom is like a baobab tree; no individual can embrace it with their arms alone.",
    tribe: "Ewe / Akan",
    country: "Ghana / Togo",
    meaning:
      "Knowledge is vast and multi-faceted. We need perspectives from every community to grasp fuller truth.",
    theme: "Wisdom"
  },
  {
    id: "prov-5",
    quote: "A single bracelet does not jingle.",
    tribe: "Congo / Swahili",
    country: "DR Congo / Kenya",
    meaning:
      "We need the presence and cooperation of others to create meaningful impact in society.",
    theme: "Community",
    pronunciationHint: "In Swahili: 'Kikuku kimoja hakilii'."
  },
  {
    id: "prov-6",
    quote: "However long the night, the dawn will break.",
    tribe: "Hausa",
    country: "Nigeria / Niger",
    meaning:
      "No matter how difficult times of hardship may seem, perseverance and hope bring renewal.",
    theme: "Patience & Courage"
  },
  {
    id: "prov-7",
    quote: "He who conceals his disease cannot expect to be cured.",
    tribe: "Sidama / Oromo",
    country: "Ethiopia",
    meaning:
      "Honesty in dialogue is the necessary first step toward healing within a community.",
    theme: "Wisdom"
  },
  {
    id: "prov-8",
    quote: "A river that forgets its source will surely dry up.",
    tribe: "Yoruba / Igbo",
    country: "Nigeria",
    meaning:
      "Never abandon your ancestral heritage, cultural identity, or roots as you navigate the modern world.",
    theme: "Community"
  },
  {
    id: "prov-9",
    quote: "One person alone cannot put a roof on the granary.",
    tribe: "Luo",
    country: "Kenya / Tanzania / Uganda",
    meaning:
      "Big community work requires many hands working together—what one person cannot lift, a united circle completes with joy.",
    theme: "Unity",
    pronunciationHint: "In Dholuo: 'Ng’at achiel ok yie tat dero.'"
  },
  {
    id: "prov-10",
    quote: "One fingernail cannot crush a louse.",
    tribe: "Luo",
    country: "Kenya / Tanzania / Uganda",
    meaning:
      "We depend on one another for everyday strength; true cooperation (riwruok) turns small efforts into shared victory.",
    theme: "Community",
    pronunciationHint: "In Dholuo: 'Kogno achiel ok neg onyuogo.'"
  },
  {
    id: "prov-11",
    quote:
      "The land does not benefit the one who clears it, but the one who farms it after it is cleared.",
    tribe: "Kikuyu",
    country: "Kenya",
    meaning:
      "Land is an intergenerational trust: the patient labor of elders prepares fertile ground for children yet to come.",
    theme: "Nature & Earth",
    pronunciationHint: "In Gĩkũyũ: 'Gĩthaka gĩtigunaga mumi, kĩgunaga mũki.'"
  },
  {
    id: "prov-12",
    quote:
      "The counsel and unity of the homestead is greater than that of the wider village.",
    tribe: "Kikuyu",
    country: "Kenya",
    meaning:
      "Healing and harmony begin at home—when families stand united in respect, the wider community grows strong.",
    theme: "Community",
    pronunciationHint: "In Gĩkũyũ: 'Ndundu ya mũciĩ ĩkĩrĩte ya itũũra.'"
  },
  {
    id: "prov-13",
    quote: "A zebra takes its stripes wherever it goes.",
    tribe: "Maasai",
    country: "Kenya / Tanzania",
    meaning:
      "Each person and tribe carries distinct heritage and identity wherever they walk—diversity is something to honor, never to hide.",
    theme: "Wisdom",
    pronunciationHint: "A traditional Maasai proverb on identity and character."
  },
  {
    id: "prov-14",
    quote: "A lion can run faster than we can, but we can run farther.",
    tribe: "Maasai",
    country: "Kenya / Tanzania",
    meaning:
      "Raw isolated force fades quickly, yet a patient community walking side by side endures across long seasons and great distances.",
    theme: "Patience & Courage",
    pronunciationHint: "A traditional Maasai saying honoring shared endurance."
  }
];
