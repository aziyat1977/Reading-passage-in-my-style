import { Passage, QuestionSet } from './types';

export const PASSAGES: Passage[] = [
  {
    id: 1,
    title: "The Oral Microbiome: A Window to the Body",
    content: `
      <p class="mb-4">Recent discoveries in December 2025 are reshaping how scientists view the bacteria in our mouths, linking them to everything from cancer to brain health.</p>
      <p class="mb-4">For over a thousand years, medical practitioners—from the ancient Persian physician Avicenna to modern dentists—have suspected that the mouth is a mirror of the body. Today, cutting-edge genomic sequencing is turning this suspicion into hard science. The human oral cavity is home to the second-largest microbial community in the body, surpassed only by the gut. Known as the oral microbiome, this bustling ecosystem contains over 700 species of bacteria, fungi, and viruses. While most of these microorganisms are harmless or even beneficial, a subset of pathogens is now being implicated in severe systemic diseases far removed from the gums.</p>
      <p class="mb-4">A landmark study published in late 2025 has provided some of the strongest evidence yet. Researchers found that specific signatures of oral bacteria could predict a patient’s risk of pancreatic cancer with alarming accuracy. By analyzing the genetic material of microbes in the saliva, they identified 27 species of bacteria and fungi associated with a 3.5-fold increase in cancer risk. Among the culprits is <em>Porphyromonas gingivalis</em>, a bacterium notorious for causing gum disease. Unlike most oral bacteria that feed on carbohydrates, <em>P. gingivalis</em> thrives on protein, literally consuming the tissue of the gums. This pathogen, along with others like <em>E. nodatum</em>, appears to trigger a pathogenic type of inflammation that can travel through the bloodstream to other organs.</p>
      <p class="mb-4">The mechanism behind this "mouth-body connection" is becoming clearer. The mouth is highly vascular, meaning it is rich in blood vessels. When gums bleed during brushing or flossing—a common symptom of periodontal disease—it creates a portal for bacteria to enter the systemic circulation. Once inside the bloodstream, these microbes can colonize distant sites. For instance, DNA from oral bacteria has been found in the plaques clogging the arteries of heart disease patients and even in the brains of those with Alzheimer's. In the latter case, some studies suggest that oral pathogens may alter microglial cells, the brain's immune defenders, potentially hindering their ability to clear toxic amyloid proteins.</p>
      <p class="mb-4">However, the news is not entirely grim. Scientists are also exploring how this microbial universe could be used for healing. Some oral microbes produce short-chain fatty acids like butyrate, which have potent anti-inflammatory properties. Researchers are currently investigating whether these "good" bacteria could be harvested and used as therapeutic probiotics to treat chronic inflammation. Furthermore, the simplicity of testing saliva makes it an attractive candidate for early diagnostic tools, potentially allowing doctors to screen for heart disease or cancer during a routine dental check-up.</p>
      <p class="mb-4">Maintaining a healthy oral microbiome is largely a matter of diet. Sugar is the primary disruptor, feeding acid-producing bacteria that cause cavities and dysbiosis (microbial imbalance). Conversely, plant-derived nitrates found in leafy greens like spinach and beets are highly beneficial. Commensal bacteria in the mouth convert these nitrates into nitric oxide, a molecule that helps relax blood vessels and lower blood pressure. Thus, the old adage "you are what you eat" applies not just to your waistline, but to the microscopic ecosystem living on your teeth.</p>
    `,
    vocab: [
      { word: "Genomic", en: "Relating to the complete set of DNA.", ru: "Геномный", uz: "Genomga oid" },
      { word: "Pathogen", en: "A bacterium, virus, or microorganism that can cause disease.", ru: "Патоген", uz: "Patogen (kasallik qo'zg'atuvchi)" },
      { word: "Dysbiosis", en: "A microbial imbalance on or inside the body.", ru: "Дисбиоз", uz: "Disbioz (mikrob muvozanatining buzilishi)" },
      { word: "Vascular", en: "Rich in blood vessels.", ru: "Сосудистый", uz: "Qon tomirga oid" },
      { word: "Systemic", en: "Affecting the entire body, rather than a single part.", ru: "Системный", uz: "Tizimli (butun tanaga oid)" },
      { word: "Gingival", en: "Relating to the gums.", ru: "Десневой", uz: "Milklarga oid" },
      { word: "Colonize", en: "To settle among and establish control over (by bacteria).", ru: "Колонизировать", uz: "Koloniyalashtirmoq" },
      { word: "Inflammation", en: "A physical condition where part of the body becomes reddened/swollen.", ru: "Воспаление", uz: "Yallig'lanish" },
      { word: "Therapeutic", en: "Relating to the healing of disease.", ru: "Терапевтический", uz: "Davolovchi (terapevtik)" },
      { word: "Commensal", en: "Living in close association where one benefits without harming the other.", ru: "Комменсальный", uz: "Kommensal (ziyonsiz yashovchi)" }
    ],
    grammar: {
      title: "Reporting Verbs & Levels of Certainty",
      concept: "Academic texts distinguish between what is 'suspected,' 'suggested,' and 'proven.' This helps evaluate the strength of evidence.",
      mfp: {
        meaning: "Using specific verbs to show the level of truth based on evidence. (0-30% Speculation, 40-70% Possibility, 80-100% Evidence).",
        form: "Subject + Reporting Verb + (that) + Clause.",
        pronunciation: "Stress the stem: sus-PEC-ted, in-VES-ti-ga-ting."
      },
      examples: [
        "Medical practitioners have <b>suspected</b> that the mouth is a mirror... (Low Certainty)",
        "Some studies <b>suggest</b> that oral pathogens may alter microglial cells. (Medium Certainty)",
        "Researchers <b>found</b> that specific signatures... could predict cancer. (High Certainty)"
      ]
    },
    exercises: [
      { 
        id: "e1", title: "Vocab Assessment - Fill in the blanks", type: "gap-fill", description: "Complete the sentences with the correct vocabulary word.",
        content: [
          "The mouth is highly ________, meaning bacteria can enter the blood easily. (vascular)",
          "P. gingivalis is a dangerous ________ found in the gums. (pathogen)",
          "Sugar consumption can lead to ________, an imbalance of bacteria. (dysbiosis)",
          "Doctors hope to use oral microbes for ________ purposes to cure diseases. (therapeutic)",
          "Once in the blood, bacteria can ________ distant organs like the heart. (colonize)"
        ]
      },
      { 
        id: "e2", title: "Vocab Match", type: "matching", description: "Match the word to the meaning.",
        content: [
          "Genomic -> Related to DNA mapping.",
          "Systemic -> Affecting the whole body.",
          "Inflammation -> Body's response to injury (swelling).",
          "Commensal -> Harmless/beneficial coexistence.",
          "Gingival -> Related to the gums."
        ]
      },
      { 
        id: "e3", title: "Vocab Kahoot", type: "kahoot", description: "Select the correct answer (Red/Blue/Yellow/Green).",
        content: [
          "Red: Which word means 'a disease-causing germ'? (Pathogen)",
          "Blue: 'Vascular' refers to...? (Blood vessels)",
          "Yellow: The opposite of a balanced microbiome is...? (Dysbiosis)",
          "Green: 'Systemic' implies the disease is...? (Everywhere in the body)",
          "Red: A 'Therapeutic' approach is focused on...? (Healing)"
        ]
      },
      { 
        id: "e4", title: "Grammar Assessment - Gap Fill", type: "gap-fill", description: "Fill in the correct reporting verb based on the clue.",
        content: [
          "Ancient doctors only ________ (guessed) the connection. -> suspected",
          "The new study ________ (discovered) 27 species of bacteria. -> found",
          "Evidence ________ (proposes) a link to Alzheimer's. -> suggests",
          "Scientists are ________ (looking into) therapeutic uses. -> investigating",
          "The data ________ (shows clearly) a 3.5-fold increase in risk. -> demonstrates/confirms"
        ]
      },
      { 
        id: "e5", title: "Grammar Assessment - Multiple Choice", type: "quiz", description: "Choose the correct option.",
        content: [
          "Which verb shows the strongest evidence? (A. Suspect, B. Suggest, C. Find)",
          "'Implicated in' means: (A. Proven innocent, B. Connected to a crime/problem, C. Cured)",
          "Grammar Check: 'Researchers found that...' is followed by: (A. A full clause, B. An infinitive)",
          "'Hypothesis' pairs best with: (A. Suggest, B. Prove)",
          "'Hard science' turns suspicion into: (A. Fact, B. Theory)"
        ]
      },
      { 
        id: "e6", title: "Grammar Kahoot", type: "kahoot", description: "Identify the Reporting Verb strength.",
        content: [
          "Red: Researchers _____ that bacteria predict cancer. (Found)",
          "Blue: Avicenna _____ the connection. (Suspected)",
          "Yellow: Studies _____ a link to Alzheimer's. (Suggest)",
          "Green: Which is strongest? (Identified)",
          "Red: Which is weakest? (Speculated)"
        ]
      },
      { 
        id: "e7", title: "Word Formation", type: "gap-fill", description: "Change the word form to fit the sentence.",
        content: [
          "GENOME: The ________ sequencing was successful. (Genomic)",
          "INFLAME: The gum tissue showed severe ________. (Inflammation)",
          "SYSTEM: The bacteria entered the ________ circulation. (Systemic)",
          "DIAGNOSE: Saliva is a tool for early ________. (Diagnosis/Diagnostics)",
          "PREVENT: They focus on the ________ of disease. (Prevention)"
        ]
      },
      { 
        id: "e8", title: "Paraphrasing", type: "quiz", description: "Rewrite the sentence keeping the meaning.",
        content: [
          "Text: 'The mouth is highly vascular.' -> Paraphrase: The mouth is rich in blood vessels.",
          "Text: 'P. gingivalis thrives on protein.' -> Paraphrase: This bacterium feeds/eats protein mainly.",
          "Text: 'A subset of pathogens is implicated in severe diseases.' -> Paraphrase: A small group of germs/microbes is linked to serious illnesses.",
          "Text: 'Commensal bacteria convert nitrates.' -> Paraphrase: Beneficial/Friendly bacteria change nitrates into nitric oxide.",
          "Text: 'Hard science.' -> Paraphrase: Concrete scientific evidence/proof."
        ]
      },
      { 
        id: "e9", title: "Pronunciation Drill", type: "pronunciation", description: "Repeat after the audio.",
        content: [
          "Porphyromonas gingivalis: /pɔːr-fɪ-rə-moʊ-nəs dʒɪn-dʒɪ-vɑː-lɪs/ (Stress the 'mo' and 'va')",
          "Microbiome: /maɪ-kroʊ-baɪ-oʊm/",
          "Escherichia nodatum: /ɛ-ʃə-rɪ-ki-ə noʊ-dɑː-təm/",
          "Therapeutic: /θɛr-ə-pjuː-tɪk/ (Tongue between teeth for 'th')"
        ]
      }
    ],
    speaking: {
      part1: {
        title: "Dental Health & Society",
        questions: [
          "Do you think dental health is given enough importance in your country? Why/Why not?",
          "Would you be comfortable using saliva tests instead of blood tests?"
        ]
      },
      part2: {
        title: "Describe a Healthy Habit",
        questions: [
          "Describe a healthy habit you have or would like to have.",
          "You should say:",
          "- What the habit is",
          "- When you started it",
          "- How easy or difficult it is to maintain",
          "- And explain why it is important to you."
        ],
        tips: "Use vocabulary like 'Microbiome', 'Therapeutic', 'Regimen'."
      },
      part3: {
        title: "Medical Science & Diet",
        questions: [
          "How might the discovery of the 'oral microbiome' change how we visit the doctor?",
          "'You are what you eat.' Do you agree that diet is the main factor in health?",
          "Why do you think ancient doctors suspected a link between the mouth and the body without technology?"
        ]
      }
    }
  },
  {
    id: 2,
    title: "Project Airbear: Saving Koalas from the Sky",
    content: `<p class="mb-4"><strong>A</strong> Finding a koala in the wild is notoriously difficult. They are solitary, cryptic animals that spend most of their lives high in the canopy of eucalyptus trees, where their grey-brown fur blends perfectly with the bark. For conservationists trying to monitor populations, this camouflage is a significant hurdle. Traditional visual surveys, where teams of people walk through the bush looking up, are time-consuming, expensive, and often inaccurate. However, a new initiative known as "Project Airbear" is revolutionizing this process by moving the search from the ground to the sky, and shifting the focus from the animals to the trees themselves.</p>
    <p class="mb-4"><strong>B</strong> The core of Project Airbear is hyperspectral imaging. Unlike standard cameras that replicate human vision (red, green, and blue light), hyperspectral sensors capture hundreds of narrow bands of light across the electromagnetic spectrum, including infrared wavelengths invisible to the naked eye. Every object reflects light differently, creating a unique "spectral signature." By mounting these sensors on aircraft or drones, researchers can scan vast tracts of forest and analyze the chemical composition of the canopy below. The technology is sensitive enough to distinguish between different species of eucalyptus trees and even measure the chemical properties of individual leaves.</p>
    <p class="mb-4"><strong>C</strong> This capability is crucial because koalas are extremely fussy eaters. They feed almost exclusively on eucalyptus leaves, but they prefer specific trees that are high in nitrogen (protein) and moisture, and low in toxic compounds called tannins. To a human, two eucalyptus trees might look identical, but to a koala—and a hyperspectral sensor—they are vastly different. By training machine learning algorithms to recognize the spectral signatures of "high-quality" koala food, the Project Airbear team can map the nutritional value of a forest landscape pixel by pixel.</p>
    <p class="mb-4"><strong>D</strong> The applications of this data are profound. Rather than just counting koalas, conservationists can now identify "refugia"—areas of high-quality habitat that are essential for the species' survival during droughts or heatwaves. This is particularly important as climate change alters the chemical composition of leaves, making some forests less nutritious. The maps generated by Airbear allow land managers to prioritize specific areas for protection from logging or development. Furthermore, when rehabilitating injured koalas, wildlife hospitals can use the data to select release sites where the food quality is high, giving the animals the best chance of survival.</p>
    <p class="mb-4"><strong>E</strong> The project has also revealed surprising insights into koala behavior. It turns out that koalas do not simply choose the trees with the most food; they also select trees that offer thermal regulation. In summer, koalas seek out trees with dense canopies that provide shade and are cooler to the touch. The hyperspectral data can measure canopy density and water content, helping researchers predict which forests will act as "thermal life-boats" during extreme heat events. This dual approach—mapping both nutrition and thermal comfort—provides a more holistic view of habitat suitability than ever before.</p>
    <p class="mb-4"><strong>F</strong> While the technology is currently expensive to deploy, the costs are falling as drone technology improves. The researchers believe that hyperspectral monitoring could eventually become a standard tool for monitoring biodiversity globally. Beyond koalas, the same principles could be applied to track the health of other specialist herbivores or to monitor the spread of tree diseases. In a world where biodiversity is declining rapidly, the ability to see the forest and the chemistry of the leaves is a game-changer.</p>`,
    vocab: [
        { word: "Notoriously", en: "Used to emphasize that a quality or fact, typically a bad one, is well known.", ru: "Общеизвестно", uz: "Mashhur tarzda (yomon ma'noda)" },
        { word: "Cryptic", en: "Serving to camouflage an animal in its natural environment.", ru: "Скрытный", uz: "Yashirin / Kamuflyajlangan" },
        { word: "Hyperspectral", en: "Imaging that collects and processes information from across the electromagnetic spectrum.", ru: "Гиперспектральный", uz: "Giperspektral" },
        { word: "Refugia", en: "An area in which a population of organisms can survive through a period of unfavorable conditions.", ru: "Убежища", uz: "Boshpana joylari" },
        { word: "Rehabilitating", en: "Restore (someone) to health or normal life by training and therapy.", ru: "Реабилитация", uz: "Reabilitatsiya qilish" },
        { word: "Canopy", en: "The uppermost branches of the trees in a forest, forming a more or less continuous layer of foliage.", ru: "Крона", uz: "Daraxt tepasi / Soya qismi" },
        { word: "Thermal regulation", en: "The ability of an organism to keep its body temperature within certain boundaries.", ru: "Терморегуляция", uz: "Issiqlikni boshqarish" },
        { word: "Holistic", en: "Characterized by comprehension of the parts of something as intimately interconnected and explicable only by reference to the whole.", ru: "Целостный", uz: "Yaxlit / Umumiy" }
    ],
    grammar: {
        title: "Participle Clauses",
        concept: "Using -ing or -ed clauses to shorten sentences and link ideas efficiently in descriptive writing.",
        mfp: {
            meaning: "To provide extra information about a noun or a related action without starting a new sentence.",
            form: "Present Participle (Verb+ing) for active meaning; Past Participle (Verb+ed/3rd form) for passive meaning.",
            pronunciation: "Participle clauses are often unstressed relative to the main clause, used to flow quickly into the next idea."
        },
        examples: [
          "...visual surveys, where teams of people <b>walk</b> through the bush <b>looking</b> up...",
          "...<b>mounting</b> these sensors on aircraft, researchers can scan vast tracts...",
          "...<b>surpassed</b> only by the gut. (Past participle)"
        ]
    }
  },
  {
    id: 3,
    title: "The Year of the 'Soft Landing'",
    content: `<p class="mb-4">As 2025 draws to a close, economists are engaging in a rare moment of collective relief. The global economy, which began the year under the dark clouds of inflation and geopolitical fragmentation, has largely achieved the coveted "soft landing." Inflation rates in the G7 nations have returned to their 2% targets without precipitating the deep recession that many models predicted. This "immaculate disinflation" has been driven by the unwinding of supply-chain bottlenecks and a stabilization of energy prices. However, while the macroeconomic headline figures are positive, the underlying texture of this recovery suggests a fundamental shift in how the global economy functions.</p>
    <p class="mb-4">One of the most striking trends of 2025 has been the decoupling of GDP growth from energy consumption. For the first time in industrial history, advanced economies grew by an average of 2.3% while their aggregate energy demand fell. This efficiency paradox is partly due to the rapid electrification of transport—EV sales overtook internal combustion engines in Europe this year—but also due to the rise of "intangible growth." A significant portion of economic value is now generated by AI-driven services and digital goods, which require silicon and servers but far less steel and concrete than previous growth cycles.</p>
    <p class="mb-4">However, this transition has not been painless. The "Ozempic Economy"—a term coined to describe the ripple effects of widespread anti-obesity drug usage—has begun to show up in national accounts. Consumption patterns are shifting rapidly; snack food conglomerates and fast-food chains have seen their stock prices tumble as calorie demand drops. Conversely, the healthcare sector is grappling with a paradox: while obesity-related diseases are declining, the cost of funding these lifelong prescriptions is straining public health budgets in Europe and insurance premiums in the US. The economic burden of health has shifted from treating the consequences of disease to paying for its pharmacological prevention.</p>
    <p class="mb-4">Geopolitically, the year was defined by the fragmentation of trade into "trusted blocs." The World Bank reports that trade between allied nations rose by 6%, while trade between geopolitical rivals shrank. While this "friend-shoring" increases supply chain resilience, it comes with a price tag: higher structural costs and reduced efficiency. The era of hyper-globalization, where production simply flowed to the cheapest location, is definitively over. It has been replaced by a "resilience premium," where companies willingly pay more to manufacture goods in politically stable regions.</p>
    <p class="mb-4">Looking ahead to 2026, the primary risk is no longer inflation, but debt. Governments spent heavily to shield voters from the post-pandemic cost-of-living crisis and to subsidize the green transition. As a result, global public debt has reached levels unseen since World War II. With interest rates settling at a "new normal" of 3-4% rather than the near-zero rates of the 2010s, the cost of servicing this debt is eating into fiscal space. Governments will soon face a stark trilemma: raise taxes, cut services, or inflate away the debt. None of these options are politically palatable, suggesting that the economic stability of 2025 may be the calm before a fiscal storm.</p>
    <p class="mb-4">Furthermore, the "AI productivity boom" promised by tech evangelists remains uneven. While coding and creative industries have seen efficiency gains, the physical economy—construction, care work, and logistics—remains stubbornly resistant to automation. This threatens to widen the inequality gap between the "digital elite," whose output is multiplied by AI, and the "analog workforce," whose wages are capped by human physical limits. Bridging this productivity chasm will be the defining economic challenge of the late 2020s.</p>`,
    vocab: [
        { word: "Fragmentation", en: "The process or state of breaking or being broken into small or separate parts.", ru: "Фрагментация", uz: "Parchalanish" },
        { word: "Decoupling", en: "The separation of two things; here, economic growth and energy use.", ru: "Разъединение", uz: "Ajralish" },
        { word: "Intangible", en: "Unable to be touched or grasped; not having physical presence.", ru: "Нематериальный", uz: "Nomoddiy" },
        { word: "Paradox", en: "A seemingly absurd or self-contradictory statement that when investigated may prove to be well founded.", ru: "Парадокс", uz: "Paradoks" },
        { word: "Trilemma", en: "A situation in which a difficult choice has to be made between three alternatives.", ru: "Трилемма", uz: "Trilemma" },
        { word: "Fiscal space", en: "The flexibility of a government in its spending choices.", ru: "Фискальное пространство", uz: "Fiskal imkoniyat" },
        { word: "Precipitating", en: "Cause (an event or situation, typically one that is bad or undesirable) to happen suddenly, unexpectedly, or prematurely.", ru: "Ускорять", uz: "Tezlashtirmoq" },
        { word: "Aggregate", en: "Formed or calculated by the combination of many separate units or items; total.", ru: "Совокупный", uz: "Umumiy / Yig'ma" }
    ],
    grammar: {
        title: "Nominalisation",
        concept: "Academic writing often turns actions (verbs) and descriptions (adjectives) into concepts (nouns) to make the text more formal, concise, and objective.",
        mfp: {
            meaning: "Converting events or qualities into things (nouns) to discuss them as abstract concepts.",
            form: "Adding suffixes like -tion, -ment, -ness, -ity to verbs or adjectives.",
            pronunciation: "Stress often shifts to the syllable before the suffix (e.g., eLECtric -> electrifiCAtion)."
        },
        examples: [
            "The <b>electrification</b> of transport... (from electrify)",
            "The <b>unwinding</b> of supply-chain bottlenecks...",
            "...geopolitical <b>fragmentation</b>...",
            "...<b>stabilization</b> of energy prices."
        ]
    }
  }
];

export const QUESTIONS: QuestionSet = {
  1: [
      {id: "q1", type: "TFNG", text: "The oral microbiome contains a larger variety of microbial species than the gut microbiome.", answer: "FALSE", detail: "Passage says: 'surpassed only by the gut', meaning the gut has more."},
      {id: "q2", type: "TFNG", text: "Avicenna was the first person to use genomic sequencing to study oral health.", answer: "FALSE", detail: "Avicenna suspected it 1000 years ago, but sequencing is modern."},
      {id: "q3", type: "TFNG", text: "Porphyromonas gingivalis is unusual because it feeds on protein rather than carbohydrates.", answer: "TRUE", detail: "Text: 'Unlike most... prefers protein'"},
      {id: "q4", type: "TFNG", text: "Oral bacteria can enter the bloodstream only if a person has undergone dental surgery.", answer: "FALSE", detail: "Text: 'When gums bleed during brushing or flossing... it creates a portal.'"},
      {id: "q5", type: "TFNG", text: "Oral pathogens have been definitively proven to cause Alzheimer's disease.", answer: "FALSE", detail: "Text says 'some studies suggest... potential', not definitive proof."},
      {id: "q6", type: "TFNG", text: "Butyrate is a fatty acid produced by some oral microbes that reduces inflammation.", answer: "TRUE", detail: "Text: 'produce... butyrate... potent anti-inflammatory properties.'"},
      {id: "q7", type: "GAP", text: "The mouth is rich in [INPUT], which allows bacteria to enter the blood.", answer: "blood vessels", detail: "Text: 'The mouth is highly vascular, meaning it is rich in blood vessels.'"},
      {id: "q8", type: "GAP", text: "This often happens when gums bleed during daily activities like [INPUT].", answer: "brushing", detail: "Text: '...during brushing or flossing'"},
      {id: "q9", type: "GAP", text: "Bacteria can travel to the heart and are found in [INPUT] inside arteries.", answer: "plaques", detail: "Text: '...found in the plaques clogging the arteries'"},
      {id: "q10", type: "GAP", text: "In the brain, they may affect [INPUT], which are cells responsible for immune defense.", answer: "microglial cells", detail: "Text: 'alter microglial cells'"},
      {id: "q11", type: "GAP", text: "Sugar causes [INPUT], an imbalance in the microbial community.", answer: "dysbiosis", detail: "Text: 'cause cavities and dysbiosis'"},
      {id: "q12", type: "GAP", text: "Vegetables containing [INPUT] are beneficial because bacteria convert them into nitric oxide.", answer: "nitrates", detail: "Text: 'plant-derived nitrates found in leafy greens'"},
      {id: "q13", type: "GAP", text: "This process helps to lower [INPUT].", answer: "blood pressure", detail: "Text: 'relax blood vessels and lower blood pressure'"}
  ],
  2: [
      {id: "q14", type: "MCQ", text: "Paragraph A Heading", options: ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"], answer: "ii", detail: "The difficulty of spotting koalas manually"},
      {id: "q15", type: "MCQ", text: "Paragraph B Heading", options: ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"], answer: "v", detail: "Using light to analyze tree chemistry"},
      {id: "q16", type: "MCQ", text: "Paragraph C Heading", options: ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"], answer: "vii", detail: "Mapping nutrition to save the species"},
      {id: "q17", type: "MCQ", text: "Paragraph D Heading", options: ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"], answer: "ix", detail: "Helping in releasing rehabilitated animals"},
      {id: "q18", type: "MCQ", text: "Paragraph E Heading", options: ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"], answer: "i", detail: "How koalas choose trees to stay cool"},
      {id: "q19", type: "MCQ", text: "Paragraph F Heading", options: ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"], answer: "iii", detail: "The future global potential"},
      {id: "q20", type: "MCQ", text: "According to the text, traditional visual surveys are:", options: ["harmful", "unable to detect at night", "hindered by camouflage", "more accurate"], answer: "hindered by camouflage", detail: "camouflage is a significant hurdle"},
      {id: "q21", type: "MCQ", text: "Hyperspectral sensors differ because they:", options: ["see through trunks", "capture invisible wavelengths", "are lighter", "black and white"], answer: "capture invisible wavelengths", detail: "capture... including infrared wavelengths invisible to naked eye"},
      {id: "q22", type: "MCQ", text: "Koalas prefer eucalyptus leaves that are:", options: ["low nitrogen/high tannin", "high moisture/low nitrogen", "high nitrogen/low tannins", "dry/crunchy"], answer: "high nitrogen/low tannins", detail: "high in nitrogen (protein) and moisture, and low in... tannins"},
      {id: "q23", type: "MCQ", text: "Thermal life-boats refers to:", options: ["forests providing protection", "special cages", "ponds", "trees releasing vapor"], answer: "forests providing protection", detail: "forests will act as... during extreme heat events"},
      {id: "q24", type: "GAP", text: "Although costly, price expected to drop as [INPUT] technology gets better.", answer: "drone", detail: "as drone technology improves"},
      {id: "q25", type: "GAP", text: "Experts hope this method will become standard for tracking [INPUT] around the world.", answer: "biodiversity", detail: "monitoring biodiversity globally"},
      {id: "q26", type: "GAP", text: "Besides koalas, it could be used to monitor tree [INPUT].", answer: "diseases", detail: "monitor the spread of tree diseases"}
  ],
  3: [
       {id: "q27", type: "TFNG", text: "The economic recession in 2025 was much worse than economists had predicted.", answer: "NO", detail: "Text: 'without precipitating the deep recession that many models predicted'"},
       {id: "q28", type: "TFNG", text: "Advanced economies have managed to grow their GDP while using less energy.", answer: "YES", detail: "Text: 'grew... while their aggregate energy demand fell'"},
       {id: "q29", type: "TFNG", text: "The rise of electric vehicles is the sole reason for the decrease in energy demand.", answer: "NO", detail: "Text: 'partly due to... but also due to...'"},
       {id: "q30", type: "TFNG", text: "The consumption of snack foods has increased due to the stress of the economic situation.", answer: "NO", detail: "Text: 'stock prices tumble as calorie demand drops'"},
       {id: "q31", type: "TFNG", text: "Friend-shoring makes supply chains more resilient but also more expensive.", answer: "YES", detail: "Text: 'increases resilience, it comes with a price tag: higher costs'"},
       {id: "q32", type: "TFNG", text: "Governments currently have plenty of money available to pay off their debts easily.", answer: "NO", detail: "Text: 'cost of servicing this debt is eating into fiscal space'"},
       {id: "q33", type: "MCQ", text: "Immaculate disinflation refers to...", options: ["Reducing inflation while causing a recession", "Reducing inflation without a recession", "Increasing inflation to stimulate growth", "Stabilizing energy prices only"], answer: "Reducing inflation without a recession", detail: "Reducing inflation without recession"},
       {id: "q34", type: "MCQ", text: "Ozempic Economy has resulted in...", options: ["Increased gym memberships", "Rise in organic food sales", "Growth in fast-food stocks", "Financial losses for snack food companies"], answer: "Financial losses for snack food companies", detail: "financial losses for fast-food..."},
       {id: "q35", type: "MCQ", text: "End of hyper-globalization means...", options: ["Companies prioritize stability over lowest cost", "Trade between all nations increases", "Manufacturing moves back to 2010 levels", "Shipping costs decrease significantly"], answer: "Companies prioritize stability over lowest cost", detail: "companies prioritize stability"},
       {id: "q36", type: "MCQ", text: "Analog workforce risks falling behind because...", options: ["They refuse to use computers", "Their wages are increasing faster than AI", "Physical labor cannot be multiplied by AI", "They are moving to trusted blocs"], answer: "Physical labor cannot be multiplied by AI", detail: "physical labor cannot be multiplied by AI"},
       {id: "q37", type: "MCQ", text: "Efficiency paradox means:", options: ["Using more energy to get less growth", "GDP growth with lower energy demand", "Electric vehicles using more oil", "Factories moving to space"], answer: "GDP growth with lower energy demand", detail: "Value up, resources down"},
       {id: "q38", type: "MCQ", text: "Challenge for healthcare:", options: ["Lack of doctors", "Ineffective drugs", "High cost of funding preventative drugs", "Too many hospitals"], answer: "High cost of funding preventative drugs", detail: "Cost of funding"},
       {id: "q39", type: "MCQ", text: "Trilemma regarding debt:", options: ["Buy, Sell, Hold", "Raise taxes, cut services, or inflate debt", "Energy, Transport, AI", "Inflation, Recession, Stagnation"], answer: "Raise taxes, cut services, or inflate debt", detail: "Taxes vs Services vs Inflation"},
       {id: "q40", type: "MCQ", text: "Writer's outlook for 2026:", options: ["Optimistic about AI, worried about debt", "Pessimistic about everything", "Worried about aliens", "Expecting deflation"], answer: "Optimistic about AI, worried about debt", detail: "Optimistic about AI, worried about debt"}
  ]
};