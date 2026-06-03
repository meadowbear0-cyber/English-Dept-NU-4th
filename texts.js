// texts.js — Full exam-ready content for all 15 prescribed texts
// National University B.A. Honours English 4th Year

const TEXTS = {};

// ─── Helper ───
function addText(obj) { TEXTS[obj.id] = obj; }

// ═══════════════════════════════════════════════════════
// 241101 · NINETEENTH CENTURY NOVEL
// ═══════════════════════════════════════════════════════

addText({
  id: "pride-and-prejudice",
  paper: "241101", paperTitle: "Nineteenth Century Novel",
  type: "Novel", title: "Pride and Prejudice", author: "Jane Austen", year: 1813,

  summary: [
    "Jane Austen's Pride and Prejudice (1813) is set in rural Hertfordshire, England, during the Regency era. It centres on the Bennet family — a mother, a passive father, and five daughters — whose economic security depends entirely on marrying well, since the family estate is entailed to a male cousin. Mrs. Bennet's obsession with marrying her daughters to wealthy men is not simply comic but deeply logical within the social system Austen depicts.",

    "The second daughter Elizabeth Bennet is the novel's heroine: witty, perceptive, and fiercely independent. When the wealthy Mr. Bingley arrives at nearby Netherfield Park with his prouder friend Mr. Darcy, Bingley is immediately attracted to the gentle Jane Bennet. Darcy, however, insults Elizabeth at a ball, commenting she is 'not handsome enough to tempt me.' This insult plants the seed of her strong dislike of him.",

    "Meanwhile, the obsequious clergyman Mr. Collins proposes to Elizabeth, who refuses him despite her mother's fury. Collins quickly proposes to Charlotte Lucas, who accepts out of pragmatic desire for financial security — a loveless marriage that troubles Elizabeth. A charming officer, Mr. Wickham, further prejudices Elizabeth against Darcy with a plausible but false account of being cheated of his inheritance by Darcy.",

    "Darcy, despite himself, falls in love with Elizabeth and makes an arrogant first proposal — declaring his love while insulting her family's inferiority. Elizabeth rejects him furiously, accusing him of cruelty to both Wickham and Bingley. Darcy then writes Elizabeth a long explanatory letter: he reveals Wickham's true character (he squandered his inheritance, tried to elope with Darcy's 15-year-old sister for her fortune), and explains that he separated Bingley from Jane because he genuinely believed Jane was indifferent.",

    "Reading this letter is the novel's turning point. Elizabeth is struck by the realisation that she has been entirely wrong — about Wickham, about Darcy, about her own judgment. 'Till this moment I never knew myself,' she thinks. She visits Darcy's magnificent estate Pemberley with her aunt and uncle, sees him treat guests with genuine warmth, and begins to fall in love.",

    "Then Lydia, the youngest Bennet sister, runs off with Wickham — a scandal threatening to destroy the family's reputation. Darcy secretly finds the couple in London, pays Wickham's debts, and funds the marriage without seeking any acknowledgment. Elizabeth learns the truth from her aunt and is overwhelmed with gratitude and love. Lady Catherine de Bourgh visits to forbid the match, but her interference only confirms to Darcy that Elizabeth may be willing to accept him. He proposes humbly a second time; she accepts with joy.",

    "The novel ends with two marriages — Elizabeth and Darcy, Jane and Bingley. Austen uses comedy, irony, and precise social observation to explore how pride and prejudice blind people to each other's true nature, and argues that self-knowledge, honesty, and moral integrity are the foundations of genuine happiness."
  ].join("\n\n"),

  themes: [
    {
      title: "Social Class and the Marriage Market",
      detail: [
        "In Pride and Prejudice, social class is not merely background but the engine driving almost every character's motivation and decision. The novel is set in a world where a woman's entire future depended on whom she married. The Bennet family is caught in a particularly precarious position: they are genteel but not wealthy, and since the estate is entailed to a male heir (Mr. Collins), the daughters will be left without home or income when Mr. Bennet dies. This economic reality makes Mrs. Bennet's obsession with marrying her daughters to wealthy men not merely comic but deeply logical.",

        "Darcy embodies aristocratic class rigidity at its most extreme. His famous refusal to dance with Elizabeth at the first ball is not merely personal rudeness but class snobbery disguised as social decorum. When he eventually proposes, he does so while insulting her family — referring to the 'inferiority of your connections' and the 'degradation' of the match. His pride is thoroughly class-based: he has been raised to believe his social position makes him superior to ordinary human claims of feeling.",

        "Lady Catherine de Bourgh is the novel's most extreme embodiment of class arrogance. She visits Longbourn to forbid Elizabeth from marrying Darcy, declaring that Elizabeth would pollute 'the shades of Pemberley' — she cannot conceive that personal merit could outweigh social rank. Her intervention is the novel's satirical climax: class arrogance so extreme it becomes self-defeating.",

        "Austen's irony operates throughout: the opening sentence — 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife' — is immediately ironic. It is not a truth universally acknowledged but a truth universally assumed by anxious mothers. The real 'truth' is that it is the women — economically vulnerable, socially constrained — who are in desperate need of wealthy husbands.",

        "Yet Austen does not simply condemn the class system; she rewards those who combine class privilege with personal virtue. Darcy becomes worthy of Elizabeth when he acts generously without seeking credit. The Gardiners — who are 'in trade,' socially below the Bennets — are the most sensible and respectable characters in the novel. Austen's final argument: class is not destiny; character matters more."
      ].join("\n\n")
    },
    {
      title: "Pride — Darcy's and Elizabeth's",
      detail: [
        "Pride is the first word of the novel's title, and it is not merely Darcy's failing — it is shared between him and Elizabeth in different forms. The novel traces how both must overcome their particular variety of pride before they can be worthy of each other.",

        "Darcy's pride is the more visible and socially damaging. It is the pride of a man raised in wealth and aristocratic privilege, who has been told since childhood that his social position makes him exceptional. This pride manifests as social arrogance — his refusal to dance with those beneath his station, his cavalier attitude toward the Bennets' standing, and his arrogant first proposal. What makes Darcy's pride interesting, however, is that he is not simply a villain. He has genuine virtues — loyalty, generosity, honesty, and deep care for those he loves. His pride distorts these virtues, making him express them in ways that wound rather than attract.",

        "Elizabeth's pride is subtler but equally dangerous. She prides herself on being a keen observer of human character — on seeing through surfaces to the truth beneath. This intellectual self-confidence makes her charming and witty but also deeply vulnerable to prejudice. When Wickham presents his plausible, flattering account of Darcy's cruelty, Elizabeth accepts it instantly — partly because it confirms the judgment she has already formed. She does not question Wickham's motives or seek corroborating evidence. Her pride in her own perceptiveness has blinded her precisely where she thinks herself most clear-sighted.",

        "Darcy's letter after Elizabeth's rejection is the instrument by which both characters begin to overcome their pride. Darcy, stung by her accusation that he has not behaved as a 'gentleman,' is forced to examine his own conduct. Elizabeth, confronted with evidence of her own misjudgment, faces the painful truth: 'She had been blind, partial, prejudiced, absurd.' Her willingness to acknowledge her own failure — rather than defend it — is what ultimately makes her worthy of Darcy's love.",

        "By the novel's end, Darcy's second proposal is gentle and without condescension. And Elizabeth has learned that her first impressions, however confident, are not reliable. The novel's conclusion suggests that genuine self-knowledge is the foundation of genuine love."
      ].join("\n\n")
    },
    {
      title: "Prejudice — First Impressions and Their Costs",
      detail: [
        "The novel was originally titled 'First Impressions' — a title that announces its central concern more baldly. Prejudice, in Austen's world, is not primarily racial or social hostility in the modern sense; it is the tendency to form fixed judgments quickly and then refuse to revise them in the face of new evidence.",

        "Elizabeth's prejudice against Darcy begins the moment he insults her at the first ball. What is psychologically acute about Austen's portrayal is that Elizabeth's prejudice then shapes every piece of information she subsequently receives. When Wickham presents his false account, Elizabeth believes it instantly because it fits the narrative of Darcy-as-villain she has already constructed. She does not notice inconsistencies in Wickham's tale; she does not wonder why he volunteers such private information to a stranger; she does not weigh his account against observable evidence of Darcy's actual conduct.",

        "This is the mechanics of prejudice as Austen understands it: once a judgment is formed, evidence is no longer evaluated neutrally. It is sifted through the pre-existing conviction, and anything that confirms it is retained while anything that challenges it is dismissed. Jane, by contrast, is almost pathologically charitable — she refuses to believe ill of anyone, even after Wickham's duplicity is confirmed. Austen presents both extremes as problematic: Jane's excessive charity makes her equally blind to reality.",

        "The remedy for prejudice is the painful discipline of self-examination. When Elizabeth reads Darcy's letter, she goes through it again and again, initially resisting its conclusions, then gradually being forced to admit their justice. The process is uncomfortable — it requires her to see herself as mistaken, foolish, and unjust — but it is morally necessary. Her willingness to undergo this self-examination distinguishes her from characters like Lady Catherine, who is entirely incapable of revising her prejudices.",

        "Prejudice in the novel is also social. The neighbourhood prejudges Jane's gentleness as coldness. Darcy's prejudice against the Bennet family as socially inferior costs him Elizabeth's love and nearly costs him the most admirable person he has ever met. Austen's argument: prejudice of all kinds blinds us to what is most worth seeing."
      ].join("\n\n")
    },
    {
      title: "Marriage — Love, Convenience, and the Spectrum Between",
      detail: [
        "Marriage in Pride and Prejudice is not merely a romantic institution — it is an economic and social necessity, particularly for women who had virtually no independent means of livelihood in early 19th-century England. Austen presents a spectrum of marriages in the novel, each representing a different possible relationship between love, economic necessity, and social calculation.",

        "At one extreme is Charlotte Lucas's marriage to Mr. Collins. Charlotte is intelligent and realistic: she is twenty-seven, not wealthy, and knows her chances of a better offer are slim. When Collins proposes, Charlotte accepts promptly. Her calculation is rational and her marriage functions tolerably — she manages Collins skillfully, secures a comfortable home, and is not unhappy. Yet Elizabeth is disturbed by this: Charlotte has settled for security at the cost of any possibility of genuine companionship or love.",

        "At the other extreme is Lydia and Wickham's marriage — founded on excitement and physical attraction, with no respect, no deep affection, and no economic foundation. Darcy has paid Wickham to marry Lydia; the marriage will be miserable. The parents' union provides a third cautionary model: Mr. Bennet married Mrs. Bennet because she was young and pretty; he soon discovered she was foolish. His response has been ironic detachment and private mockery — a dereliction of his parental duties that contributes directly to Lydia's disaster.",

        "Against these failed or compromised unions, Austen sets the Elizabeth-Darcy match as her ideal. It combines genuine love and mutual admiration with economic security, intellectual compatibility, and — crucially — shared respect. Both have had to grow and change to deserve each other. Austen implies that a good marriage is not merely a matter of feeling but of character: it requires two people honest enough to see each other clearly and humble enough to continue learning from each other.",

        "Austen's treatment of marriage is comic on the surface but deeply serious underneath. She is arguing, in the vocabulary of her era, for something radical: that women deserve to marry for love and mutual respect, not simply for security, and that men who seek only beauty or fortune are as foolish as women who seek only wealth."
      ].join("\n\n")
    },
    {
      title: "Female Independence and Irony as Social Critique",
      detail: [
        "Elizabeth Bennet is one of literature's great assertions of female selfhood. Her independence is not political in the modern sense — she does not seek legal rights or social revolution — but it is profoundly personal: she insists on her right to be seen, valued, and treated as a full human being regardless of her poverty, her plainness, and her social position.",

        "Elizabeth's independence manifests in multiple ways. She refuses Mr. Collins despite her mother's fury and her family's financial vulnerability. She refuses to be intimidated by Lady Catherine. She argues with Darcy, challenges his opinions, and laughs at pomposity wherever she finds it. She is not passive in the face of social expectation; she is a conscious, critical intelligence navigating a world that tries to reduce her to a marriageable object.",

        "Austen's primary literary weapon is irony — the gap between what is said and what is meant, between how characters present themselves and what they actually are, between the novel's surface comedy and its serious moral analysis. The very first sentence is ironic: presenting a social assumption as a universal truth, mocking the world in which the novel takes place. Collins is perhaps the purest object of Austen's irony: his pompous speeches condemn him without any authorial comment — Austen simply transcribes his obsequiousness with deadpan accuracy.",

        "The novel's greatest structural irony is that Darcy, who appears to be the villain of the early chapters, is revealed as its moral hero; Wickham, who appears as the hero, is revealed as its most dishonourable character. Austen uses this reversal to dramatise her central argument about first impressions and the danger of trusting surfaces.",

        "Mrs. Bennet, Lydia, and Lady Catherine represent different failures of female character within a constrained world. Mrs. Bennet has internalised the economic logic of her society but applies it vulgarly and counterproductively. Lydia is pure appetite without judgment. Lady Catherine has power but uses it to enforce the very hierarchies that oppress women like Elizabeth. Against these, Austen sets Elizabeth as her feminist ideal: a woman who demands to be treated as a full human being and insists on marrying for love and genuine respect."
      ].join("\n\n")
    }
  ],

  quotes: [
    { text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.", significance: "The novel's famous ironic opening. The 'truth' is not universal at all — it is a social assumption held by economically anxious mothers. Austen immediately signals the gap between social ideology and reality that the novel will explore throughout." },
    { text: "She is tolerable, but not handsome enough to tempt me.", significance: "Darcy's dismissal of Elizabeth at the first ball — spoken within her hearing. It is the insult that triggers Elizabeth's prejudice and sets the central dramatic tension in motion. It also perfectly illustrates Darcy's class-based arrogance at this stage of the novel." },
    { text: "I could easily forgive his pride, if he had not mortified mine.", significance: "Elizabeth to Jane, early in the novel. This line reveals that Elizabeth's own pride is wounded — ironically suggesting she and Darcy are more alike than either will admit. It is the novel's first hint that pride is not only Darcy's problem." },
    { text: "In vain have I struggled. It will not do. My feelings will not be repressed. You must allow me to tell you how ardently I admire and love you.", significance: "Darcy's first proposal — a masterclass in backhanded declaration. He opens with his own struggle against his feelings rather than with Elizabeth's attractiveness. The proposal is sincere but its manner is a study in pride and condescension." },
    { text: "Till this moment I never knew myself.", significance: "Elizabeth's inner realisation after reading Darcy's letter. The turning point of the novel — she recognises her own prejudice and her willingness to believe Wickham over Darcy. Self-knowledge is the moral core of the novel, and this is the moment it arrives." },
    { text: "You have bewitched me, body and soul, and I love, I love, I love you.", significance: "Darcy's second proposal — utterly transformed from the first. There is no condescension, no mention of her inferior connections. He has shed his pride. This transformation is what the novel's entire dramatic arc has been building toward." }
  ],

  importantQuestions: [
    "Discuss the theme of social class in Pride and Prejudice.",
    "Analyse the character of Elizabeth Bennet as a representative of female independence.",
    "How does Austen use irony as a narrative and critical tool in the novel?",
    "Discuss the theme of pride with reference to both Darcy and Elizabeth.",
    "Write a character sketch of Mr. Darcy, tracing his development throughout the novel.",
    "Discuss the role of marriage in Pride and Prejudice — what different models does Austen present?",
    "How does prejudice function in the novel? Discuss with specific examples.",
    "Compare and contrast the characters of Jane and Elizabeth Bennet.",
    "Write a short note on Mrs. Bennet.",
    "Write a short note on Mr. Collins.",
    "Discuss the significance of Darcy's letter to Elizabeth.",
    "What role does Lady Catherine de Bourgh play in the novel?"
  ],

  rememberPoints: [
    "Published 1813 — originally titled 'First Impressions' (written 1796-97).",
    "Set in Hertfordshire, England — Longbourn is the Bennet estate.",
    "Five Bennet sisters: Jane, Elizabeth, Mary, Kitty, Lydia.",
    "The estate is entailed to Mr. Collins — drives the urgency of the marriage plot.",
    "Wickham's villainy: squandered inheritance, tried to elope with Georgiana Darcy (age 15), ran off with Lydia.",
    "Darcy secretly pays Wickham's debts and arranges the Lydia-Wickham marriage — without seeking acknowledgment.",
    "Lady Catherine de Bourgh is Darcy's aunt; her interference paradoxically helps bring him and Elizabeth together.",
    "Charlotte Lucas marries Collins for security — a deliberately unromantic but rational choice Austen presents without simple condemnation.",
    "Pemberley — Darcy's estate in Derbyshire — symbolises his true character: magnificent but not ostentatious.",
    "The Gardiners (Elizabeth's aunt and uncle in trade) are the most sensible characters — yet socially below the Bennets.",
    "Austen never married herself — her own experience of social and romantic constraint informs the novel deeply.",
    "The novel is a comedy of manners — social form and behaviour are scrutinised with forensic humour throughout."
  ]
});
addText({
  "id": "the-second-coming",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "The Second Coming",
  "author": "W.B. Yeats",
  "year": 1919,
  "summary": "Written in January 1919 after World War I and amid the Irish War of Independence, 'The Second Coming' is Yeats's most famous prophetic poem. It draws on his occult system of gyres — spiralling historical cycles — to declare that the Christian era is ending and a terrifying new age is about to begin.\n\nThe first stanza depicts the present: a falcon has spiralled so far from the falconer that it can no longer hear him — a world that has lost its governing principle. 'Things fall apart; the centre cannot hold; Mere anarchy is loosed upon the world.' The observation that 'The best lack all conviction, while the worst / Are full of passionate intensity' describes the dangerous asymmetry of political crisis.\n\nThe second stanza shifts to vision. Yeats has a vision rising from the spiritus mundi (world spirit) of a vast, slow shape moving through a desert: 'A shape with lion body and the head of a man, / A gaze blank and pitiless as the sun.' This Sphinx-like creature — ancient, indifferent, powerful — is stirring to life after twenty centuries of sleep. The poem ends with a question: 'And what rough beast, its hour come round at last, / Slouches towards Bethlehem to be born?' Yeats does not answer. The verb slouches is perfectly chosen: neither triumphant march nor swift approach of a saviour, but something heavy and inevitable, carrying no glory.",
  "themes": [
    {
      "title": "Historical Apocalypse and the Theory of Gyres",
      "detail": "Yeats's theory of gyres — developed in A Vision (1925) — holds that history moves in spiralling cycles of approximately 2,000 years. At the moment one gyre reaches its fullest expression, its antithetical opposite is born within it. The Christian era — which began with Christ's birth — was, Yeats believed, coming to an end by 1919.\n\nChristianity represented mercy, love, humility, the inner life, and the spiritual over the material. These values had shaped Western civilisation for two millennia. But every gyre eventually exhausts itself — its centre begins to weaken, its governing principles lose their force, and the opposite energy begins to emerge. The carnage of World War I, the political upheaval across Europe — all of this was evidence that the Christian gyre was ending.\n\nWhat would replace it? Something antithetical to Christianity: where Christianity valued love, the new era would value power; where Christianity emphasised mercy, the new era would emphasise pitilessness. The rough beast slouching toward Bethlehem embodies this antithetical energy.\n\nThis theory gives the poem its peculiar quality of inevitability. The tone is not hopeful that the crisis can be averted — Yeats does not call for moral reformation. The gyres turn regardless of human will. The poem is prophetic in the ancient sense: it announces what is coming, not what could be prevented."
    },
    {
      "title": "The Collapse of Civilisational Order",
      "detail": "The opening image — the falcon spiralling beyond the reach of the falconer — captures the central problem of 1919: the breakdown of authority, tradition, and the bonds that hold a society together.\n\nFalconry requires a relationship of training, trust, and control between bird and master. The falcon that can no longer hear the falconer is no longer trained but wild — unpredictable, ungovernable, dangerous. For Yeats, this is what has happened to Western civilisation: the institutions and values that once governed it — the Church, the monarchy, traditions of civilised conduct — have lost their authority.\n\n'Things fall apart; the centre cannot hold' — one of the defining phrases of civilisational crisis in the 20th and 21st centuries. When the centre weakens, the elements it held together fly apart. 'Mere anarchy' is pure, unqualified anarchy: the complete absence of governing principle.\n\n'The best lack all conviction, while the worst / Are full of passionate intensity' — one of the most quoted observations in 20th-century poetry. It describes with uncomfortable accuracy the dynamic of political crisis in every era: thoughtful people are paralysed by complexity while violent extremists are energised and effective. This asymmetry between the thoughtful and the fanatical is one of the most dangerous features of political crisis."
    },
    {
      "title": "The Rough Beast — The Antichrist of History",
      "detail": "The rough beast of the poem's final lines is Yeats's most arresting and deliberately mysterious image. A lion's body, a human head, a gaze 'blank and pitiless as the sun.' It moves through the desert with the slow inevitability of something that has been waiting for its moment.\n\nThe image evokes the Sphinx of ancient Egypt — a creature with a lion's body and a human head, an image of inhuman power and inscrutable intelligence. By giving the beast Sphinx-like qualities, Yeats connects the coming era to a pre-Christian civilisation — something older and more primal than the Western tradition that is ending.\n\n'Twenty centuries of stony sleep' refers to the Christian era itself — the rough beast has been sleeping for 2,000 years, disturbed into awakening by the turning of the historical gyres. This is Yeats's most radical inversion of Christian eschatology: the Second Coming that Christian tradition anticipates is replaced by the coming of something utterly opposed to Christ's values.\n\nThe verb slouches is the poem's most precisely chosen word. The beast does not march or advance — it slouches: heavy, slovenly, irresistible. There is no grandeur in its movement. Its destination — Bethlehem — is where the new antithetical era will begin. Yeats deliberately does not name the beast: it could be fascism, the Soviet state, or the general principle of mass political violence."
    }
  ],
  "quotes": [
    {
      "text": "Things fall apart; the centre cannot hold; / Mere anarchy is loosed upon the world.",
      "sig": "The poem's most quoted lines — the diagnosis of civilisational collapse. 'The centre cannot hold' has become the defining phrase of political crisis in 20th-century discourse, applied to every era of breakdown."
    },
    {
      "text": "The best lack all conviction, while the worst / Are full of passionate intensity.",
      "sig": "One of the most quoted observations in 20th-century poetry — the dangerous asymmetry of political crisis. Thoughtful people are paralysed by complexity; fanatics are energised by certainty. Applies to every era of political extremism."
    },
    {
      "text": "A shape with lion body and the head of a man, / A gaze blank and pitiless as the sun.",
      "sig": "The rough beast — Sphinx-like, ancient, and indifferent. 'Blank and pitiless' contrasts absolutely with the compassionate gaze of the Christian God. The new era will be characterised by cosmic indifference and pitiless power."
    },
    {
      "text": "And what rough beast, its hour come round at last, / Slouches towards Bethlehem to be born?",
      "sig": "The poem's closing question — deliberately unanswered. 'Slouches' is perfectly chosen: not marching or striding but heavy and irresistible. The beast heads to Bethlehem to inaugurate a new, antithetical era."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Second Coming'.",
    "Discuss Yeats's theory of gyres with reference to the poem.",
    "What is the significance of the 'rough beast'?",
    "Analyse the imagery of 'The Second Coming' — falcon, gyre, rough beast, Bethlehem.",
    "How does Yeats present the theme of historical crisis?",
    "What does Yeats mean by 'the centre cannot hold'?"
  ],
  "rememberPoints": [
    "Written January 1919 — after WWI, during the Irish War of Independence.",
    "Published 1920; collected in Michael Robartes and the Dancer (1921).",
    "Two stanzas: first describes present collapse; second presents the prophetic vision.",
    "Gyres = Yeats's theory of spiralling 2,000-year historical cycles (from A Vision, 1925).",
    "The falcon-falconer image: civilisation spinning beyond its governing authority.",
    "'Spiritus mundi' = world spirit from which the vision rises.",
    "The rough beast has a lion's body and a human head — Sphinx-like.",
    "Heading toward Bethlehem: the birthplace of Christ — a radical ironic inversion.",
    "'Slouches' — not marching or advancing but heavy and inevitable.",
    "Most quoted 20th-century poem — applied to every subsequent political crisis."
  ]
});

addText({
  "id": "the-love-song-of-prufrock",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "The Love Song of J. Alfred Prufrock",
  "author": "T.S. Eliot",
  "year": 1915,
  "summary": "Written between 1910 and 1911, 'The Love Song of J. Alfred Prufrock' was published in 1915 in Poetry magazine — Eliot's first major publication. It is now recognised as one of the founding texts of Anglo-American Modernism.\n\nThe poem is a dramatic monologue in which the timid, middle-aged Prufrock addresses an unnamed companion as he walks through a sordid city toward a social gathering. An epigraph from Dante's Inferno — spoken by a soul in Hell who speaks freely because he believes no one will ever leave alive to report his words — immediately frames the poem as a confession from a living hell of self-consciousness and social paralysis.\n\nPrufrock wants to ask 'an overwhelming question' — possibly a declaration of love — but is paralysed by self-doubt. He asks 'Do I dare?' and 'How should I begin?' repeatedly but never acts. He imagines walking through the city toward the gathering and back again endlessly without ever arriving or saying anything significant. The women at the gathering 'come and go / Talking of Michelangelo' — using cultural reference as mere social decoration.\n\nThe poem is rich in self-deprecating literary allusion. Prufrock compares himself to John the Baptist (head brought on a platter) but retreats: 'I am not a prophet.' He denies being Hamlet: 'No! I am not Prince Hamlet, nor was meant to be; / Am an attendant lord.' Hamlet, whatever his faults, acts. Prufrock is merely present, verbose, and ultimately irrelevant.\n\nThe poem ends with Prufrock imagining the mermaids — figures of beauty, romance, and the imagination — singing to each other. 'I do not think that they will sing to me.' Human voices — the tea parties and drawing rooms — wake him, and he drowns. The final image is of drowning in ordinary reality: the social world that has trapped him is also the world that kills him.",
  "themes": [
    {
      "title": "Paralysis, Indecision, and the Inability to Act",
      "detail": "Paralysis is Prufrock's defining quality and the poem's central subject. He is a man who thinks intensely but cannot translate thought into action. The poem is the drama of his paralysis: we experience his hesitations, his self-interruptions, his constant retreat from the moment of action.\n\nSocial paralysis: Prufrock imagines how he will appear to the women at the gathering — his thinning hair, his thin arms and legs — and sees himself through their eyes as slightly absurd. This social self-consciousness prevents him from acting spontaneously. Every potential action is rehearsed mentally, seen from outside, and found wanting before it is even attempted.\n\nExistential paralysis: the 'overwhelming question' is never specified, but its weight paralyses him. He has something important to communicate but he cannot find the moment or the courage. He has 'measured out' his life in 'coffee spoons' — in the tiny, repetitive gestures of social routine — rather than in any significant action.\n\nTemporal paralysis: 'There will be time, there will be time' — Prufrock endlessly defers the moment of action by assuring himself that time remains. But the poem's movement suggests that time is running out: he is middle-aged, he grows old, he will wear his trousers rolled.\n\nThe repeated questions — 'Do I dare?', 'How should I presume?', 'Shall I say?' — are the rhetorical shape of Prufrock's paralysis. He poses questions he cannot answer, considers actions he cannot take, and returns to the beginning."
    },
    {
      "title": "Alienation, Loneliness, and Modern Urban Life",
      "detail": "'The Love Song of J. Alfred Prufrock' is one of the founding texts of Modernist alienation. Prufrock moves through a city populated by other people, but he is fundamentally alone: he cannot connect, cannot communicate, cannot make himself understood.\n\nThe city itself is a landscape of alienation. The streets are 'half-deserted' — populated but not communal. There are 'one-night cheap hotels,' 'sawdust restaurants' — places of temporary, transactional human contact. The fog that rolls through the city — 'yellow smoke that rubs its muzzle on the window-panes' — softens and blurs the urban environment, suggesting the obscurity and indistinctness of modern life.\n\nPrufrock's social world is equally alienating. The women come and go talking of Michelangelo — they perform cultural sophistication without engaging with it. They are types rather than individuals. He cannot connect. The drawing-room world operates by conventions and codes that Prufrock knows but cannot inhabit comfortably.\n\nThe poem's images of alienation culminate in the mermaid passage. The mermaids represent genuine passion, beauty, and connection. But they sing to each other, not to Prufrock. This exclusion from beauty and romance is the ultimate form of his alienation. Eliot presents this not as Prufrock's personal failure but as the condition of modern life — a cultured, sensitive consciousness trapped in a world that has no place for depth or genuine feeling."
    },
    {
      "title": "Time, Mortality, and the Wasted Life",
      "detail": "Time is an obsession for Prufrock, and Eliot structures the poem's meditation on time with great precision. 'There will be time, there will be time' — the repetition suggests both Prufrock's need to reassure himself and the irony that the time he imagines remaining is being consumed by the act of imagining it.\n\n'I have measured out my life with coffee spoons' — perhaps the most perfectly compressed expression of a wasted life in English poetry. The coffee spoon is tiny, measuring out a life in the smallest possible increments: the repetitive social rituals, the afternoon teas, the gatherings where nothing significant is ever said.\n\nThe poem's images of age accumulate: Prufrock 'grows old,' he will 'wear the bottoms of his trousers rolled,' he will 'dare to eat a peach.' 'Do I dare to eat a peach?' has seemed absurd to many readers, but it is absurd by design: a man of Prufrock's evident intelligence and sensibility has been reduced to wondering whether he dare eat a peach. The reduction of life to this level of timidity is the poem's tragedy.\n\nThe final image — 'Till human voices wake us, and we drown' — compresses the entire poem's argument. The 'chambers of the sea' are the spaces of imagination and dream. Lingering there in imagination is what Prufrock has done throughout the poem. But human voices — the social world, the tea parties — always pull him back. And they drown him: the ordinary world is death for a consciousness as acute and yearning as Prufrock's."
    }
  ],
  "quotes": [
    {
      "text": "Let us go then, you and I, / When the evening is spread out against the sky / Like a patient etherised upon a table.",
      "sig": "The poem's startling opening simile — a beautiful evening sky compared to an anaesthetised patient. Immediately establishes the Modernist aesthetic: beauty distorted into the clinical. Sets the tone of paralysis throughout."
    },
    {
      "text": "I have measured out my life with coffee spoons.",
      "sig": "The poem's most compressed expression of a wasted existence — a life measured in the smallest possible social increments. One of the most quoted lines in 20th-century English poetry."
    },
    {
      "text": "No! I am not Prince Hamlet, nor was meant to be; / Am an attendant lord.",
      "sig": "Prufrock's most explicit self-deprecating comparison. Hamlet acts — however hesitantly. Prufrock is the attendant lord: present, verbose, ultimately irrelevant."
    },
    {
      "text": "I have heard the mermaids singing, each to each. / I do not think that they will sing to me.",
      "sig": "The poem's most poignant lines. The mermaids represent beauty, romance, and the inaccessible life of passion. Prufrock has perceived this world but is excluded from it."
    },
    {
      "text": "Till human voices wake us, and we drown.",
      "sig": "The poem's final line. The chambers of the sea (imagination, beauty) are interrupted by human voices (social reality), and the drowning in ordinariness is Prufrock's death."
    }
  ],
  "importantQuestions": [
    "Discuss Prufrock as a modern anti-hero.",
    "Analyse the theme of paralysis and indecision in the poem.",
    "Discuss the use of imagery — the city, the fog, the mermaids.",
    "What is the significance of the epigraph from Dante's Inferno?",
    "How does Eliot present the alienation of modern life?",
    "Write a critical appreciation of 'The Love Song of J. Alfred Prufrock'.",
    "Discuss the use of allusion — Hamlet, Lazarus, John the Baptist, mermaids.",
    "What is the 'overwhelming question'? Why is it never specified?"
  ],
  "rememberPoints": [
    "Written 1910-11; published 1915 in Poetry magazine — Eliot's first major published poem.",
    "Dramatic monologue — Prufrock addresses an unnamed 'you' (perhaps himself, perhaps a companion).",
    "Epigraph from Dante's Inferno — Guido speaks from Hell, assured his words will not return to the living.",
    "'Coffee spoons' = life measured in tiny social rituals instead of significant action.",
    "The 'yellow fog' stanza: fog as a cat, rubbing against the city — one of the poem's most admired extended metaphors.",
    "Allusions: Michelangelo, Hamlet, John the Baptist, Lazarus, mermaids.",
    "The overwhelming question is never stated — its absence is the point.",
    "Free verse with irregular rhyme — form mirrors Prufrock's inability to commit to any fixed pattern."
  ]
});

addText({
  "id": "waiting-for-godot",
  "paper": "241105",
  "paperTitle": "Modern Drama",
  "type": "Play",
  "title": "Waiting for Godot",
  "author": "Samuel Beckett",
  "year": 1953,
  "summary": "Waiting for Godot was written by Beckett in 1948-49 and first performed in Paris in January 1953. It is the defining text of the Theatre of the Absurd and one of the most important plays of the 20th century.\n\nThe play has a deliberately minimal setting: a country road, a bare tree, evening. Two tramps — Vladimir (Didi) and Estragon (Gogo) — are waiting for someone called Godot, who has told them (or who they believe has told them) to meet him here. They are uncertain of the exact day, place, and nature of their arrangement. They wait.\n\nThe play has two acts with nearly identical structures. In Act I: Vladimir and Estragon wait; Pozzo (a bullying master) and Lucky (his enslaved servant, driven on a rope) arrive and leave; a boy arrives to say Godot will come tomorrow; they agree to leave and do not move. In Act II: the tree has a few leaves; Pozzo is now blind and Lucky is mute; the boy arrives again, claims not to remember the previous visit, delivers the same message; they agree to leave and do not move. Nothing happens, twice. This circularity is not a flaw but the point: Beckett strips drama of its traditional narrative engine and replaces it with stasis.\n\nVladimir (Didi) is the more intellectually active: he tends toward philosophical reflection, maintains anxious hope, and manages their time. Estragon (Gogo) is more physical and immediate: food, his feet, his nightmares. He has little memory — each day begins fresh for him. Their partnership is the play's emotional centre.\n\nPozzo and Lucky dramatise the master-slave relationship. In Act I Pozzo is powerful and Lucky his burden-carrying servant who delivers a famous incoherent philosophical monologue when commanded to 'think' — a parody of academic discourse that deteriorates into pure noise. In Act II their conditions are reversed: Pozzo blind, Lucky mute. A boy appears at the end of each act with the same message: Godot will not come tonight but surely tomorrow. Beckett famously refused to explain who Godot is: 'If I knew who Godot was, I would have said so in the play.' The play ends as it began: they agree to leave and do not move.",
  "themes": [
    {
      "title": "The Absurd — Meaninglessness and the Human Condition",
      "detail": "Waiting for Godot dramatises the philosophical concept of the absurd as articulated by Albert Camus: the collision between humanity's desperate need for meaning and the universe's fundamental silence and indifference.\n\nVladimir and Estragon need Godot — need him to come, to explain, to give their waiting a purpose. But Godot does not come. The universe offers no reassurance, no explanation, no sign. By giving the play two nearly identical acts, Beckett dramatises the repetitive, circular nature of human existence: we go through the same motions, reach the same conclusions, and begin again.\n\nThe waiting generates its own activities — conversations, games, arguments, physical comedy — but these are killing time rather than advancing toward any goal. 'We always find something, eh Didi, to give us the impression we exist?' The implication is chilling: language and activity are not proofs of existence but strategies for generating the impression of it.\n\nYet Beckett's absurdism is not entirely hopeless. Vladimir and Estragon continue. They do not die, do not separate, do not stop waiting. Their persistence in the face of meaninglessness is itself a kind of heroism — the heroism of continuation rather than of achievement. Beckett once said: 'Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.' This is not optimism, but it is not despair either: it is the stubborn human insistence on continuing despite the absence of any reason to do so."
    },
    {
      "title": "Time, Waiting, and the Deferral of Meaning",
      "detail": "Time in Waiting for Godot operates differently from time in conventional drama. In conventional drama, time moves forward — events build toward a climax. In Beckett's play, time circulates. The play's two acts are structurally identical; Godot does not come; the only visible change is the tree gaining a few leaves.\n\nThis treatment of time dramatises the experience of waiting. When you wait for something that may or may not come, time does not feel linear — it feels circular and stagnant. Each hour of waiting is like every other. Vladimir and Estragon fill their time precisely because time must be filled: conversations, songs, games. These activities are not progress; they are ways of enduring the present moment until the next, which will be equally empty.\n\nThe boy who arrives at the end of each act embodies the structure of temporal deferral. He brings the same message: Godot will come tomorrow. 'Tomorrow' here is a permanent fixture — it is always tomorrow when Godot will come, and tomorrow never arrives. When the future perpetually defers, hope becomes indistinguishable from hopelessness.\n\nPozzo's great speech — 'They give birth astride of a grave, the light gleams an instant, then it's night once more' — condenses this temporal vision into its most devastating form. Human life is not a journey from birth to fulfilment but a barely perceptible flash of light between two darknesses."
    },
    {
      "title": "Human Companionship Against the Void",
      "detail": "If Waiting for Godot were simply a play about meaninglessness and despair, it would be merely nihilistic. What gives it depth and emotional power is the relationship between Vladimir and Estragon — infuriating, touching, comical, and profoundly human.\n\nVladimir and Estragon bicker constantly. They repeat the same conversations without progress. They misunderstand each other, irritate each other. Estragon falls asleep when Vladimir is trying to have a serious conversation; Vladimir wakes him and Estragon complains of nightmares. They go through this cycle repeatedly. It is comic, but also recognisable — this is what long-term partnership actually looks like.\n\nBut the need is genuine. When Estragon wanders off and is beaten by unnamed assailants, Vladimir is frantic with worry when he returns. When they ponder suicide, Estragon's uncertainty — rather than conviction that there is a reason to live — is what stops them. They need each other's witness. Without Estragon, Vladimir has no one to confirm that he exists.\n\n'Did I ever leave you?' 'You wanted to.' 'That's not the same thing.' This relationship — with all its irritations and repetitions — is Beckett's answer (if he can be said to have one) to the absurd: not meaning or purpose, but companionship. And in the void of the play's universe, this is not nothing."
    }
  ],
  "quotes": [
    {
      "text": "Nothing to be done.",
      "sig": "The play's opening line — said about a boot, applies to all of human existence. The play's thesis compressed into four words. Repeated throughout with accumulating ironic significance."
    },
    {
      "text": "Let's go. / We can't. / Why not? / We're waiting for Godot.",
      "sig": "The play's central refrain — repeated at the end of both acts. Captures the essential situation: the impossibility of leaving (because they are waiting) and the impossibility of staying (because waiting is unbearable)."
    },
    {
      "text": "They give birth astride of a grave, the light gleams an instant, then it's night once more.",
      "sig": "Pozzo's great speech on time and mortality. One of the play's most poetically devastating lines: human life as a barely perceptible flash between two darknesses."
    },
    {
      "text": "We always find something, eh Didi, to give us the impression we exist?",
      "sig": "Vladimir's quiet, terrible observation — language, activity, companionship are not proofs of existence but strategies for generating the impression of it."
    }
  ],
  "importantQuestions": [
    "Discuss Waiting for Godot as an Absurdist play.",
    "Who is Godot? Discuss the significance of his permanent absence.",
    "Analyse the relationship between Vladimir and Estragon.",
    "Discuss the theme of time and waiting in Waiting for Godot.",
    "What is the significance of Pozzo and Lucky?",
    "How does Beckett use language — repetition, silence, and failure?",
    "Write a critical appreciation of Waiting for Godot.",
    "Discuss the play's structure — why does Beckett give it two nearly identical acts?"
  ],
  "rememberPoints": [
    "Written in French 1948-49; first performed Paris 1953; London premiere 1955.",
    "Two acts — structurally nearly identical, emphasising circularity and repetition.",
    "Theatre of the Absurd — term coined by critic Martin Esslin in his 1961 book.",
    "Godot's identity is deliberately ambiguous — Beckett refused to explain.",
    "Lucky's 'think' monologue: parody of academic philosophical discourse deteriorating into noise.",
    "The single tree gains leaves in Act II — the only physical change in the environment.",
    "Pozzo goes blind between acts; Lucky goes mute — unexplained deterioration.",
    "Beckett said: 'If I knew who Godot was, I would have said so in the play.'"
  ]
});

addText({
  "id": "heart-of-darkness",
  "paper": "241107",
  "paperTitle": "Twentieth Century Novel",
  "type": "Novella",
  "title": "Heart of Darkness",
  "author": "Joseph Conrad",
  "year": 1899,
  "summary": "Heart of Darkness, serialised in Blackwood's Magazine in 1899, is Joseph Conrad's most celebrated and controversial work. It is narrated by Charlie Marlow, who recounts his journey up the Congo River into the African interior. The story is further framed by an unnamed narrator listening to Marlow on a yawl on the Thames at dusk.\n\nMarlow's opening reflection — 'And this also has been one of the dark places of the earth' — places the Thames and the Congo in historical parallel: Europe was once a 'dark place' visited by Roman colonisers who justified conquest with the same civilising rhetoric now used to justify the Belgian colonisation of the Congo.\n\nMarlow obtains a position with a Belgian trading company to captain a river steamboat. He arrives and immediately encounters the reality contradicting the Company's self-presentation: African labourers dying in chain gangs; men who have retreated from work to die in the shade — 'black shadows of disease and starvation.'\n\nAt the Central Station, Marlow waits months while hearing ever more about Kurtz — brilliant, idealistic, writer of eloquent reports about the civilising mission. His report to the International Society ends with the scrawled postscript: 'Exterminate all the brutes!' The high-minded idealism and murderous contempt are two faces of the same colonial ideology.\n\nThe journey upriver — Marlow describes it as travelling back in time — is also a journey into the interior of the self and of European civilisation. At the Inner Station, heads on posts surround Kurtz's compound, facing his house. Kurtz is dying but still exerts an extraordinary force of personality. He dies on the journey back, whispering: 'The horror! The horror!'\n\nMarlow returns to Brussels and visits Kurtz's Intended, still in mourning a year later. She asks what his last words were. Marlow tells her they were her name — a lie. In lying to protect her illusion, Marlow participates in the very self-deception the novella has been exposing.",
  "themes": [
    {
      "title": "Colonialism and the Critique of Empire",
      "detail": "Heart of Darkness is the most sustained literary critique of European colonialism in the English tradition, published in 1899 at the height of the imperial era. Conrad's attack is systematic and devastating, operating through implication and irony.\n\nThe Company represents European colonialism in its most hypocritical form. It presents itself as a philanthropic enterprise bringing civilisation. What Marlow actually sees is forced labour, brutality, and waste. The famous image of African men dying in chain gangs — 'black shadows of disease and starvation' retreating to a grove of trees to die — is Conrad's direct counter-evidence to the Company's ideology.\n\nKurtz is the novella's most complex embodiment of colonial ideology. He began as a genuine idealist — his report is eloquent and compassionate. But stripped of social constraints, Kurtz becomes an absolute ruler, worshipped as a god, using violence freely. 'Exterminate all the brutes!' is not a contradiction of his earlier idealism; it is its fulfilment. Colonial ideology, taken to its conclusion, reveals the contempt for the colonised that was always implicit in the project.\n\nPostcolonial critic Chinua Achebe, in his 1975 essay 'An Image of Africa,' argues that Conrad's novella reproduces colonial attitudes: African characters are largely undifferentiated and inarticulate; Africa is treated primarily as a symbolic landscape rather than a real place. This tension — between anti-colonial argument and colonial narrative assumption — is central to any serious study of the novella."
    },
    {
      "title": "The Darkness Within — Civilisation and Barbarism",
      "detail": "The 'heart of darkness' operates on multiple levels. Marlow's opening reflection — 'And this also has been one of the dark places of the earth' — establishes that the darkness is not inherently African. The Thames was once a dark place; civilised London was once a jungle frontier. The darkness is not located in Africa but in the human heart.\n\nThe most important 'heart of darkness' is the darkness within Kurtz — and, by extension, within European civilisation itself. Kurtz arrived in Africa representing the highest ideals of European culture. And in Africa — stripped of the social and institutional constraints that in Europe prevent the most extreme expressions of power — the darkness within him expanded to fill the available space. The heads on posts, the worship as a god — these are not an African influence on Kurtz but the full expression of what was latent within him all along.\n\nThis is Conrad's most disturbing suggestion: the darkness is not outside European civilisation but inside it. Civilisation is not the opposite of barbarism but its container — a set of social constraints that prevents barbarism from expressing itself fully. Remove the constraints (as colonialism does for Europeans in Africa) and the darkness emerges. Kurtz is not an anomaly; he is what any man might become given absolute power and freedom from accountability.\n\nMarlow's role is complex. He admires Kurtz despite recognising his horror. He lies to the Intended to protect her illusion. In his inability to tell the truth, he reveals the darkness within himself — and participates in the very self-deception he has been exposing throughout."
    }
  ],
  "quotes": [
    {
      "text": "The horror! The horror!",
      "sig": "Kurtz's dying words — the novella's most famous phrase. A judgement on colonial violence, on human nature, on Kurtz's own moral collapse. Deliberately ambiguous: horror at what Kurtz has done and witnessed, or a broader condemnation of the darkness within all civilisation."
    },
    {
      "text": "And this also has been one of the dark places of the earth.",
      "sig": "Marlow's reflection on the Thames at the opening. Establishes that darkness is not located in Africa but in the human condition. Europe itself was once a 'dark place' colonised by Rome."
    },
    {
      "text": "Exterminate all the brutes!",
      "sig": "The scrawled postscript to Kurtz's idealistic report. Exposes the murderous contempt hidden within colonial ideology. The civilising mission and the extermination impulse are revealed as the same thing."
    }
  ],
  "importantQuestions": [
    "Discuss Heart of Darkness as a critique of colonialism.",
    "Analyse the character of Kurtz. What does he represent?",
    "What is the significance of the title Heart of Darkness?",
    "Write a character sketch of Marlow. How reliable is he as a narrator?",
    "How does Conrad use the frame narrative?",
    "What does 'The horror! The horror!' signify? Discuss at least three interpretations.",
    "Discuss Chinua Achebe's critique of Heart of Darkness."
  ],
  "rememberPoints": [
    "Published 1899 (serialised in Blackwood's Magazine) — set during Belgian colonisation of the Congo.",
    "Based on Conrad's own 1890 journey up the Congo River.",
    "Framed narrative: unnamed narrator on the Thames, then Marlow, then Kurtz's own words.",
    "Kurtz's report: eloquent idealism + scrawled postscript 'Exterminate all the brutes!'",
    "Heads on stakes outside Kurtz's compound — facing his house, not away from it.",
    "The Intended — Marlow lies to her about Kurtz's last words to protect her illusion.",
    "Chinua Achebe's 1975 essay 'An Image of Africa' critiques Conrad's dehumanisation of Africans.",
    "Brussels = 'the whited sepulchre' — beautiful exterior concealing corruption and death."
  ]
});

addText({
  "id": "the-waste-land",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "The Waste Land",
  "author": "T.S. Eliot",
  "year": 1922,
  "summary": "The Waste Land, published in October 1922, is the defining poem of Anglo-American Modernism. Dedicated to Ezra Pound ('il miglior fabbro' — the better craftsman), who edited the manuscript drastically, it was written during Eliot's personal crisis: his first marriage was collapsing and he had suffered a nervous breakdown.\n\nThe poem is 434 lines long, divided into five sections: 'The Burial of the Dead,' 'A Game of Chess,' 'The Fire Sermon,' 'Death by Water,' and 'What the Thunder Said.' It draws on sources including Dante, Shakespeare, the Bible, Ovid, the Upanishads, Wagner, and Baudelaire, and shifts between voices, times, settings, and languages (English, French, German, Italian, Latin, Sanskrit, Greek) without transition.\n\nThe poem's central concern is the spiritual desolation of post-WWI European civilisation. Eliot draws on Jessie Weston's study of the Fisher King legend — a wounded king whose impotence makes the land barren — as a metaphor for Europe after the War: a world that has lost its life-giving beliefs.\n\n'The Burial of the Dead' opens with the famous inversion of Chaucer's spring: 'April is the cruellest month.' Several voices appear: a German aristocratic woman recalling a pre-War sleigh ride; Madame Sosostris, a clairvoyante reading Tarot cards; crowds flowing over London Bridge like the dead in Dante's Hell.\n\n'A Game of Chess' presents two sterile relationships: an upper-class couple's joyless anxiety, and a pub scene of raw domestic gossip. 'The Fire Sermon' meditates on the Thames and contemporary urban sexuality, observed by Tiresias — the blind prophet from Greek mythology whom Eliot's notes identify as the poem's central consciousness. 'Death by Water' is just ten lines — the drowned Phlebas the Phoenician, who in death has forgotten profit and loss.\n\n'What the Thunder Said' moves toward apocalyptic vision, then the thunder's commands from the Hindu Upanishads: Datta (give), Dayadhvam (sympathise), Damyata (control). The poem ends with 'Shantih shantih shantih' — meaning the peace that passes understanding.",
  "themes": [
    {
      "title": "Spiritual Desolation and the Fisher King",
      "detail": "The central metaphor — the waste land — derives from the Fisher King legend: a king who has been wounded, and whose wound makes the land around him barren. The land cannot be renewed until the king's wound is healed. The waste land of the poem is Europe after the War: a civilisation whose life-giving energies have been damaged, waiting for a renewal that may not come.\n\nThe poem's opening establishes the paradox running through the whole work: 'April is the cruellest month, breeding / Lilacs out of the dead land, mixing / Memory and desire.' April is normally the month of spring renewal. For Eliot's speaker, April is cruel precisely because it stirs life in a spiritually dead world — it prompts 'memory and desire' in people who have no capacity to act on desire.\n\nThe poem's various scenes — the encounter with Madame Sosostris, the Thames meditation, the typist and the house agent's clerk, the pub scene — are all expressions of spiritual sterility. Contemporary London is a city of the dead: the crowds flowing over London Bridge are described through Dante's vision of the Inferno ('I had not thought death had undone so many'). Modern urban life, with its routine and its sordid sexuality, is a form of death-in-life.\n\nThe poem does not resolve this desolation. It ends with the thunder's commands as potential principles of renewal, but these are presented as possibility rather than achievement. 'These fragments I have shored against my ruins' — the fragments are all that is available; they are insufficient; but they are what there is."
    },
    {
      "title": "Fragmentation and Modernist Form",
      "detail": "The Waste Land's form — its fragmentation, its abrupt shifts of voice and language, its dense allusions — is not separate from its content but is its most important argument. The poem looks the way it does because it is trying to render a fragmented reality.\n\nThe poem's shifting voices create a sense of a civilisation in which individuals are isolated and disconnected, unable to form coherent relationships. The voices speak without explanation of context; they appear and disappear; they do not develop over the course of the poem. They are fragments of a larger reality that never coalesces into a whole.\n\nThe poem's multilingual quality refuses the idea of a unified cultural tradition. Western civilisation in 1922 cannot be represented from within a single linguistic tradition; it requires all the languages simultaneously, and none is in a relationship of hierarchy with the others.\n\nThe allusions function ambivalently: they invoke the literary tradition as a resource, but the context into which they are inserted undercuts them. The allusion to Spenser's 'sweet Thames' makes the actual Thames more degraded by comparison. The tradition is present but cannot be simply applied or revived; it exists as fragments. 'These fragments I have shored against my ruins' — the literary tradition survives as fragments, insufficient to restore civilisational wholeness, but all that is available."
    }
  ],
  "quotes": [
    {
      "text": "April is the cruellest month, breeding / Lilacs out of the dead land, mixing / Memory and desire.",
      "sig": "The poem's famous opening — inverting Chaucer's sweet April. Spring's renewal is cruel in a spiritually dead world: it stirs desire and memory in people who have no capacity to act on either."
    },
    {
      "text": "I had not thought death had undone so many.",
      "sig": "From Dante's Inferno — applied to crowds crossing London Bridge. Modern urban life is a form of death-in-life; the commuters are the shades of the damned, passing through daily routine without genuine existence."
    },
    {
      "text": "These fragments I have shored against my ruins.",
      "sig": "Near the poem's end — the speaker has collected literary and cultural fragments as a defence against personal and civilisational collapse. The fragments are insufficient, but they are all that is available."
    },
    {
      "text": "Shantih shantih shantih.",
      "sig": "The poem's final words — from the Upanishads, meaning the peace that passes understanding. Whether this peace is achieved or merely invoked is left deliberately ambiguous."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of The Waste Land.",
    "Discuss The Waste Land as a Modernist poem — how does its form embody its content?",
    "What is the Fisher King myth and how does it relate to The Waste Land?",
    "Discuss the theme of spiritual desolation in The Waste Land.",
    "How does Eliot use allusion in The Waste Land?",
    "Discuss the role of Tiresias in The Waste Land."
  ],
  "rememberPoints": [
    "Published October 1922 — same year as Joyce's Ulysses.",
    "Edited by Ezra Pound — original was nearly twice as long.",
    "Five sections: The Burial of the Dead / A Game of Chess / The Fire Sermon / Death by Water / What the Thunder Said.",
    "Uses 7+ languages including Sanskrit, German, French, Italian, Latin, Greek.",
    "Madame Sosostris — the clairvoyante who reads Tarot cards; introduces key symbolic figures.",
    "The Fisher King from Arthurian legend — wounded king whose impotence makes the land barren.",
    "Tiresias — the blind prophet from Greek mythology; Eliot's note says he is the poem's 'central consciousness.'",
    "Dedicated 'To Ezra Pound, il miglior fabbro' (the better craftsman — from Dante).",
    "Ends with Sanskrit from the Upanishads: Datta, Dayadhvam, Damyata, Shantih.",
    "Written partly during Eliot's breakdown in Lausanne, Switzerland (autumn 1921)."
  ]
});

addText({
  "id": "morning-song",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "Morning Song",
  "author": "Sylvia Plath",
  "year": 1961,
  "summary": "Written on 19 February 1961, 'Morning Song' opens Sylvia Plath's posthumous collection Ariel (1965). It was written about ten months after the birth of Plath's first child, Frieda Rebecca Hughes (born April 1960). The poem consists of six three-line stanzas (tercets) in loosely free verse.\n\nThe poem opens with a striking simile: 'Love set you going like a fat gold watch.' The baby's arrival is compared to the winding and starting of a watch — warm and precious (fat, gold) but also mechanical. This ambivalence runs through the entire poem. The midwife's slap starts the baby's cry, which 'took its place among the elements' — but the mother observes this from a distance: 'New statue.' The baby is regarded as an art object, not yet felt as a full human presence.\n\nThe poem's most discussed stanza is the speaker's denial of automatic maternal identity: 'I'm no more your mother / Than the cloud that distilled a mirror to reflect its own slow / Effacement at the wind's hand.' The old self is being erased by the new role even as the new role has not yet been fully inhabited. The speaker is in a liminal, in-between state.\n\nIn the second half, closeness develops through practical acts of care. The mother listens to the baby's 'moth-breath / Flickering among the flat pink roses' of the nursery wallpaper. When the baby cries, she stumbles from bed — 'cow-heavy and floral / In my Victorian nightgown.' At dawn the window whitens, the stars fade, and the baby begins its first sounds: 'a handful of notes; the clear vowels rise like balloons.'\n\nThis final image is the poem's emotional resolution: the detachment of the opening has gradually become attention; attention has become something close to joy. The poem traces the arc from observer to participant, from mechanical comparison to genuine delight in the baby's first voice. 'Morning Song' is one of the most honest accounts of new motherhood in the literary tradition — it refuses the myth of instant, overwhelming maternal love and records instead the gradual, uncertain process through which genuine connection is built.",
  "themes": [
    {
      "title": "Ambivalent Motherhood — Detachment Becoming Connection",
      "detail": "'Morning Song' refuses the cultural myth that maternal love is instant, overwhelming, and uncomplicated. Plath records something more honest: the experience of a new mother who does not immediately feel like a mother, who observes the newborn from emotional distance before gradually moving toward genuine connection.\n\nThe poem's movement is carefully structured. It opens with the most detached perspective: the baby compared to a wound watch, regarded as a 'New statue.' The most radical moment is the cloud stanza — the speaker denies automatic maternal identity. She is as contingently related to the baby as a cloud is to its reflection, and the cloud is already disappearing, being effaced by the wind. The old self is being erased by the new role; the new role has not yet been assumed.\n\nThe second half narrates the practical acts of motherhood performed before full emotional connection exists: listening in the night, stumbling from bed at the baby's cry. These acts of attention and care are themselves the mechanism through which connection is built. Plath understands something psychologically true — love between parent and newborn is not simply felt, it is also made, through the thousand small acts of response.\n\nThe ending resolves the ambivalence. 'The clear vowels rise like balloons' is the poem's moment of genuine arrival: the mother is now fully present to the baby's existence, moved by its first attempts at sound. The detachment of the opening has transformed into something close to joy. The poem has traced the emotional arc from observer to participant with complete psychological honesty."
    },
    {
      "title": "Identity, Self-Loss, and the Body of Motherhood",
      "detail": "Plath's confessional poetry is deeply concerned with questions of identity — how the self survives under pressure, what happens when external demands threaten to displace or erase it. 'Morning Song' addresses the specific pressure of new motherhood.\n\nThe cloud stanza captures this most precisely: the old self is being effaced — slowly erased — even as the new identity has not yet formed. The speaker is between selves: no longer simply herself, not yet fully a mother. This is an honest account of a genuine psychological experience that cultural mythology rarely articulates.\n\nThe body is central to this exploration. 'Cow-heavy and floral / In my Victorian nightgown' — the speaker describes herself with unsentimental precision. She is physically large and slow; the creative self has been displaced by the heavy, practical, functional body of the nursing mother. 'Cow' is carefully chosen: it acknowledges both the unglamorous reality and the genuine function — the cow is the animal that nurses.\n\nYet the poem's final image — 'the clear vowels rise like balloons' — is evidence that the creative identity has survived. The consciousness that observes the baby's first sounds with such precise delight is a fully alive poetic intelligence. The poem itself refutes the idea of self-loss: Plath's identity as a poet has not been lost in motherhood but deepened by it."
    },
    {
      "title": "Imagery — Between the Domestic and the Cosmic",
      "detail": "Plath's imagery in 'Morning Song' moves constantly between registers — the domestic and the cosmic, the tender and the clinical, the animal and the aesthetic — creating the poem's distinctive texture.\n\n'Love set you going like a fat gold watch': fat and gold are carefully chosen. Fat suggests roundness, health, warmth — a baby's body. Gold is precious and warm-coloured. Together with watch, these create an image of something valuable and rounded and mechanically vital.\n\n'Moth-breath': the baby's night breathing is compared to a moth's wing-movement — delicate, flickering, barely there. Moths are associated with darkness and fragility as well as with attraction to light. The image captures both the miraculous delicacy of the infant's breathing and the mother's anxiety: breath this delicate could so easily stop.\n\n'Cow-heavy and floral': the cow image combines the unglamorous and the functional. 'Floral' and 'Victorian nightgown' add domestic specificity — the unglamorous material reality of early motherhood.\n\n'Clear vowels rise like balloons': the poem's most celebrated image. Balloons are light, colourful, rising, free — they transform the baby's proto-language into something joyful and buoyant. The morning of the title arrives in this image: a new day, a new voice, a new and tentatively joyful beginning."
    }
  ],
  "quotes": [
    {
      "text": "Love set you going like a fat gold watch.",
      "sig": "The poem's famous opening simile. The baby is precious and vital but also mechanical — the comparison introduces distance from the first line, establishing the poem's central ambivalence between tenderness and detachment."
    },
    {
      "text": "I'm no more your mother / Than the cloud that distilled a mirror to reflect its own slow / Effacement at the wind's hand.",
      "sig": "The poem's most radical stanza. The speaker denies automatic maternal identity — she is in a liminal state, being erased by the new role before she has fully inhabited it. A psychologically honest account rarely found in cultural representations of motherhood."
    },
    {
      "text": "I wake to listen: / A far sea moves in my ear.",
      "sig": "The mother wakes to the baby's sounds in the night. The sea metaphor expands the intimate act of listening to oceanic scale — this small creature's existence makes the whole world new and audible."
    },
    {
      "text": "Your handful of notes; the clear vowels rise like balloons.",
      "sig": "The poem's closing image — light, buoyant, genuinely celebratory. The baby's first vowel sounds rise like balloons: joyful, free, rising. The poem's emotional arc is complete: from detachment to attention to delight."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Morning Song'.",
    "How does Plath present the experience of new motherhood in 'Morning Song'?",
    "Discuss the use of imagery in 'Morning Song' — the watch, the cloud, the moth, the balloons.",
    "What is the significance of the title 'Morning Song'?",
    "Discuss Plath as a confessional poet with reference to 'Morning Song'.",
    "How does the poem's tone shift from its opening to its ending?",
    "Discuss the theme of identity and the body in 'Morning Song'."
  ],
  "rememberPoints": [
    "Written 19 February 1961 — about ten months after the birth of Plath's first child Frieda (April 1960).",
    "Opens Plath's collection Ariel — published posthumously in 1965, edited by Ted Hughes.",
    "Confessional poetry — autobiographical, emotionally honest, refuses sentimentality.",
    "Six tercets (three-line stanzas) in loose free verse — form mirrors the speaker's tentative emotional state.",
    "Fat gold watch simile: baby as precious but mechanical — ambivalence from line one.",
    "Cloud stanza: denial of automatic maternal identity; the self being effaced by a new role not yet inhabited.",
    "Moth-breath: the baby's delicate, flickering night breathing — suggests fragility and maternal anxiety.",
    "Cow-heavy: unsentimental description of the post-partum body — honest and functional.",
    "Clear vowels rise like balloons: the poem's closing image of tentative joy and genuine connection.",
    "Plath died by suicide on 11 February 1963, aged 30.",
    "Compare with The Rival, Words, and Crossing the Water — the other Plath poems on the syllabus."
  ]
});

addText({
  "id": "a-dolls-house",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Play",
  "title": "A Doll's House",
  "author": "Henrik Ibsen",
  "year": 1879,
  "summary": "A Doll's House was written and premiered in 1879 by Henrik Ibsen, widely regarded as the father of modern realistic drama. Its ending — in which a wife and mother leaves her husband and children to seek self-realisation — challenged the most fundamental Victorian assumptions about marriage, duty, and womanhood. The sound of Nora's door slamming has been called 'the door slam heard around the world.'\n\nThe play is set in the comfortable Helmer household over three days at Christmas. Nora Helmer appears to be everything Victorian society valued in a wife: charming, childlike, devoted to her husband. Her husband Torvald speaks to Nora with affectionate condescension — calling her 'my little skylark,' 'my squirrel,' 'my little spendthrift' — infantilising pet names that establish his view of her as a charming creature rather than a full human being.\n\nThe central secret: years earlier, when Torvald fell seriously ill and needed a year in a warm climate, Nora borrowed a large sum of money from Nils Krogstad without her husband's knowledge. The loan was illegal under Norwegian law: a woman could not borrow money without a male signature. To obtain it, Nora forged her dying father's signature. She has been secretly repaying the loan by saving from her household allowance and doing secret manuscript-copying work.\n\nKrogstad now works at Torvald's bank. When Torvald plans to dismiss him, Krogstad threatens to expose Nora. Mrs. Linde — Nora's old friend and Krogstad's former lover — is appointed to the bank, displacing Krogstad. She declines to ask Krogstad to withdraw his threatening letter, believing Torvald must learn the truth. Dr. Rank, a dying family friend who secretly loves Nora, provides an honest counterpoint to Torvald's comfortable self-deception.\n\nWhen Torvald reads Krogstad's letter, he is furious — not primarily out of concern for Nora but for his own reputation. When Krogstad withdraws the threat, Torvald immediately recovers and announces his generous forgiveness — equally self-centred. Nora, sitting in silence through all of this, has understood everything she needed to understand.\n\nShe changes out of her fancy dress into street clothes — shedding the role she has been performing — and sits opposite Torvald for a conversation of total honesty. She tells him she has been living for eight years with a stranger; that both her father and her husband have treated her as a child; that she has been a 'doll-wife' just as she was her father's 'doll-child.' She has duties to herself before she has duties to anyone else. She puts down her keys and her wedding ring and walks out. The door slams. The play ends with Torvald sinking into a chair.",
  "themes": [
    {
      "title": "Female Emancipation and the Duty to Self",
      "detail": "A Doll's House drives inexorably toward its radical conclusion: that a woman has a duty to herself that supersedes her duties as wife and mother. This was an extraordinary and deeply threatening proposition in 1879.\n\nNora's journey through the play is from false consciousness to genuine self-knowledge. At the beginning she appears entirely comfortable within her social role: charming, childlike, entirely dependent on her husband's approval. But the play's opening scenes plant seeds of revelation: Nora's secret transaction, her careful repayment, her pride in having saved her husband's life — all reveal a competence her social role denies.\n\nThe turning point is not Torvald's anger but his instant recovery when the danger passes. He offers forgiveness and protection as if these are gifts within his power to give. Nora has sat through his fury and his recovery with gathering understanding: she realises that Torvald sees her entirely as an object — an ornament in his household. He has never tried to understand her actual thoughts, feelings, or genuine selfhood.\n\nThe conversation in the final scene is Nora's declaration of independence. Her statement — 'I believe that before all else I am a reasonable human being, just as you are — or, at all events, that I must try and become one' — is the play's thesis. She is claiming the right to self-determination, to self-knowledge, to developing her own character independent of the roles imposed upon her.\n\nThe miracle Nora speaks of at the end — the transformation that would need to occur for the marriage to become genuine — is a mutual transformation: both Torvald and Nora would need to become such different people that a real partnership would be possible. She does not believe this miracle will occur. She walks out."
    },
    {
      "title": "Marriage, Performance, and the Doll's House",
      "detail": "The title operates on multiple levels. The 'doll's house' refers to the comfortable, beautifully maintained Helmer home — literally pretty and ordered, in which the inhabitants perform their social roles like dolls. But the 'doll's house' is also a description of Nora's entire experience of life: she has been a doll — first in her father's house, then in her husband's — living by others' values, performing a role assigned to her, without ever developing an authentic self.\n\nThe Helmers' marriage is a theatre of happiness rather than a genuine relationship. Torvald directs the performance; Nora acts in it. Torvald's management of Nora is so complete that Nora has largely internalised it: she censors her own pleasures, moderates her language, and derives genuine pleasure from making him happy. This is not a cynical performance — Nora has genuinely adapted herself to the role. But it is a performance nonetheless.\n\nTorvald's pet names — 'my little skylark,' 'my little squirrel,' 'my little featherhead' — are not merely affectionate; they are defining. They describe a creature that is small, charming, dependent, and incapable of serious thought.\n\nThe play's staging reinforces this argument. The Christmas tree begins beautifully decorated and is progressively stripped; the piano is used for Nora's famous tarantella dance — also a performance (Torvald watches and coaches her); the writing desk is where the crucial confrontations occur."
    }
  ],
  "quotes": [
    {
      "text": "I have been performing tricks for you, Torvald. That's how I've survived.",
      "sig": "Nora's devastating confession in the final scene. She has been performing the role of the charming, childlike wife as a survival strategy — not because she genuinely was childlike, but because that was the role that made the marriage function."
    },
    {
      "text": "I must stand quite alone, if I am to understand myself and everything about me.",
      "sig": "Nora's explanation for leaving. She cannot develop as a full human being within the marriage — Torvald's authority prevents her from thinking for herself."
    },
    {
      "text": "I believe that before all else I am a reasonable human being, just as you are — or, at all events, that I must try and become one.",
      "sig": "Nora's central statement — claiming full personhood and rational capacity. The qualification shows her honesty: she has been a doll so long she is not yet fully a person; but she intends to become one."
    },
    {
      "text": "You have never loved me. You have only thought it pleasant to be in love with me.",
      "sig": "Nora to Torvald in the final scene. The distinction between genuine love (requiring knowledge of the full person) and the pleasant feeling of being in love with an idealised object."
    }
  ],
  "importantQuestions": [
    "Discuss A Doll's House as a feminist play.",
    "Analyse the character of Nora Helmer, tracing her development from Act I to Act III.",
    "Discuss the significance of the title A Doll's House.",
    "How does Ibsen present the institution of marriage in the play?",
    "What is the significance of Nora's final exit?",
    "Discuss the theme of social conformity and individual morality.",
    "What role does Mrs. Linde play in the drama?",
    "Discuss the character of Torvald Helmer — is he simply a villain?"
  ],
  "rememberPoints": [
    "Published and premiered 1879 in Copenhagen — immediately caused a scandal across Europe.",
    "Ibsen is considered the father of modern realistic drama.",
    "The slamming door at the end is called 'the door slam heard around the world'.",
    "Nora borrowed money from Krogstad, forging her dying father's signature — illegal under Norwegian law.",
    "Torvald is more concerned with his reputation than with Nora's suffering.",
    "Mrs. Linde and Krogstad are former lovers who reconcile — she declines to withdraw the revealing letter.",
    "Dr. Rank is dying of hereditary disease; he loves Nora but never acts on it.",
    "The tarantella dance — Nora dances desperately — a performance expressing her inner anguish.",
    "Some theatres demanded an alternative ending; Ibsen reluctantly wrote one he called 'a barbaric outrage.'"
  ]
});

addText({
  "id": "metamorphosis",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Novella",
  "title": "Metamorphosis",
  "author": "Franz Kafka",
  "year": 1915,
  "summary": "The Metamorphosis (Die Verwandlung) was written in November 1912 and first published in 1915. It begins with one of the most famous opening sentences in Western fiction: 'As Gregor Samsa awoke one morning from uneasy dreams he found himself transformed in his bed into a gigantic insect.' Kafka presents this metamorphosis entirely without explanation, without supernatural framing, without the character's own astonishment.\n\nGregor Samsa is a travelling salesman who financially supports his entire family: his father, mother, and younger sister Grete. He is working to pay off a debt his father owes to his employer. His life is entirely absorbed by labour: he travels constantly, has no close relationships, no pleasures, no inner life of his own. On the morning of the transformation, Gregor's first thoughts are not of horror but of anxiety about missing his train — the perfect encapsulation of a consciousness so colonised by its economic role that it cannot process even the most extreme personal crisis except in professional terms.\n\nThe novella is divided into three sections. In Section I, the family is in shock. Grete becomes Gregor's caretaker — bringing him food, observing his preferences (he prefers rotten food), cleaning his room, removing furniture so he can crawl freely. The family begins to adjust: the father returns to work, the mother takes in sewing, Grete finds a job. In Section II, three lodgers arrive to help with finances. Gregor is increasingly confined and ignored. The father throws apples at Gregor in rage — one lodges in his back and causes an infected wound that will eventually kill him.\n\nIn Section III, Gregor's condition deteriorates. He is eating almost nothing; his room has become a storage space. Grete plays violin one evening and Gregor, drawn by the music, crawls out — the last time he leaves his room. The lodgers give notice in disgust. Grete makes the speech that seals Gregor's fate: the creature in the room cannot be Gregor, because Gregor would have left out of love for his family. They must get rid of it. Gregor, having understood, retreats to his room and dies before dawn, thinking of his family 'with deep emotion and love.'\n\nThe family's reaction is the novella's most devastating passage: they feel relief, liberation. They take a tram ride into the countryside — their first pleasure trip in years. The parents observe that Grete has become a beautiful young woman who needs to think about finding a husband. The novella ends with this image of family renewal at the exact moment of Gregor's death.",
  "themes": [
    {
      "title": "Alienation — Before and After the Transformation",
      "detail": "The central insight of The Metamorphosis is that Gregor's transformation does not create his alienation — it reveals the alienation that already existed. Before the transformation, Gregor's life was characterised by the complete subordination of his inner life to the demands of his work and his family's financial needs. He was already, in the most meaningful sense, dehumanised — reduced to his economic function.\n\nKafka makes this argument through the structure of Gregor's first waking thoughts. He wakes to find himself transformed into an insect — and his first thought is about missing his train. He is worried about work, about what the chief clerk will say, about his sales targets. His consciousness has been so thoroughly conditioned to think only of work that he cannot process even the most extreme personal crisis except in professional terms.\n\nThe transformation literalises Gregor's alienation: he is now visibly, undeniably, incomprehensibly other — separated from his family by an unbridgeable physical difference. But the structure of his alienation is the same before and after: he is valuable to his family insofar as he can contribute economically; the moment he cannot, he becomes a burden, then something to be 'got rid of.'\n\nKafka's use of free indirect discourse — narrating largely from Gregor's perspective — creates a peculiar intimacy with a character who is becoming increasingly inhuman. We know Gregor's thoughts, his preferences, his emotional responses. This interiority persists even as his outer form becomes more alien. The contrast between the rich inner life we access and the 'it' the family increasingly uses to refer to him is one of the novella's most disturbing effects."
    },
    {
      "title": "Work, Identity, and Capitalist Dehumanisation",
      "detail": "The Metamorphosis is a critique of the way modern capitalist society reduces human beings to their productive capacity. Gregor's entire identity before the transformation is defined by his work. He has no identity outside this function. When his earning capacity is removed, his identity dissolves.\n\nThe father's pre-transformation passivity is key to this critique. Before Gregor's transformation, the father had retired from business, and Gregor had assumed the role of sole provider. The father was content to let Gregor do everything. The transformation forces the father back to work, and with work comes confidence and authority: he gets a uniform, stands straighter, becomes aggressive where he was once passive. Kafka's irony is sharp: work restores the father's sense of self at the expense of the son's.\n\nAfter the transformation, the family discovers that the father had actually saved some money from the old business collapse — money that could help. But Gregor did not know this: he had been sacrificing himself out of a false picture of the family's situation. This detail deepens the sense that Gregor's sacrifice has been, in part, unnecessary."
    },
    {
      "title": "Family, Love, and the Economics of Care",
      "detail": "The Samsa family is not presented as uniquely callous or villainous. Their gradual rejection of Gregor is entirely comprehensible — it follows from the pressures of their situation, from exhaustion, from the practical demands of their lives. They are ordinary people responding to an extraordinary situation in entirely ordinary ways. And their ordinariness is the horror.\n\nInitially, all three family members are shocked and struggling. Grete steps up: she becomes Gregor's caretaker, bringing him food, observing his preferences, cleaning his room. This is genuine sibling love expressed in practical care. But Grete's care requires enormous effort, and over the course of the novella, her resources of love and patience are exhausted.\n\nThe apple that the father throws at Gregor lodges in his back and causes the infected wound that kills him. It is also a biblical echo: the apple as the instrument of the Fall, of expulsion. Gregor, wounded by his father, is being expelled from the human sphere.\n\nGrete's eventual speech — 'if this were Gregor, he would have realised long ago that human beings can't live with such a creature, and he'd have gone away on his own accord' — is an appeal to Gregor's love: a Gregor who truly loved them would leave, to free them. And Gregor, hearing this, decides to die. His death is an act of love. He dies thinking of his family 'with deep emotion and love.'"
    }
  ],
  "quotes": [
    {
      "text": "As Gregor Samsa awoke one morning from uneasy dreams he found himself transformed in his bed into a gigantic insect.",
      "sig": "The most famous opening sentence in 20th-century fiction. The matter-of-fact presentation of the impossible — no explanation, no astonishment — is Kafka's defining technique. The transformation is announced as a fact, like a change in the weather."
    },
    {
      "text": "We must try to get rid of it.",
      "sig": "Grete's decision in Section III — using 'it' rather than 'he,' the dehumanisation complete even for Gregor's most loving family member. The shift from 'him' to 'it' traces the entire arc of the family's relationship with Gregor."
    },
    {
      "text": "He thought back on his family with deep emotion and love. His conviction that he had to disappear was, if possible, even firmer than his sister's.",
      "sig": "Gregor's last conscious thoughts — he agrees with Grete's judgment and chooses to die. His death is an act of love. Kafka gives Gregor a dignity in death that his life never afforded him."
    }
  ],
  "importantQuestions": [
    "Discuss The Metamorphosis as an allegory of alienation.",
    "Analyse the theme of work and identity in The Metamorphosis.",
    "What does Gregor's transformation symbolise?",
    "Discuss the theme of family and the economics of love in The Metamorphosis.",
    "How does Kafka present the relationship between capitalist society and human identity?",
    "Write a character sketch of Grete Samsa — how does her role change across the three sections?",
    "Discuss Kafka's narrative technique — how does the matter-of-fact presentation create its effect?",
    "Discuss the significance of the novella's ending."
  ],
  "rememberPoints": [
    "Written November 1912; published 1915 in German: Die Verwandlung.",
    "The insect is never precisely named — 'ungeheueres Ungeziefer' means 'monstrous vermin.'",
    "Kafka explicitly refused to allow any illustration of the insect on the cover.",
    "Three sections — each marks a stage of the family's changing relationship with Gregor.",
    "The apple thrown by the father lodges in Gregor's back and causes the infected wound that kills him.",
    "Grete begins as Gregor's caretaker-advocate; ends by declaring the family must be 'rid of it.'",
    "After Gregor dies, the family goes on a tram ride and notices Grete has grown into a marriageable woman.",
    "Kafka himself worked in an insurance office — critique of office work is autobiographical.",
    "Kafka asked his friend Max Brod to burn all his manuscripts after death — Brod disobeyed.",
    "Kafka died of tuberculosis in 1924, aged 40."
  ]
});

addText({
  "id": "the-study-of-poetry",
  "paper": "241115",
  "paperTitle": "Literary Criticism",
  "type": "Essay",
  "title": "The Study of Poetry",
  "author": "Matthew Arnold",
  "year": 1880,
  "summary": "'The Study of Poetry' was first published in 1880 as the general introduction to T.H. Ward's anthology The English Poets. It is Matthew Arnold's most concentrated statement of his critical philosophy and one of the most influential essays in the history of English literary criticism.\n\nThe essay opens with Arnold's most famous claim: that poetry is 'a criticism of life,' and that in the coming age — as religious faith declines — humanity will increasingly turn to poetry for consolation, meaning, and moral guidance. 'More and more mankind will discover that we have to turn to poetry to interpret life for us, to console us, to sustain us.' Arnold is predicting the secular modernity of the 20th century and proposing that poetry is the best substitute for religion.\n\nHaving established poetry's supreme importance, Arnold confronts the problem of critical evaluation. He identifies two major distortions. The historic estimate judges a work by its historical importance rather than intrinsic quality: a poem may be important for what it introduced without being of the highest poetic quality when judged by absolute standards. The personal estimate is distorted by individual preference, sentimental association, or patriotic loyalty. Both prevent accurate evaluation.\n\nTo guard against both distortions, Arnold proposes the 'touchstone' method. Critics should carry in their minds certain lines and passages from the acknowledged greatest poets — Homer, Dante, Shakespeare, Milton — and use these as standards against which to measure other poetry. The touchstone passages are chosen for their quality of 'high seriousness,' of genuine poetic truth, of formal perfection.\n\nArnold then applies his method to the history of English poetry: he praises Chaucer's narrative skill and fluency but argues that Chaucer lacks 'the high seriousness which Aristotle assigns as one of the grand virtues of poetry.' He finds Burns similarly limited by provincial narrowness. The essay concludes that the best poetry combines 'substance and matter' (genuine insight into human life) with 'style and manner' (formal excellence) — and produces 'the note of distinction' that marks it apart from the merely competent.",
  "themes": [
    {
      "title": "Poetry as Moral and Spiritual Resource",
      "detail": "Arnold's central claim is that poetry occupies a position of supreme importance in the moral and spiritual life of modern humanity. Religious faith is declining under the pressure of scientific rationalism, and philosophy is too abstract to fill this void for most people. Literature — and specifically poetry — is the only form of human expression capable of providing what religion once provided: a sense of life's significance, a moral orientation, a source of consolation in suffering.\n\n'More and more mankind will discover that we have to turn to poetry to interpret life for us, to console us, to sustain us.' This prophetic claim makes poetry not merely aesthetically important but humanly necessary. The claim was widely endorsed by later critics — the New Critics of the 1930s and 40s similarly argued for literature as a secular substitute for religion.\n\nThis leads to Arnold's most famous definition: poetry is 'at bottom a criticism of life.' He does not mean that poetry should be didactic or narrowly moralistic; he means that the greatest poetry engages with human experience in a way that illuminates it and reveals its significance — through the form and substance of its expression, not through explicit statement.\n\nThe phrase 'high seriousness' — which Arnold uses to describe the quality of the very greatest poetry — is not solemnity for its own sake; it is the quality of a mind and sensibility that takes human life and suffering seriously, that engages with the full weight of what it means to live and die. This is what Homer, Dante, Shakespeare, and Milton have — and what Chaucer and Burns, however gifted, lack."
    },
    {
      "title": "The Touchstone Method and the Historic and Personal Estimates",
      "detail": "The touchstone method is Arnold's most practically influential contribution to literary criticism. It is, at bottom, a solution to the problem of critical objectivity: how can we evaluate poetry without falling into the distortions of the historic estimate or the personal estimate?\n\nArnold's answer is to use the greatest poetry as a standard. If we carry in our minds certain short passages from Homer, Dante, Shakespeare, and Milton — passages representing the highest achievement of the poetic tradition — we can compare other poetry to these standards and judge how it measures up. The touchstone passages are not chosen arbitrarily: they all have the quality of 'high seriousness,' of genuine poetic truth, of formal perfection.\n\nThe method is impressionistic rather than systematic — Arnold does not provide criteria by which the touchstones are superior; he asserts their superiority and expects the reader to feel it. This has been the method's most persistent weakness: it relies on the critic's developed sensibility, which can itself be culturally limited. A touchstone method relying primarily on Homer, Dante, Shakespeare, and Milton reflects a particular cultural tradition — Western European, predominantly Christian, predominantly male.\n\nThe historic estimate arises when a critic values a work for its historical importance rather than its intrinsic poetic quality. Arnold's most controversial application is to Chaucer: historically important as the father of English poetry, but lacking 'the high seriousness' of the very greatest poets.\n\nThe personal estimate arises when a critic values a work for sentimental association, individual preference, or patriotic loyalty. While historic and personal contexts help us understand a work, they must not be confused with purely aesthetic judgment."
    }
  ],
  "quotes": [
    {
      "text": "More and more mankind will discover that we have to turn to poetry to interpret life for us, to console us, to sustain us.",
      "sig": "Arnold's most famous prophecy — poetry as the secular successor to religion. Literature has taken on some of the consolatory and meaning-making functions of religion in secular societies."
    },
    {
      "text": "Poetry is at bottom a criticism of life.",
      "sig": "Arnold's most debated definition — poetry engages with human experience in a way that illuminates and judges it. Not narrow didacticism but the quality of a mind that takes life seriously and renders this seriousness in poetic form."
    }
  ],
  "importantQuestions": [
    "Explain Arnold's concept of the touchstone method.",
    "What does Arnold mean by 'high seriousness'? Why does he argue Chaucer lacks it?",
    "Discuss Arnold's claim that poetry will replace religion as a source of consolation.",
    "What are the 'historic estimate' and 'personal estimate' and why does Arnold criticise them?",
    "Discuss Arnold's definition: 'Poetry is at bottom a criticism of life.'",
    "Write a short note on Matthew Arnold as a literary critic."
  ],
  "rememberPoints": [
    "Published 1880 — written as a preface to T.H. Ward's anthology The English Poets.",
    "Arnold is considered the father of modern literary criticism in English.",
    "Touchstones: short passages from Homer, Dante, Shakespeare, Milton — used as standards of judgment.",
    "The historic estimate: valuing poetry for historical importance rather than intrinsic quality.",
    "The personal estimate: valuing poetry for sentimental or patriotic reasons.",
    "He argues Chaucer lacks 'high seriousness' despite his greatness.",
    "'Poetry is at bottom a criticism of life' — his most famous definition.",
    "Arnold also wrote 'Culture and Anarchy' (1869) and influential essays on Wordsworth and Keats."
  ]
});

addText({
  "id": "the-metaphysical-poets",
  "paper": "241115",
  "paperTitle": "Literary Criticism",
  "type": "Essay",
  "title": "The Metaphysical Poets",
  "author": "T.S. Eliot",
  "year": 1921,
  "summary": "'The Metaphysical Poets' was written by T.S. Eliot in 1921 as a review of Herbert Grierson's anthology Metaphysical Lyrics and Poems of the Seventeenth Century, published in the Times Literary Supplement. It became one of the most influential critical essays of the 20th century — transforming the reputation of the Metaphysical poets (Donne, Herbert, Marvell, Vaughan, Crashaw) and providing a theoretical framework for Eliot's own Modernist poetics.\n\nThe essay begins by engaging with Samuel Johnson's 18th-century criticism of the Metaphysical poets. Johnson had argued that their elaborate comparisons — conceits — were often forced and unnatural, requiring so much intellectual effort that any genuine emotional effect was lost. He called it 'yoking heterogeneous ideas by violence together.' Eliot begins by taking this charge seriously — but then turns it into a virtue.\n\nEliot argues that the Metaphysical poets' ability to fuse seemingly disparate materials — intellectual argument, sensory experience, emotional intensity, physical imagery — into a single complex expression is not a fault but a supreme achievement. He calls this the 'unified sensibility': thought and feeling operating simultaneously, an intellectual idea felt as immediately as a physical sensation. For a poet like Donne, 'a thought was an experience; it modified his sensibility.'\n\nThe essay then introduces Eliot's most important concept: the 'dissociation of sensibility.' He argues that this unified sensibility was lost in the second half of the 17th century, with the rise of Milton and Dryden. 'In the seventeenth century a dissociation of sensibility set in, from which we have never recovered.' After this dissociation, poets either think clearly without feeling deeply (the Miltonic tradition) or feel deeply without thinking clearly (the Romantic tradition).\n\nThe essay's prescriptive argument follows: if the dissociation is the disease, the cure is a return to the Metaphysical condition — poetry that fuses thought and feeling. Modern poets must be difficult because modern experience is complex: 'Our civilisation comprehends great variety and complexity, and this variety and complexity, playing upon a refined sensibility, must produce various and complex results.'",
  "themes": [
    {
      "title": "Unified Sensibility — Thought and Feeling as One",
      "detail": "The concept of the 'unified sensibility' is Eliot's most important contribution to the history of literary criticism. It describes a condition in which thought and feeling — intellectual content and emotional experience — are not separate operations of the mind but a single, integrated response to experience.\n\nEliot's most striking illustration is his claim that for Donne, 'a thought was an experience; it modified his sensibility.' For most people, and in most poetry, a thought is something abstract, removed from the body, separate from feeling. But for Donne and the Metaphysical poets, thinking is itself a form of experience that affects the whole person. When Donne writes 'For God's sake hold your tongue, and let me love,' the argumentative energy, the emotional urgency, and the playful wit are entirely inseparable: they are one thing, expressed simultaneously.\n\nThis unified sensibility explains the Metaphysical conceit — the extended comparison between apparently unlike things (a pair of compasses and two lovers, a flea and a marriage bed). Johnson criticised these as forced. Eliot argues the opposite: these conceits are natural expressions of a mind for which all experience — intellectual, sensory, emotional — is available simultaneously as poetic material.\n\nThe contemporary relevance for Eliot's own poetics cannot be overstated. He was, in 1921, writing the poems that would become The Waste Land — a poem that draws on an extraordinary range of materials and fuses them into a single complex expression. The theory of the unified sensibility is the theoretical justification for this practice."
    },
    {
      "title": "Dissociation of Sensibility and the Defence of Difficulty",
      "detail": "The 'dissociation of sensibility' is Eliot's historical argument — his account of what went wrong in English poetry after the Metaphysical period. He locates the dissociation in the second half of the 17th century, with the rise of Milton and Dryden. 'In the seventeenth century a dissociation of sensibility set in, from which we have never recovered.'\n\nThe dissociation is the separation of thought from feeling. After the dissociation, poets either think clearly without feeling deeply, or feel deeply without thinking clearly. Tennyson had the finest ear since Milton but could not think his thoughts fully. Browning thought magnificently but lacked Tennyson's lyric refinement. Neither recovered the Metaphysical fusion.\n\nThe concept is Eliot's most controversial contribution. Critics have pointed out that it is essentially a polemical myth — constructed to justify his own poetic practice and to delegitimise the Romantic tradition he was reacting against. There is no precise historical moment of dissociation; the separation of thought and feeling is not clearly traceable to Milton and Dryden. Nevertheless, the concept gave criticism a vocabulary for discussing the relationship between intellectual and emotional content in poetry.\n\nThe essay's defence of poetic difficulty follows from this analysis. Modern poets must be difficult because modern experience is genuinely complex: 'Our civilisation comprehends great variety and complexity, and this variety and complexity, playing upon a refined sensibility, must produce various and complex results.' The difficulty is not obscurantism but necessity."
    }
  ],
  "quotes": [
    {
      "text": "A thought to Donne was an experience; it modified his sensibility.",
      "sig": "Eliot's most precise formulation of the unified sensibility. For Donne, thinking is not abstract but a lived experience — it changes how the whole person feels and responds. This is the quality that Eliot wants modern poetry to recover."
    },
    {
      "text": "In the seventeenth century a dissociation of sensibility set in, from which we have never recovered.",
      "sig": "The essay's most famous and most debated claim. The dissociation — the separation of thought from feeling — is Eliot's historical diagnosis of what went wrong in English poetry, and the framework within which he justifies his own Modernist project."
    },
    {
      "text": "Poets in our civilisation, as it exists at present, must be difficult.",
      "sig": "Eliot's defence of Modernist obscurity — not obscurantism but necessity. Modern experience is genuinely complex; poetry that attempts to capture this complexity honestly cannot be simple."
    }
  ],
  "importantQuestions": [
    "Explain what Eliot means by 'dissociation of sensibility.'",
    "What is the 'unified sensibility' according to Eliot?",
    "How does Eliot rehabilitate the Metaphysical poets?",
    "Discuss Eliot's defence of poetic difficulty.",
    "What is the relationship between 'The Metaphysical Poets' and Eliot's own poetic practice?",
    "Write a short note on T.S. Eliot as a literary critic."
  ],
  "rememberPoints": [
    "Published 1921 in the Times Literary Supplement — written as a review of Grierson's anthology.",
    "Metaphysical poets: Donne, Herbert, Marvell, Vaughan, Crashaw — 17th-century English poets.",
    "'Unified sensibility' = thought and feeling working simultaneously.",
    "'Dissociation of sensibility' = their separation — begins with Milton and Dryden in the late 17th century.",
    "Dr. Samuel Johnson coined the term 'Metaphysical poets' disparagingly in his 'Life of Cowley.'",
    "Eliot's essay rehabilitates the Metaphysicals after nearly two centuries of critical neglect.",
    "The essay is both criticism and manifesto — justifies Eliot's own Modernist poetic practice.",
    "Modern poets must be 'difficult' because modern experience is genuinely complex.",
    "The essay was published in the same year as The Waste Land."
  ]
});

addText({
  "id": "beloved",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Novel",
  "title": "Beloved",
  "author": "Toni Morrison",
  "year": 1987,
  "summary": "Beloved, published in 1987 and winner of the Pulitzer Prize for Fiction in 1988, is widely considered Toni Morrison's masterpiece. Morrison won the Nobel Prize for Literature in 1993. The novel is based on the true story of Margaret Garner, an enslaved African American woman who in 1856 killed her infant daughter rather than allow her to be taken back into slavery.\n\nThe novel is set in Cincinnati, Ohio, in the years immediately following the Civil War (approximately 1873), with extensive flashbacks to a Kentucky plantation called Sweet Home. The central character is Sethe, a formerly enslaved woman who escaped from Sweet Home to Cincinnati with her four children. The novel opens with Sethe living alone with her daughter Denver in a haunted house at 124 Bluestone Road — haunted by the ghost of the baby Sethe killed eighteen years earlier.\n\nWhen Paul D — a man from Sweet Home — arrives, he drives the ghost out of the house. He and Sethe begin a tentative relationship. Then a young woman appears: she is called Beloved — the single word on the baby's tombstone. Beloved is approximately twenty years old, has no memories of a childhood, seems recently emerged from the water, and knows things about Sethe that only Sethe's dead daughter could know. She moves into the house and becomes increasingly consuming and destructive.\n\nThe novel's time scheme is deliberately fragmented — it moves between the present action in Cincinnati and Sethe's memories of the slavery years, surfacing and resurging like trauma. Sethe has a word for this: 'rememory' — the past that has a physical existence independent of the individual who experienced it, that can be stumbled into by people who were not even there.\n\nThe central traumatic event is revealed gradually: when the slave catchers came to 124 with Schoolteacher, Sethe took her children to the woodshed and killed her baby daughter to prevent her from being returned to slavery. Beloved, as she settles into the household, forces Paul D to leave (she has a supernatural power over him) and demands all of Sethe's attention, eating voraciously, growing increasingly destructive.\n\nDenver, prompted by desperation, eventually goes to the community for help — the novel's turning point. The women of the community gather at the house to pray and sing and drive Beloved out. When a white man (Mr. Bodwin) arrives on the scene, Sethe lunges at him with an ice pick, reliving the moment of Schoolteacher's arrival. The women hold her back. Beloved disappears. Paul D returns to Sethe and tells her she is her own 'best thing.' Denver is flourishing. The novel's final pages meditate on Beloved as a figure who should be forgotten but cannot entirely be forgotten: 'This is not a story to pass on.' Repeated three times. Morrison has just passed it on.",
  "themes": [
    {
      "title": "Memory, Trauma, and 'Rememory'",
      "detail": "The central formal and thematic challenge of Beloved is the representation of traumatic memory. Morrison's novel does not tell its story chronologically; it circles around the central traumatic event — Sethe's killing of her daughter — gradually revealing more details, in the way that genuine traumatic memory works. Trauma survivors do not narrate their experience in orderly sequence; they return to it obliquely, in fragments, triggered by present-tense experiences that echo past ones.\n\nSethe's word 'rememory' is the novel's most important coinage. She describes a kind of memory that has a physical, objective existence — not merely internal but out there in the world, capable of being experienced by people who were not present at the original event. 'If you go there and you never was there — if they never put a foot down on it — even then, it will happen again; it will be there for you, waiting for you.' In the novel's world, rememory is what produces Beloved herself — a figure embodying not only Sethe's dead daughter but the collective trauma of enslaved people.\n\nThe trauma of slavery cannot simply be left behind. Paul D, when he first arrives at 124, has a 'tobacco tin' in his chest where his heart used to be — a metaphor for the way he has locked away his most painful memories in order to survive. When Beloved opens the tin, he is overwhelmed by what has been suppressed.\n\nThe novel's engagement with trauma has a political dimension. Morrison wrote Beloved in the context of American culture's tendency to minimise the history of slavery. The novel insists: slavery's trauma is not over; it is still here, in the rememory of the land, in the distorted relationships, in the damaged selfhood of its survivors and their descendants."
    },
    {
      "title": "Slavery's Destruction of the Maternal Bond",
      "detail": "One of Morrison's most sustained and devastating arguments concerns what slavery did to the most fundamental of human bonds: the bond between mother and child. The institution of chattel slavery treated enslaved people as property — and this meant that the children of enslaved women belonged to the slaveholder, not to their mothers. Enslaved mothers could have their children sold at any moment.\n\nSethe's killing of her baby daughter is not simply an act of madness. It is the act of a woman who has internalised the horror of slavery to the point where death seems preferable to continued existence within it. She cannot let her daughter be taken back. Her 'love' — and this is Morrison's most painful argument — is a love so damaged by slavery that it can express itself as murder.\n\nBaby Suggs's life history provides the wider context. She had eight children by six different slave men; none remained with her. They were sold, rented out, disappeared. When she finally reaches Cincinnati as a freed woman, her response is a spiritual determination to teach other Black people to love their own flesh, since slavery had taught them that their flesh was not their own.\n\n'Here. In this here place, we flesh; flesh that weeps, laughs; flesh that dances on bare feet in grass. Love it. Love it hard. Yonder they do not love your flesh. They despise it.' Baby Suggs's sermon in the clearing is the novel's most explicit statement of what slavery destroyed: the simple human right to inhabit one's own body, to love one's own flesh, to possess oneself."
    },
    {
      "title": "Community, Isolation, and the Process of Healing",
      "detail": "One of the novel's central arguments concerns the relationship between individual and community: the healing of traumatic damage cannot occur in isolation but requires the presence and support of a community.\n\nSethe's isolation at 124 Bluestone Road is the consequence of the community's judgment of her killing of her daughter. The freed Black community of Cincinnati had been building itself up under Baby Suggs's spiritual leadership. When Sethe's act became known, the community was horrified and withdrew — leaving Sethe utterly alone, making her more vulnerable to Beloved's possession.\n\nWithout the community's presence, the house at 124 was sealed within its own traumatic past. Sethe and Denver had no one to help them distinguish between Beloved's consuming demands and what was genuinely good for them.\n\nIt is Denver who breaks the isolation — driven by desperation to seek help from the community. Morrison presents this as a form of heroism: Denver, isolated her entire life, must overcome her own fear and shame to approach the community and ask for help. The community's response — beginning with practical help (food, work, employment for Denver) and culminating in the spiritual exorcism of Beloved — restores the connection between 124 and the larger world.\n\nThe final exorcism is a community act. The women gather, they pray and sing, they use the spiritual resources of their collective life to drive out the ghost of the past. This is Morrison's most explicit argument about healing: it cannot be achieved individually. The individual must be reintegrated into the community; the collective trauma must be collectively named and grieved."
    }
  ],
  "quotes": [
    {
      "text": "124 was spiteful. Full of a baby's venom.",
      "sig": "The novel's famous opening — the house number as the subject of the sentence, immediately establishing the physical presence of supernatural trauma."
    },
    {
      "text": "She is a friend of my mind. She gather me, man. The pieces I am, she gather them and give them back to me in all the right order.",
      "sig": "Paul D about Sethe — one of the novel's most tender statements. Slavery and trauma scattered the self into fragments; love is the force that gathers them back into coherence."
    },
    {
      "text": "Freeing yourself was one thing; claiming ownership of that freed self was another.",
      "sig": "One of the novel's most important observations. Achieving legal freedom from slavery does not automatically produce genuine psychological freedom — the self that has been enslaved must be actively reclaimed."
    },
    {
      "text": "This is not a story to pass on.",
      "sig": "Repeated three times in the novel's final pages — a profound irony, since Morrison has just passed the story on. Captures the tension between the necessity of forgetting (for survival) and the necessity of remembering (for justice)."
    },
    {
      "text": "Here. In this here place, we flesh; flesh that weeps, laughs; flesh that dances on bare feet in grass. Love it. Love it hard.",
      "sig": "Baby Suggs's sermon in the clearing — the novel's most positive and most explicitly political statement. Slavery denied enslaved people ownership of their own bodies; Baby Suggs insists on the right to inhabit and love one's own flesh as an act of resistance and healing."
    }
  ],
  "importantQuestions": [
    "Discuss the theme of memory and trauma ('rememory') in Beloved.",
    "Who is Beloved? Discuss her significance as a character and a symbol.",
    "Analyse Sethe's act of infanticide — how does Morrison contextualise it?",
    "Discuss Morrison's use of the supernatural in Beloved.",
    "How does Beloved explore the legacy of slavery on African American identity?",
    "Write a character sketch of Sethe.",
    "Discuss the theme of community and isolation in the novel.",
    "How does Morrison use time and narrative structure?",
    "Discuss Baby Suggs and her significance."
  ],
  "rememberPoints": [
    "Published 1987 — won the Pulitzer Prize for Fiction (1988).",
    "Morrison won the Nobel Prize for Literature (1993) — first African American woman to do so.",
    "Based on the true story of Margaret Garner, an enslaved woman who killed her daughter in 1856.",
    "'124 was spiteful' — the house number as the opening subject; immediately establishes the haunting.",
    "Sweet Home — the plantation's name is bitterly ironic; nothing about it was sweet.",
    "'Rememory' — Sethe's coined term for traumatic memory with physical, objective existence.",
    "Beloved may represent: the individual dead daughter, the collective dead of the Middle Passage, suppressed traumatic memory.",
    "The tobacco tin — Paul D's metaphor for the emotions and memories he has locked away to survive.",
    "Denver's outreach to the community is the novel's turning point — healing requires collective engagement.",
    "The novel refuses chronological narration — the fragmented structure embodies traumatic memory."
  ]
});

addText({
  "id": "tale-of-two-cities",
  "paper": "241101",
  "paperTitle": "Nineteenth Century Novel",
  "type": "Novel",
  "title": "A Tale of Two Cities",
  "author": "Charles Dickens",
  "year": 1859,
  "summary": "A Tale of Two Cities (1859) is set in London and Paris before and during the French Revolution (roughly 1775-1793). It opens with the famous antithetical passage — 'It was the best of times, it was the worst of times' — establishing the novel's structural principle of duality.\n\nThe story begins when Doctor Alexandre Manette is released from the Bastille after eighteen years of wrongful imprisonment, mentally shattered and obsessively cobbling shoes in a Paris garret. His daughter Lucie travels with Mr. Lorry of Tellson's Bank to bring him to London. Manette gradually recovers under Lucie's loving care, though he remains vulnerable to relapses.\n\nFive years later, Charles Darnay — a young Frenchman accused of treason — is acquitted at a London trial when Sydney Carton, a brilliant but dissolute lawyer, points out that he and Darnay look so strikingly alike that no witness can be certain of identification. Both Darnay and Carton fall in love with Lucie. Darnay, who is actually Charles Evrémonde (a French aristocrat who has renounced his family's cruelty), confides this to Doctor Manette and receives his blessing. Lucie and Darnay marry. Carton, accepting that Lucie can never love him, pledges his life to her happiness.\n\nIn Paris, the Revolution builds under the Defarges — wine-shop owners who are secret revolutionary leaders. Madame Defarge knits constantly, encoding the names of enemies into her work. The Marquis St. Evrémonde (Darnay's uncle) kills a child with his carriage without remorse — a vivid emblem of aristocratic cruelty. The Bastille falls in 1789. France descends into the Terror.\n\nDarnay returns to France to help an imprisoned servant and is himself arrested as an aristocrat. Doctor Manette uses his status as a former Bastille prisoner to secure Darnay's first acquittal — but Darnay is immediately re-arrested. At the second trial, a letter Manette had written in the Bastille is read aloud: the Evrémonde brothers had committed horrific crimes against a peasant family — Madame Defarge's family — and had imprisoned Manette for trying to report them. Darnay is sentenced to the guillotine.\n\nSydney Carton visits Darnay in prison, drugs him, and — using their physical resemblance — has himself dressed in Darnay's clothes. Darnay is carried out unconscious; Carton remains in his place. The Darnay family escapes France. Madame Defarge goes to Lucie's lodgings to denounce her but finds only Miss Pross, Lucie's English companion. In the struggle that follows, Madame Defarge is killed by her own pistol. Miss Pross is left permanently deaf.\n\nCarton goes to the guillotine in Darnay's place. He faces death with calm and inner peace. His famous final thought — 'It is a far, far better thing that I do, than I have ever done; it is a far, far better rest that I go to than I have ever known' — expresses his sense of spiritual resurrection through sacrifice. The novel argues that individual acts of selfless love, not political violence, are what truly redeem humanity.",
  "themes": [
    {
      "title": "Resurrection and Rebirth",
      "detail": "Resurrection is the most important and pervasive theme in A Tale of Two Cities. The secret message at the novel's opening is 'Recalled to Life' — referring to Doctor Manette's release from the Bastille. This phrase becomes the novel's central metaphor.\n\nDoctor Manette's resurrection is the first and most sustained. He has been buried alive for eighteen years, losing his name, his mind, and his identity — regressing into obsessive cobbling that was his only refuge from madness. His recovery through Lucie's patient love is slow and fragile; he remains vulnerable to relapses triggered by stress throughout the novel.\n\nCharles Darnay experiences multiple resurrections: acquitted at his treason trial in London; acquitted at his first revolutionary trial in France; and finally, through Carton's sacrifice, escaping the guillotine altogether. Each escape from death deepens the theme.\n\nSydney Carton's resurrection is the most profound and spiritually resonant. At the beginning of the novel, Carton is already a kind of living dead man — brilliant but entirely without purpose, drowning in self-contempt. In dying for Darnay, he achieves genuine rebirth: he finds the purpose his life always lacked. His death is, paradoxically, the most fully alive moment of his life. Dickens frames this in explicitly Christian terms — Carton quotes from the Gospel of John ('I am the resurrection and the life') as he prepares to die.\n\nThe theme also operates historically: the French Revolution attempts national rebirth — the destruction of the old corrupt order. But Dickens shows that violent revolution creates its own forms of death and degradation. True resurrection, the novel insists, can only come through individual acts of love and sacrifice, not through collective violence."
    },
    {
      "title": "Sacrifice and Selflessness",
      "detail": "The act of self-sacrifice is the moral climax of A Tale of Two Cities. Sydney Carton's decision to die in Charles Darnay's place is one of the most famous acts of fictional sacrifice in English literature.\n\nCarton is introduced as a man who has wasted his considerable gifts. He is sharper and more capable than his colleague Stryver, yet allows Stryver to take all the credit while he does the work in the shadows. He is fully aware of his own failure: 'I am a disappointed drudge,' he tells Lucie. What redeems him is that he recognises in Lucie something genuinely worth caring for. His love for her is selfless from the outset — he knows she loves Darnay and never attempts to undermine that.\n\nHis pledge to Lucie — 'I would embrace any sacrifice for you and for those dear to you' — is made sincerely long before any sacrifice is required. When the moment comes, Carton does not hesitate. The sacrifice is deliberate, premeditated, and freely chosen. He goes to the prison knowing exactly what he intends to do; he has even prepared the forged documents needed to get the Darnay family out of France.\n\nThe sacrifice is also redemptive for Carton himself. He dies not as the wasted man he has been but as someone who has finally acted in accordance with his best self. His last thoughts — envisioning a future where his name is honoured by Lucie's descendants — are characterised by a peace entirely absent from his previous life. Dickens presents this as a form of Christian martyrdom: the willing giving of one's life so that others may live."
    },
    {
      "title": "Duality — Two Cities, Two Men, Justice and Revenge",
      "detail": "A Tale of Two Cities is constructed on duality at every level — the two cities, the two men who look alike, the best and worst of times, love and hatred, justice and revenge. This structural principle expresses Dickens's central insight about revolution and violence.\n\nThe most obvious duality is between London and Paris. London, though imperfect, is stable and rational. Paris is volatile and passionate, capable of both heroic sacrifice and horrific cruelty. Dickens presents revolutionary France with genuine sympathy — the oppressed have legitimate grievances — but also with moral horror at what the Revolution becomes.\n\nThe physical resemblance between Carton and Darnay is central to the plot and to the novel's meaning. They look so alike that witnesses cannot tell them apart — this enables the novel's climax. But they are moral and psychological opposites: Darnay is responsible and purposeful; Carton is dissolute and self-destructive. Yet the resemblance suggests something deeper: the difference between them is circumstantial rather than innate. In his final act, Carton becomes, briefly, more than Darnay could ever be.\n\nThe duality between justice and revenge runs through the portrayal of Madame Defarge. She represents the Revolution's legitimate grievance — her family was destroyed by aristocratic cruelty. But her hatred becomes totalising and indiscriminate: she wants not only to punish the guilty but to destroy all the Evrémondes, including Lucie and her child. The Revolution follows the same trajectory: born from genuine injustice, it becomes its own form of monstrous oppression."
    },
    {
      "title": "Class Injustice and the Seeds of Revolution",
      "detail": "Dickens is unambiguous about the causes of the French Revolution: the extreme and dehumanising cruelty of the French aristocracy created the conditions that made violent revolution inevitable.\n\nThe Marquis St. Evrémonde is Dickens's emblem of aristocratic inhumanity. The scene in which his carriage kills a child in a Paris street — and he responds by throwing a coin to the grieving father with contemptuous indifference, complaining the child might have damaged the carriage — is one of the most damning indictments of class privilege in Victorian fiction. He sees the poor not as human beings but as obstacles.\n\nDickens shows the accumulated weight of this injustice through the wine-shop crowd who lap up wine from the street when a cask breaks — their faces shining with desperate, hungry joy. These are people so thoroughly deprived that the accidental spillage of wine is cause for celebration. The revolutionary violence that follows is the inevitable response to a system that treats human beings this way.\n\nBut Dickens is equally clear that the Revolution, once launched, reproduces the same arbitrary cruelty it was supposed to abolish. The revolutionary tribunals, the denunciations made out of personal revenge, the extension of terror beyond the guilty to the innocent — all of this mirrors the aristocratic system's arbitrariness. Darnay is condemned not for anything he has personally done but for his family name — the same logic by which the aristocracy oppressed the poor."
    }
  ],
  "quotes": [
    {
      "text": "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness...",
      "sig": "The famous opening establishing the novel's central structural principle of duality. The antitheses apply equally to 18th-century England and France — and by extension to all historical ages. Sets up every contrast the novel will dramatise."
    },
    {
      "text": "It is a far, far better thing that I do, than I have ever done; it is a far, far better rest that I go to than I have ever known.",
      "sig": "Carton's final thought as he goes to the guillotine. The most celebrated line in the novel — expressing the spiritual peace of a man who has finally acted in accordance with his best self. His death is his resurrection."
    },
    {
      "text": "Recalled to life.",
      "sig": "The novel's recurring motif. First used as a coded message about Manette's release from the Bastille; it becomes the central metaphor for resurrection throughout — applied to Manette, Darnay, and ultimately Carton."
    },
    {
      "text": "I am the resurrection and the life, saith the Lord: he that believeth in me, though he were dead, yet shall he live.",
      "sig": "Carton quotes the Gospel of John as he waits to go to the guillotine. Dickens frames his sacrifice in explicitly Christian terms — Carton as a Christ-like figure dying so that others may live."
    }
  ],
  "importantQuestions": [
    "Discuss the theme of resurrection and rebirth in A Tale of Two Cities.",
    "Analyse the character of Sydney Carton. How does Dickens present his moral transformation?",
    "How does Dickens depict the French Revolution? Is his portrayal sympathetic or critical?",
    "Discuss the theme of duality in A Tale of Two Cities.",
    "Write a character sketch of Madame Defarge — what does she represent?",
    "Compare Sydney Carton and Charles Darnay. What is the significance of their physical resemblance?",
    "How does Dickens portray class injustice and aristocratic cruelty?",
    "Write a short note on Doctor Manette and his psychological condition.",
    "Discuss the significance of Carton's final act."
  ],
  "rememberPoints": [
    "Published 1859 — serialised in Dickens's journal All the Year Round.",
    "The two cities are London and Paris. Historical period: 1775-1793.",
    "Carton and Darnay look identical — this physical resemblance enables the climax.",
    "Madame Defarge knits the names of condemned enemies into her work throughout.",
    "Doctor Manette imprisoned 18 years in the Bastille — cobbling is his psychological trauma response.",
    "Darnay's real name is Charles Evrémonde — his aristocratic identity is the source of his danger.",
    "The Bastille falls July 14, 1789 — the pivotal historical event of the novel.",
    "Miss Pross kills Madame Defarge in a struggle and is left permanently deaf.",
    "'Recalled to Life' is the novel's central recurring phrase — resurrection as theme.",
    "The novel is Dickens's best-selling work of all time."
  ]
});

addText({
  "id": "jane-eyre",
  "paper": "241101",
  "paperTitle": "Nineteenth Century Novel",
  "type": "Novel",
  "title": "Jane Eyre",
  "author": "Charlotte Brontë",
  "year": 1847,
  "summary": "Jane Eyre (1847), published under the pseudonym Currer Bell, is narrated in first person by Jane herself. It is a bildungsroman tracing Jane from orphaned childhood to mature, self-possessed womanhood.\n\nJane is an orphan raised with contempt by her aunt Mrs. Reed and bullied by her cousin John Reed. The defining incident of her childhood is being locked in the red room as punishment — she faints from terror. She is sent to Lowood Institution, a grim school for orphan girls run by the hypocritical Mr. Brocklehurst, who preaches austerity while his own family lives in luxury. At Lowood, Jane forms her most important friendship with Helen Burns, a spiritually serene girl who endures suffering with Christian patience. Helen dies of tuberculosis — a formative loss. Jane remains at Lowood for eight years, then advertises for a governess post.\n\nShe is hired at Thornfield Hall by the brooding Mr. Edward Rochester. Thornfield is grand but strange, with unexplained laughter echoing from the upper floors. Rochester is abrupt, unconventional, and physically powerful without being conventionally handsome. He and Jane develop an unusual relationship — frank, intellectually combative, and oddly equal despite the gulf of class and social position.\n\nRochester proposes to Jane in the garden. She accepts with fierce joy. At the altar, a solicitor announces that Rochester already has a wife: Bertha Mason, living in Thornfield's attic — a mad woman he was tricked into marrying. Rochester pleads with Jane to remain as his companion. Jane, devastated but morally clear, refuses — she will not remain without legal marriage. She flees before dawn and nearly dies on the moors before being taken in by the Rivers siblings: St. John, Diana, and Mary.\n\nJane discovers she and the Rivers are cousins and inherits 20,000 pounds from an uncle in Madeira. She insists on splitting it four ways. St. John Rivers, a coldly handsome, fanatically devoted clergyman preparing to go as a missionary to India, asks Jane to accompany him as his wife — not because he loves her but because she would make an ideal missionary companion. Jane nearly succumbs to his compelling certainty, but recognises that marrying him would destroy her. At the moment of greatest temptation, she hears Rochester's voice calling her name across the distance.\n\nJane returns to find Thornfield a burnt ruin — Bertha set it alight and leapt to her death. Rochester, trying to save his servants, was blinded and lost a hand. Jane goes to him at Ferndean manor. They reunite with mutual joy and marry quietly. Two years later, Rochester regains partial sight — enough to see their first child. Reader, I married him.",
  "themes": [
    {
      "title": "Female Independence and Self-Respect",
      "detail": "Jane Eyre is often described as the first great feminist novel in English. Jane's independence is not political but profoundly personal: she insists on her right to be seen and valued as a full human being regardless of her poverty, her plainness, and her social position.\n\nJane's independence first manifests as raw rage. Her refusal to submit passively to John Reed's bullying, her defiance of Mrs. Reed, her furious denunciation of Brocklehurst — all represent a self that refuses to be silenced despite having no social power. Helen Burns counsels Christian patience; Jane cannot fully accept this.\n\nHer most famous speech to Rochester — 'I am no bird; and no net ensnares me: I am a free human being with an independent will' — is a declaration not of social equality but of psychological equality. Rochester cannot buy her spirit or trap her into emotional submission.\n\nHer decision to leave Thornfield after the revelation of Bertha's existence is the novel's most significant demonstration of female independence. Rochester offers love, security, and a life in Europe — on the condition that she accept the role of his mistress. Jane refuses, despite her love for him and despite having no clear plan. 'I care for myself. The more solitary, the more friendless, the more unsustained I am, the more I will respect myself.'\n\nThe novel's ending confirms her equality. Jane returns to Rochester as an independently wealthy woman who has chosen freely. Rochester now needs her rather than simply desiring her. Their marriage is a union of genuine equals."
    },
    {
      "title": "The Gothic — Bertha Mason, Mystery, and Repressed Passion",
      "detail": "Jane Eyre is one of the most important Gothic novels in English. The Gothic is the form through which Brontë explores repressed passion, social injustice, and the fragility of the boundaries between sanity and madness.\n\nThornfield Hall is the novel's central Gothic space: grand and labyrinthine, full of long corridors and locked rooms. The unexplained laughter from the third floor creates an atmosphere of barely suppressed menace. The secret is Bertha Mason — Rochester's mad wife locked in the attic. She is compared to a hyena; she moves on all fours; she tears and bites. She sets fire to Rochester's bed, tears Jane's wedding veil on the night before the wedding, visits Jane's room in a terrifying nocturnal scene, and eventually burns Thornfield to the ground.\n\nFeminist critics — most influentially Sandra Gilbert and Susan Gubar in The Madwoman in the Attic (1979) — argue that Bertha is Jane's shadow self or double: she embodies the rage and passion that Jane is too constrained by propriety to express openly. The fire Bertha ultimately sets can be read as the final unleashing of all the suppressed female anger in the novel.\n\nThe red room at Gateshead is the earliest Gothic space — a room of crimson and white where Jane is imprisoned as a child and believes she sees her uncle's ghost. Brontë uses the Gothic not for mere thrills but to explore the psychic costs of a social system that represses female passion and confines women to narrow roles."
    },
    {
      "title": "Religion, Morality, and Personal Conscience",
      "detail": "Jane Eyre is deeply engaged with questions of religion and morality in an unusually personal and non-orthodox way. Brontë presents several contrasting religious figures, none representing her own view. Jane's religion is deeply individual, rooted in feeling and conscience rather than in doctrine or social convention.\n\nMr. Brocklehurst represents religious hypocrisy — the cold, punitive face of Evangelical Christianity that preaches self-denial for others while living comfortably himself. His religion is a tool of social control.\n\nHelen Burns represents Christian patience and acceptance — a genuinely spiritual temperament that finds meaning in resignation to God's will. Jane admires and loves Helen but cannot follow her path: Jane's rage against injustice is too strong for her to accept Helen's serene transcendence.\n\nSt. John Rivers represents religious fanaticism — a cold, magnificent religious zeal entirely cut off from human warmth. He is drawn to Jane not because he loves her as a person but because her qualities would make her a useful instrument of God's work. Jane recognises that submitting to him would destroy her.\n\nJane's own religion is intimate and personal. When she faces her most agonising decision — whether to remain with Rochester — she hears an inner voice she attributes to God: 'My Maker and mine, keep me from wrong.' It is not social convention she obeys but her own deepest moral instinct. This religion of conscience is what Brontë presents as genuine faith."
    },
    {
      "title": "Fire and Ice — Passion and Repression",
      "detail": "Throughout Jane Eyre, Brontë uses the contrasting imagery of fire and ice to explore the tension between passion and repression. This imagery is structural — it recurs at every major turning point and defines the novel's central emotional argument.\n\nFire represents passion, desire, anger, and the life force itself. Jane is repeatedly associated with fire — her eyes have fire in them; she saves Rochester when his bed catches fire. Rochester himself is volcanic — his passion is violent and ungovernable. The actual fires in the novel — both connected to Bertha, who embodies ungoverned passion and rage — are ambivalent: they can warm and sustain, but if uncontrolled, they destroy.\n\nIce and cold represent repression, duty imposed from outside, and the death of feeling. Lowood in winter — children cold, underfed, suppressed — is an image of institutional repression. St. John Rivers is repeatedly associated with cold: described as marble, as an iceberg, as a statue. His coldness is the product of ferocious self-suppression of feeling in the service of religious duty.\n\nThe novel's emotional arc traces Jane's navigation between these two poles. She must learn to govern her passion without suppressing it — to maintain the fire without being destroyed by it. The climax — Thornfield burning, Rochester blinded — is the fire finally consuming what it cannot be contained in. Jane's return to Rochester is a reconciliation: a love that can now burn at the right temperature."
    }
  ],
  "quotes": [
    {
      "text": "I am no bird; and no net ensnares me: I am a free human being with an independent will.",
      "sig": "Jane to Rochester — the novel's most celebrated statement of female independence. Asserts psychological freedom within social constraint. One of the defining speeches of 19th-century English literature."
    },
    {
      "text": "Do you think, because I am poor, obscure, plain and little, I am soulless and heartless?",
      "sig": "Jane confronting Rochester. Asserts moral and spiritual equality regardless of class or appearance. One of the great speeches of English fiction."
    },
    {
      "text": "I care for myself. The more solitary, the more friendless, the more unsustained I am, the more I will respect myself.",
      "sig": "Jane's internal resolution as she prepares to leave Thornfield. Captures her moral core: self-respect as the foundation of genuine integrity, even at enormous personal cost."
    },
    {
      "text": "Reader, I married him.",
      "sig": "The famous opening of the final chapter — Jane addresses the reader directly. One of the most celebrated sentences in English literature, signalling her agency and ownership of her own story."
    }
  ],
  "importantQuestions": [
    "Discuss Jane Eyre as a feminist novel.",
    "Analyse the character of Jane Eyre, tracing her development from childhood to maturity.",
    "Discuss the role of the Gothic in Jane Eyre.",
    "Who is Bertha Mason and what does she symbolise?",
    "Compare St. John Rivers and Rochester as potential partners for Jane.",
    "Discuss the theme of religion in Jane Eyre.",
    "How does Brontë use fire and ice imagery in Jane Eyre?",
    "Write a character sketch of Rochester.",
    "Discuss the bildungsroman structure of Jane Eyre."
  ],
  "rememberPoints": [
    "Published 1847 under pseudonym 'Currer Bell' — Brontë concealed her gender.",
    "Bildungsroman — first-person narrative of Jane's psychological and moral development.",
    "Bertha Mason is the 'madwoman in the attic' — Rochester's legally valid wife locked on the third floor.",
    "The red room at Gateshead — Jane's first Gothic experience, establishing the novel's atmosphere.",
    "Lowood Institution is based on Cowan Bridge school — conditions caused the deaths of two of Brontë's sisters.",
    "Helen Burns is based on Brontë's sister Maria, who died at Cowan Bridge.",
    "St. John Rivers represents fanatical religious duty — cold and tyrannical; a foil to Rochester.",
    "Jane inherits 20,000 pounds from her uncle John Eyre in Madeira — economic independence.",
    "Rochester loses his sight and a hand saving servants from the Thornfield fire.",
    "Feminist critics Sandra Gilbert and Susan Gubar: Bertha as Jane's 'double' in The Madwoman in the Attic (1979)."
  ]
});

addText({
  "id": "tess-of-the-durbervilles",
  "paper": "241101",
  "paperTitle": "Nineteenth Century Novel",
  "type": "Novel",
  "title": "Tess of the d'Urbervilles",
  "author": "Thomas Hardy",
  "year": 1891,
  "summary": "Tess of the d'Urbervilles (1891) is Thomas Hardy's most powerful and controversial novel. Its full title — Tess of the d'Urbervilles: A Pure Woman Faithfully Presented — challenges Victorian moral consensus, insisting that Tess remains morally pure despite her rape and its consequences. Initially rejected by publishers as too immoral, the novel established Hardy's reputation as a writer willing to confront uncomfortable social truths.\n\nThe story is set in Hardy's fictional Wessex (based on Dorset). John Durbeyfield, a vain peasant carter, learns that his family may descend from the ancient noble d'Urberville family. The Durbeyfields send their beautiful eldest daughter Tess to claim kin with the wealthy Stoke-d'Urbervilles — a newly rich family who have simply purchased the ancient name with no genuine connection to the lineage.\n\nAt the Stoke-d'Urberville estate, Tess is pursued relentlessly by Alec d'Urberville, a young man of aggressive sexual confidence. Alec finds Tess asleep in a wood after a dance and sexually violates her. Hardy is deliberately ambiguous about whether this constitutes rape or seduction — but the power imbalance is unmistakable: Alec is wealthy, dominant, and manipulative; Tess is poor, exhausted, and innocent.\n\nTess returns home pregnant and gives birth to a boy she names Sorrow. When the local vicar refuses to baptise a child of such origins, Tess baptises Sorrow herself — a moving scene of improvised maternal ritual. Sorrow dies in infancy. Tess moves away to find work at Talbothays Dairy in the lush Valley of the Great Dairies — the novel's most beautiful, briefly hopeful section. Here she meets Angel Clare, an idealistic clergyman's son who has rejected the Church and is learning dairy farming. Angel falls in love with Tess — or rather with his idealised image of her as a fresh and virginal daughter of Nature.\n\nTess tries several times to tell Angel about her past. On their wedding night, Angel confesses to his own past sexual liaison and receives Tess's forgiveness. Tess then tells Angel her history. Despite having confessed his own transgression, Angel cannot forgive hers. He abandons Tess and goes to Brazil. This is the novel's most damning indictment of Victorian sexual hypocrisy.\n\nTess endures months of brutal winter fieldwork at Flintcomb-Ash farm — a bleak chalk upland that mirrors her suffering. Alec d'Urberville reappears, apparently converted to evangelical Christianity but quickly abandoning his religious pose. In exhaustion and desperation, Tess becomes Alec's kept woman — she has run out of options and resistance.\n\nAngel returns from Brazil a changed and genuinely repentant man. When he tracks Tess down, she tells him it is too late. In anguished rage, Tess kills Alec with a carving knife. She and Angel have a few days of peaceful happiness before the police close in. Tess is captured at Stonehenge — sleeping on a great flat altar stone at dawn. She is tried, convicted of murder, and executed. Hardy's final line — The President of the Immortals had ended his sport with Tess — uses a classical allusion to suggest Tess was a plaything of cosmic indifference.",
  "themes": [
    {
      "title": "The Sexual Double Standard and Victorian Hypocrisy",
      "detail": "The central moral argument of the novel is an indictment of the Victorian sexual double standard: the social code that judged women's sexual history with unforgiving severity while extending comfortable tolerance to men's.\n\nAngel Clare is presented as a progressive, free-thinking young man who professes to believe in social equality. Yet when he discovers that Tess has a sexual history — though one she did not choose — he is incapable of applying his stated principles. The shattering irony is that Angel himself confessed to his own sexual misconduct and received Tess's forgiveness. Tess does not consider Angel's past a reason to love him less. But Angel cannot extend the same understanding. His double standard is so deeply internalised that he cannot even see it.\n\nHardy makes Tess's violation unambiguously non-consensual through his careful construction of Alec's character — manipulative, persistent, physically intimidating — and through Tess's evident distress. The title's insistence that Tess is a pure woman is Hardy's direct challenge to Victorian moral consensus: a woman's moral purity is not compromised by what was done to her against her will.\n\nThe novel's social analysis extends beyond individual characters. Tess's beauty makes her vulnerable — men see her as an object of desire rather than as a full human being. Alec's wealth gives him social power to pursue and ultimately destroy her. The Church, the legal system, and social convention all operate to enforce the double standard that condemns Tess while accommodating Alec and Angel."
    },
    {
      "title": "Fate, Determinism, and Hardy's Pessimism",
      "detail": "Hardy was deeply influenced by the philosophical pessimism of his era — the Darwinian vision of a natural world without design or purpose. Tess of the d'Urbervilles gives this pessimism its most sustained novelistic expression: Tess seems doomed from the very beginning, and the novel accumulates evidence that the forces arrayed against her are so overwhelming that no individual effort or virtue could have saved her.\n\nThe machinery of Tess's fate is constructed from multiple sources. There is the d'Urberville ancestry — the irony that John Durbeyfield's discovery of noble ancestry leads directly to Tess's destruction. There is Tess's beauty, which makes her a target for Alec and later an object of idealisation for Angel. There is her poverty, which forces her repeatedly into vulnerability.\n\nHardy uses the landscape of Wessex as a symbolic register of Tess's fate. The Valley of the Great Dairies (Talbothays), where she meets Angel, is lush, fertile, and golden — a landscape of hope. Flintcomb-Ash, where she works after Angel abandons her, is bleak and cold — a landscape that offers nothing. The Stonehenge plain where she is finally captured is ancient and indifferent — a landscape that precedes human civilisation.\n\nThe famous final sentence — The President of the Immortals had ended his sport with Tess — frames Tess's story as the sport of cosmic indifference. Hardy borrows from Aeschylus to suggest that the forces governing human life are not benevolent or just. Those who are virtuous are no more protected by virtue than those who are wicked."
    },
    {
      "title": "Nature, Landscape, and Rural Decline",
      "detail": "Hardy's presentation of the Wessex landscape is one of the most sustained and powerful uses of setting in English fiction. The landscape tracks Tess's inner life with extraordinary precision.\n\nThe Valley of the Great Dairies at Talbothays is described with ecstatic sensory richness: deep meadow grass, the sound of water, the warmth of summer evenings. This is a landscape of fertility and pleasure, and Tess in this setting comes alive — she becomes sensuous, relaxed, and open to love.\n\nThe contrast with Flintcomb-Ash is brutal. This farm on the chalk uplands is described with grey, stripped austerity: fields white with frost, mechanical and exhausting work. Hardy describes the polar birds overhead — survivors of storms that have destroyed other birds — as emblems of endurance without pleasure. Tess endures here because there is no alternative.\n\nThe novel also registers the larger historical transformation of rural England: the mechanisation of agriculture, the decline of the peasant class. The threshing machine at Flintcomb-Ash represents the intrusion of industrial capitalism into the organic rural world. Hardy mourns this transformation: the Wessex he depicts is disappearing, and Tess's story is partly an elegy for it."
    }
  ],
  "quotes": [
    {
      "text": "The President of the Immortals had ended his sport with Tess.",
      "sig": "The novel's devastating final line — alluding to Aeschylus. Suggests Tess was a plaything of cosmic indifference. Not a Christian God but an impersonal, amoral force — one of the most despairing closing lines in English fiction."
    },
    {
      "text": "A pure woman faithfully presented.",
      "sig": "Hardy's subtitle — a deliberate challenge to Victorian moral convention. By insisting on Tess's purity despite her rape and its consequences, Hardy directly attacks the sexual double standard that condemns women for what was done to them."
    },
    {
      "text": "I am the same woman, Angel, as I was.",
      "sig": "Tess to Angel after his abandonment. She insists her essential self has not changed — that her identity cannot be reduced to her sexual history. Angel's inability to accept this is the novel's central moral failure."
    }
  ],
  "importantQuestions": [
    "Discuss Tess as a tragic heroine.",
    "How does Hardy present the sexual double standard in Tess of the d'Urbervilles?",
    "Discuss the theme of fate and determinism in the novel.",
    "Analyse the character of Angel Clare — is he a hero or a hypocrite?",
    "How does Hardy use landscape in Tess of the d'Urbervilles?",
    "Write a character sketch of Alec d'Urberville.",
    "What does Hardy mean by calling Tess 'a pure woman'?",
    "Discuss the significance of the novel's ending."
  ],
  "rememberPoints": [
    "Published 1891 — initially rejected by publishers as immoral; serialised in bowdlerised form.",
    "Set in Hardy's fictional Wessex — based on Dorset, England.",
    "Alec d'Urberville is not a genuine d'Urberville — his family bought the ancient name.",
    "Tess's baby Sorrow — she baptises him herself when the vicar refuses; the baby dies in infancy.",
    "The Valley of the Great Dairies (Talbothays) = hope, fertility, brief happiness.",
    "Flintcomb-Ash = suffering, bleakness, mechanical drudgery — mirrors Tess's despair.",
    "Angel confesses his own sexual past — then refuses to forgive Tess for hers: the double standard.",
    "Stonehenge — Tess is captured at dawn on the altar stone. She is a sacrificial victim.",
    "Hardy turned away from novel-writing after the critical attacks on Tess — he wrote only poetry thereafter.",
    "Angel Clare's name is deeply ironic — he is far from angelic in his treatment of Tess."
  ]
});

addText({
  "id": "lake-isle-innisfree",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "The Lake Isle of Innisfree",
  "author": "W.B. Yeats",
  "year": 1890,
  "summary": "'The Lake Isle of Innisfree' (1890) is one of Yeats's earliest and most beloved poems, written while he was living in London and longing for the landscape of rural Sligo he had known as a child. The poem is a lyrical expression of the desire to escape urban life and retreat to a place of natural simplicity and peace.\n\nThe speaker declares he will arise and go to Innisfree — a small island in Lough Gill, County Sligo — and build a small cabin of clay and wattles, grow nine bean-rows, keep a hive for honey bees, and live alone in the bee-loud glade. He imagines the peace he will find there — peace dropping slow from the veils of morning to where the cricket sings. The middle stanzas describe dawn, noon, and evening on the island — glimmer, purple glow, and the sound of lake water lapping with low sounds by the shore.\n\nThe final stanza is the poem's most psychologically significant: even standing on city pavements — presumably in London — the speaker hears the lake water 'in the deep heart's core.' The retreat to Innisfree is revealed to be as much an inner spiritual movement as a physical one. The poem is a meditation on memory, longing, and the relationship between place and the interior life.",
  "themes": [
    {
      "title": "Escape, Longing, and the Pastoral Ideal",
      "detail": "The poem belongs to the pastoral tradition — the idealisation of rural life as a refuge from urban complexity. Yeats wrote it while living in London, and it expresses the exile's longing for a home that is as much imaginative as geographical.\n\nThe vision of Innisfree is deliberately simple and elemental: a small cabin, nine bean-rows, a hive of bees. This simplicity is not poverty but chosen reduction — a stripping away of urban complexity to reach something more essential. The nine bean-rows and the bee-loud glade suggest a life of productive simplicity, of harmony with natural rhythms rather than the mechanical rhythms of the city.\n\nThe poem's most psychologically subtle move is in its final stanza. The speaker is not actually in Innisfree — he is standing on a city pavement. The retreat to Innisfree is not a physical journey but an inner movement, a place in the imagination where the self can always go. Yeats's pastoral is not naive escapism but a meditation on the relationship between place, memory, and the inner life."
    },
    {
      "title": "Nature, Memory, and the Inner Life",
      "detail": "The poem's nature imagery is carefully chosen and sensually precise. The morning mists ('veils of morning'), the evening glow, the midnight glimmer, the cricket's song, the lake water lapping with low sounds — all are specific, sensory details that suggest a landscape intimately known and deeply loved.\n\nThe sounds of the poem are as important as its images. The bee-loud glade, the water lapping, the cricket's song — the poem is full of natural music that contrasts implicitly with the noise and grey of city pavements. When Yeats writes that he hears this water 'in the deep heart's core,' he is suggesting that memory preserves a sensory richness that the present cannot provide.\n\nThis connection between nature, memory, and the inner life is characteristically Yeatsian. Throughout his early poetry, Yeats uses the landscape of Sligo as a kind of spiritual geography — a place where the visible world and the invisible world are in closer contact than they are in cities."
    }
  ],
  "quotes": [
    {
      "text": "I will arise and go now, and go to Innisfree,\nAnd a small cabin build there, of clay and wattles made.",
      "sig": "The poem's famous opening — the act of will ('I will arise and go') suggests a spiritual resolution as much as a physical plan. 'Clay and wattles' is deliberately primitive — a rejection of modern materials for ancient, elemental ones."
    },
    {
      "text": "And I shall have some peace there, for peace comes dropping slow,\nDropping from the veils of the morning to where the cricket sings.",
      "sig": "The poem's central desire — peace — expressed through a beautiful and precise image of morning mist gradually descending. Peace is not sudden but slow, gradual, natural — like dew or mist."
    },
    {
      "text": "I hear it in the deep heart's core.",
      "sig": "The poem's most psychologically significant line — the speaker hears Innisfree not with his physical ears but 'in the deep heart's core.' The retreat to nature is an inner movement, a spiritual geography rather than a physical journey."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Lake Isle of Innisfree'.",
    "Discuss the theme of escape and longing in the poem.",
    "How does Yeats use nature imagery in 'The Lake Isle of Innisfree'?",
    "What is the significance of the final line 'I hear it in the deep heart's core'?",
    "Discuss 'The Lake Isle of Innisfree' as an example of the pastoral tradition."
  ],
  "rememberPoints": [
    "Written 1888, published 1890 in the National Observer.",
    "One of Yeats's earliest major poems — written while living in London, longing for Ireland.",
    "Innisfree is a real island in Lough Gill, County Sligo, Ireland.",
    "Influenced by Henry David Thoreau's Walden (1854) — the idea of retreat to simple nature.",
    "Nine bean-rows and a hive for honey bees — simple, productive, elemental life.",
    "'Bee-loud glade' — one of Yeats's most celebrated sound images.",
    "'Deep heart's core' — the retreat to Innisfree is an inner, spiritual movement.",
    "Three stanzas of four lines each — simple, musical, song-like structure.",
    "Became one of the most recited Irish poems of the 20th century."
  ]
});

addText({
  "id": "easter-1916",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "Easter 1916",
  "author": "W.B. Yeats",
  "year": 1916,
  "summary": "Written between May and September 1916 in the immediate aftermath of the Easter Rising — the Irish republican insurrection against British rule that began on Easter Monday, April 24, 1916. The rising was quickly suppressed; its leaders — including Patrick Pearse, James Connolly, Thomas MacDonagh, and John MacBride — were executed by British firing squads in May 1916. These executions transformed the failed rising into a founding myth of Irish nationalism.\n\nYeats had known some of the rebels personally. The poem opens with him recalling these encounters: ordinary people he had met at the theatre or on the street, people he had sometimes mocked or dismissed. Now these ordinary, often flawed individuals have performed an extraordinary act and been transformed by it: 'All changed, changed utterly: / A terrible beauty is born.' This refrain is repeated at the end of each of the four stanzas.\n\nThe second stanza names specific participants — Constance Markiewicz (a woman who argued fanatically), Thomas MacDonagh (a schoolteacher and minor poet), John MacBride (a vain, drunken soldier and estranged husband of Maud Gonne, the woman Yeats loved), and Patrick Pearse (a sensitive young man).\n\nThe third stanza introduces the poem's central image: the stone in the stream. The stream represents the everyday flow of life, with its variety and change; the stone represents the revolutionary's fixed, single-minded commitment — admirable in its constancy but troubling in its inability to respond to the natural claims of human life.\n\nThe fourth stanza asks whether the deaths were necessary — 'Was it needless death after all?' — without answering definitively. It names the dead and repeats the refrain: 'A terrible beauty is born.'",
  "themes": [
    {
      "title": "Terrible Beauty — Ambivalence About Revolutionary Violence",
      "detail": "The phrase 'a terrible beauty is born' — repeated as a refrain throughout the poem — is one of the most precise and honest expressions of political ambivalence in modern poetry. It captures Yeats's divided response: genuine admiration for the courage and commitment of those who died, combined with genuine uncertainty about whether their sacrifice was wise, necessary, or morally justified.\n\n'Terrible' and 'beauty' are not usually joined — beauty is associated with pleasure and harmony; terror with destruction and fear. To call the beauty 'terrible' is to acknowledge that it has been born out of violence, death, and the destruction of ordinary lives. The beauty Yeats perceives is the beauty of absolute commitment, of self-sacrifice for a cause — but this beauty is inseparable from the terror of the violence that produced it.\n\nYeats's ambivalence is also personal. He had known John MacBride — the estranged husband of Maud Gonne, a man he had despised. Now MacBride has died for Ireland and become a hero. Yeats cannot simply admire this man he disliked; but he cannot dismiss the significance of his death either.\n\nThe refrain 'All changed, changed utterly: / A terrible beauty is born' is also a statement about the nature of historical transformation. The Rising has changed everything — transformed Ireland, transformed public opinion, transformed the political landscape. Whether this transformation was necessary or wise is a question Yeats refuses to answer definitively."
    },
    {
      "title": "The Stone — Revolutionary Commitment and the Cost of Single-Mindedness",
      "detail": "The third stanza of 'Easter 1916' introduces one of Yeats's most powerful and sustained images: the stone in the stream. The stream represents the everyday flow of life — its variety, its change, its flux. The stone represents the revolutionary's absolute commitment to a single cause — fixed, unchanging, unmoved by the stream around it.\n\n'Hearts with one purpose alone / Through summer and winter seem / Enchanted to a stone / To trouble the living stream.' The enchantment is both the power of the revolutionary commitment and its danger. A heart 'enchanted to a stone' is no longer responsive to the ordinary claims of human life — to the horse that splashes in the stream, the hen to her chicks, the hare running to her cover, the moorhen diving. These images of natural animal life — spontaneous, unthinking, joyful — suggest what is lost when the heart becomes stone-like in its single-minded commitment.\n\nYeats is not simply condemning the rebels for their single-mindedness. He understands and in some ways admires the absolute commitment that leads a person to sacrifice their life for a cause. But he is also asking whether this cost is too high, whether the revolution consumes the humanity of the revolutionaries themselves."
    }
  ],
  "quotes": [
    {
      "text": "All changed, changed utterly:\nA terrible beauty is born.",
      "sig": "The poem's central refrain — one of the most famous phrases in modern Irish poetry. Captures Yeats's ambivalence: the Rising has transformed everything, but the transformation is both beautiful (the courage of the rebels) and terrible (the violence, the deaths, the irreversibility of the change)."
    },
    {
      "text": "Hearts with one purpose alone\nThrough summer and winter seem\nEnchanted to a stone\nTo trouble the living stream.",
      "sig": "The poem's most extended metaphor — revolutionary single-mindedness as a stone in a living stream. Captures both the admirable constancy of the rebels' commitment and the troubling cost of such single-mindedness: the loss of responsiveness to ordinary human life."
    },
    {
      "text": "Was it needless death after all?\nFor England may keep faith\nFor all that is done and said.",
      "sig": "Yeats's most direct expression of uncertainty — he does not know whether the Rising was necessary or whether England would have granted independence without it. This refusal to answer his own question is characteristic of the poem's political honesty."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Easter 1916'.",
    "Discuss Yeats's ambivalence toward the Easter Rising in the poem.",
    "What does the phrase 'a terrible beauty is born' mean? Discuss its significance.",
    "Analyse the image of the stone in the stream in the poem's third stanza.",
    "How does Yeats use personal recollection in 'Easter 1916'?"
  ],
  "rememberPoints": [
    "Written May-September 1916, published 1921 in Michael Robartes and the Dancer.",
    "Written in response to the Easter Rising of April 24, 1916, and the subsequent executions of its leaders.",
    "The rebels named include Thomas MacDonagh, John MacBride, Constance Markiewicz, and Patrick Pearse.",
    "John MacBride was the estranged husband of Maud Gonne — Yeats's unrequited love.",
    "The refrain 'A terrible beauty is born' captures Yeats's ambivalence: admiration and doubt.",
    "The stone-in-stream metaphor: revolutionary commitment as both admirable constancy and dangerous rigidity.",
    "Four stanzas of sixteen lines each — longer and more meditative than most Yeats lyrics.",
    "Yeats chose not to publish the poem immediately — it circulated in limited edition until 1921.",
    "The Easter Rising failed militarily but became the foundational myth of Irish independence."
  ]
});

addText({
  "id": "sailing-to-byzantium",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "Sailing to Byzantium",
  "author": "W.B. Yeats",
  "year": 1927,
  "summary": "'Sailing to Byzantium' was first published in 1927 in Yeats's collection The Tower, written when he was in his early sixties and deeply preoccupied with questions of ageing, art, and the relationship between the physical and the spiritual. It is one of his most celebrated and most complex poems.\n\nThe poem opens by declaring that Ireland ('that country') is no place for old men. The natural world is full of young animal life — 'Those dying generations' of birds, fish, and young lovers at their song. An old man is merely a 'tattered coat upon a stick,' a scarecrow, unless his soul can sing and study the monuments of its own magnificence.\n\nIn the second stanza, the speaker calls on the 'sages standing in God's holy fire' — the golden mosaics of Byzantium — to come down and teach his soul to sing. He wants to be taken out of the natural cycle, to be consumed by the fire of the spirit.\n\nIn the third stanza, the speaker declares that once he is 'out of nature' — once he has died or been transformed — he will never again take a natural bodily form.\n\nIn the fourth and final stanza, he imagines the form he would choose: a golden bird, set upon a golden bough, singing to the lords and ladies of Byzantium of 'what is past, or passing, or to come.' The golden bird is an artefact — made, not born — and it sings of time rather than being subject to it. This is the ideal form for the artist's soul: immortal, beautiful, perfectly made, and endlessly singing.",
  "themes": [
    {
      "title": "Ageing, Art, and the Escape from Nature",
      "detail": "'Sailing to Byzantium' is fundamentally a poem about the dilemma of the ageing artist. Yeats wrote it in his early sixties, acutely conscious of physical decline and deeply uncertain about the value and permanence of art in the face of biological mortality.\n\nThe natural world depicted in the poem's first stanza is vivid and beautiful but also mortal — the salmon falls, the mackerel-crowded seas, the young in one another's arms, the birds at their songs, are all part of 'dying generations.' An old man who is still part of this world but can no longer fully participate in its sensual vitality is merely 'a tattered coat upon a stick' — a scarecrow, a husk, something from which the living energy has departed.\n\nThe alternative Yeats proposes is art — specifically the kind of immortal, spiritual art that Byzantium represents. The golden mosaics of Byzantine churches were not representations of the natural world but of the eternal — stylised, hieratic, permanent. They did not decay or change. The golden bird that the speaker imagines becoming at the poem's end is similarly immortal: made, not born; gold, not flesh; singing of time but not subject to it.\n\nThe poem's argument is that the ageing artist must choose between two modes of being — the natural and the artistic — and that this choice requires a kind of death: the death of the natural self and the rebirth of the artistic self."
    },
    {
      "title": "Byzantium as Symbol",
      "detail": "Byzantium — the ancient city that is now Istanbul — was, for Yeats, a symbol of a particular kind of civilisation: one in which art, religion, and the state were perfectly unified, in which the artist was not a separate individual but a craftsman serving a collective spiritual vision.\n\nThe golden mosaics of Byzantine churches — the images of saints and holy men — were, for Yeats, a form of art that had transcended the natural world. They were not realistic representations of human bodies but spiritual abstractions — stylised, golden, fixed. They did not decay. They were already what the poem's speaker wants to become: immortal artefacts that sing of eternity.\n\nThe poem's Byzantium is not the historical city but a symbolic space — the imagination's ideal of a culture in which art and spirituality are perfectly unified. When the speaker says he wants to 'sail to Byzantium,' he is not describing a literal journey but a spiritual journey toward this ideal.\n\nThe golden bird set upon a golden bough, singing to the lords and ladies of Byzantium, is the poem's central symbol of this ideal. The bird is made of gold — it is an artefact, a work of art — but it sings. It is not alive in the biological sense but alive in the artistic sense. It sings of 'what is past, or passing, or to come' — it encompasses all time without being subject to time."
    }
  ],
  "quotes": [
    {
      "text": "That is no country for old men. The young\nIn one another's arms, birds in the trees,\n— Those dying generations — at their song.",
      "sig": "The poem's famous opening — immediately establishes the conflict between natural vitality (the young, the birds) and age (old men who have no place in this world). 'Dying generations' is the key phrase: the natural world is full of beauty but also full of death."
    },
    {
      "text": "An aged man is but a paltry thing,\nA tattered coat upon a stick, unless\nSoul clap its hands and sing.",
      "sig": "The poem's central statement of the problem of ageing — the body is merely a 'tattered coat upon a stick' (a scarecrow) without the soul's vitality. The soul must 'clap its hands and sing' — must find its own mode of life independent of the body."
    },
    {
      "text": "Once out of nature I shall never take\nMy bodily form from any natural thing,\nBut such a form as Grecian goldsmiths make.",
      "sig": "The speaker's declaration of what he will become once he has left the natural world — not a reincarnated human or animal but an immortal golden artefact."
    },
    {
      "text": "... set upon a golden bough to sing\nTo lords and ladies of Byzantium\nOf what is past, or passing, or to come.",
      "sig": "The poem's final image — the golden bird singing of all time to the inhabitants of Byzantium. The bird is outside of time (golden, immortal, made) but sings about time. This is the ideal form of the artist's soul."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Sailing to Byzantium'.",
    "Discuss the theme of art versus nature in 'Sailing to Byzantium'.",
    "What does Byzantium symbolise in the poem?",
    "Discuss the significance of the golden bird in the poem's final stanza.",
    "How does Yeats present the dilemma of ageing in 'Sailing to Byzantium'?",
    "Compare 'Sailing to Byzantium' with 'The Second Coming' as expressions of Yeats's mature vision."
  ],
  "rememberPoints": [
    "Written 1926, published 1927 in The Tower — Yeats's collection from his sixties.",
    "Yeats was deeply interested in Byzantine art, particularly the mosaics at Ravenna.",
    "The poem draws on Yeats's theory of gyres and his ideas about the eternal vs. the temporal.",
    "The golden bird is based partly on medieval descriptions of artificial birds in Byzantine palaces.",
    "'That is no country for old men' — misquoted as the title of Cormac McCarthy's novel (2005).",
    "Four stanzas of eight lines each (ottava rima) — a stately, formal structure appropriate to its subject.",
    "A companion piece to 'Byzantium' (1930), which revisits similar themes.",
    "The sages in God's holy fire refer to the golden mosaic figures in Byzantine church art.",
    "'Monuments of its own magnificence' — the soul must study and celebrate its own artistic achievements."
  ]
});

addText({
  "id": "poem-in-october",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "Poem in October",
  "author": "Dylan Thomas",
  "year": 1944,
  "summary": "'Poem in October' was written by Dylan Thomas in 1944, on the occasion of his thirtieth birthday (October 27). It was first published in Poetry magazine in 1945 and collected in Deaths and Entrances (1946). The poem is a lyrical meditation on memory, childhood, and the relationship between the human imagination and the natural world.\n\nThe poem opens with Thomas waking before dawn on his birthday and setting out to walk to the shore of the town of Laugharne in South Wales, where he lived. He walks through the town and up to the hill above it, entering a kind of visionary state in which the present landscape becomes transparent and he sees through it to the landscape of his childhood — the same hills and fields as he remembered them from his boyhood in Swansea.\n\nThe poem moves between the actual October morning and the imagined summer of his childhood, between the present and the past. The central experience is the recovery of a summer vision within the October landscape — Thomas sees, in the misty October morning, the 'legends of the green chapels,' the visionary summer of his childhood faith and imagination.\n\nThe poem is written in ten stanzas of nine lines each, with a complex but remarkably consistent syllabic pattern. Each stanza begins with a one-syllable line and builds through longer lines to a complex rhyme scheme. This formal precision gives the poem its musical quality — it is one of Thomas's most song-like poems, moving with the rhythm of a man walking and remembering.\n\nAt the poem's end, Thomas looks forward: he prays that his heart will never grow old, that he will always be able to recover this visionary capacity — this ability to see through the October of age to the summer of childhood imagination.",
  "themes": [
    {
      "title": "Memory, Childhood, and the Visionary Imagination",
      "detail": "The central experience of 'Poem in October' is the sudden recovery of childhood memory within an adult present — what Wordsworth called 'spots of time.' As Thomas walks through the October landscape of Laugharne, the adult present becomes transparent and the summer of his childhood in Swansea becomes visible within it.\n\nThomas's childhood memories are not specific events but atmospheric — the long summers, the winged trees, the holy streams, the legends of the green chapels. These are the memories of a child's imaginative world, in which the landscape was alive with spiritual significance. This is the world Thomas is trying to recover in the poem — not the biographical facts of his childhood but its visionary quality.\n\nThe poem's argument is that the mature imagination, at its best, can recover this childhood vision — can see through the October landscape of adulthood to the summer world of childhood imagination. This is not nostalgia (a sentimental yearning for what is lost) but vision (the actual recovery, in the present moment, of the childhood capacity to see the world as enchanted).\n\nThe poem ends with a prayer: 'O may my heart's truth / Still be sung / On this high hill in a year's turning.' Thomas prays that his heart's truth (his visionary capacity, his ability to recover childhood's joy) will still be available to him in a year's time."
    },
    {
      "title": "Nature, Place, and the Celebration of Wales",
      "detail": "'Poem in October' is also a poem of place — specifically of Laugharne in South Wales and of the Welsh landscape more generally. Thomas is deeply rooted in a particular physical and cultural landscape, and his poetry draws its imagery and its rhythms from that landscape: the heron, the larks, the October blood of the autumn leaves, the sea, the shore, the hills above the town.\n\nThe poem's opening is vivid and precise: the heron priested shore (the heron standing like a priest at the water's edge), the water praying, the sea. These are not generic landscape details but the specific topography of Laugharne, a small town in Carmarthenshire where Thomas lived with his family.\n\nThe October landscape of the poem is not simply a backdrop for Thomas's meditation but an active participant in it. The rain, the mist, the leaves, the heron — all contribute to the poem's atmosphere and help trigger the visionary experience. The misty October morning, in which visibility is reduced and boundaries between near and far, present and past, become indistinct, is the perfect setting for the kind of visionary experience Thomas describes."
    }
  ],
  "quotes": [
    {
      "text": "It was my thirtieth year to heaven\nWoke to my hearing from harbour and neighbour wood\nAnd the mussel pooled and the heron\nPriested shore.",
      "sig": "The poem's beautiful opening — the birthday ('thirtieth year to heaven') sets a celebratory but also elegiac tone. 'Priested shore' is a characteristic Thomas compound — the heron stands like a priest at the water's edge, giving the natural scene a quasi-religious dignity."
    },
    {
      "text": "And there could I marvel\nMy birthday\nAway but the weather turned around. And the true\nJoy of the long dead child sang burning\nIn the sun.",
      "sig": "The poem's central visionary moment — the childhood self ('the long dead child') suddenly comes alive within the adult's present, singing with a joy that burns like sunlight. The past and present are briefly unified in this moment of vision."
    },
    {
      "text": "O may my heart's truth\nStill be sung\nOn this high hill in a year's turning.",
      "sig": "The poem's prayer-like conclusion — Thomas prays that his heart's truth (his visionary capacity, his ability to recover childhood's joy) will still be available to him in a year's time, on his next birthday."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Poem in October'.",
    "Discuss the theme of memory and childhood in the poem.",
    "How does Dylan Thomas use nature imagery in 'Poem in October'?",
    "Discuss the poem's formal structure and its relationship to its themes.",
    "Compare 'Poem in October' with a poem by Yeats or Plath on the syllabus."
  ],
  "rememberPoints": [
    "Written 1944, published 1945 in Poetry magazine; collected in Deaths and Entrances (1946).",
    "Written on Thomas's 30th birthday — October 27, 1944.",
    "Set in Laugharne, South Wales — where Thomas lived with his family.",
    "Ten stanzas of nine lines each — complex syllabic pattern, precise and musical.",
    "The heron, the larks, the October leaves — specific Welsh landscape details.",
    "The poem recovers the 'summer' of childhood vision within the 'October' of adulthood.",
    "Connects to the Romantic tradition of Wordsworth and Blake — the child's visionary perception.",
    "Thomas died in 1953, aged 39, in New York City — partly from alcohol-related illness.",
    "'Priested shore' — characteristic Thomas compound adjective, giving nature quasi-religious dignity."
  ]
});

addText({
  "id": "words-plath",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "Words",
  "author": "Sylvia Plath",
  "year": 1963,
  "summary": "'Words' was written by Sylvia Plath on 1 February 1963, just ten days before her suicide on 11 February 1963. It is one of the last poems she wrote and one of the most haunting — a meditation on the relationship between the poet and her words. It was posthumously collected in Ariel (1965).\n\nThe poem uses the central image of an axe striking a tree: the blow produces echoes that ring and ring ('Axes / After whose stroke the wood rings') and sap that wells up like tears or blood. The wood itself becomes a mirror, reflecting the sky.\n\nThe poem's second movement introduces a second image: a pool in the woods into which a rock has been dropped. The rock sinks but continues to disturb the pool long after the initial splash. Then: 'Years later I / Encounter them on the road — / Words dry and riderless, / The indefatigable hoof-taps.' The words the poet has made are still moving through the world, still active — but they have become independent of their maker. They are 'dry and riderless': they have lost their rider (the poet who created them) and continue without her.\n\nThe poem's final image is deeply pessimistic: the fixed stars govern the journey of the words, and the poet herself is governed by the stars — by fate, by forces beyond her control. The poem suggests that the words the poet makes take on a life of their own that eventually surpasses or outlives their creator. But there is also a sense that this independence is isolating: the words no longer need the poet.",
  "themes": [
    {
      "title": "The Life and Independence of Words",
      "detail": "'Words' is one of Plath's most profound meditations on the creative act and its consequences. The central insight is that words, once created, take on a life of their own that is independent of and may outlast their creator. This is both a triumph (the poem will survive the poet) and a loss (the poem no longer needs the poet).\n\nThe opening image of the axe striking the tree is a powerful metaphor for the creative act — the stroke of creation that produces resonance, that draws life (sap, tears) out of dead material (wood). The word 'axes' in the poem's first word is a characteristic Plath pun: axes as tools of creation but also as the plural of 'axis,' the fixed point around which things rotate.\n\nThe image of the words as 'dry and riderless' horses is the poem's most haunting. These are not words that have been forgotten — they are still moving, still active, still 'hoofing' through the world. But they have lost their rider — the poet who gave them direction and life. They continue without her, moving through time on their own momentum.\n\nGiven that Plath wrote this poem ten days before her suicide, the image of words as riderless horses takes on a painfully prophetic quality. The poem seems to anticipate the poet's death — to imagine what her words will do after she is gone."
    }
  ],
  "quotes": [
    {
      "text": "Words dry and riderless,\nThe indefatigable hoof-taps.",
      "sig": "The poem's most haunting image — words as horses that have lost their rider (the poet who created them), still moving through time on their own momentum. The adjective 'indefatigable' (tireless, unstoppable) gives the words a terrifying independence from their maker."
    },
    {
      "text": "From the bottom of the pool, fixed stars\nGovern a life.",
      "sig": "The poem's final, pessimistic image — the fixed stars (fate, forces beyond control) govern the poet's life. The stars are reflected in the pool at the poem's centre, suggesting that the poet's life and her words are both governed by forces she cannot control."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Words' by Sylvia Plath.",
    "Discuss the relationship between the poet and her words in the poem.",
    "How does Plath use imagery in 'Words'?",
    "Discuss 'Words' as an example of confessional poetry.",
    "What does the poem suggest about the nature of artistic creation?"
  ],
  "rememberPoints": [
    "Written 1 February 1963 — ten days before Plath's suicide on 11 February 1963.",
    "One of Plath's last poems — posthumously collected in Ariel (1965).",
    "Central metaphor: axe striking a tree — the creative act drawing resonance and life from dead material.",
    "Words as 'dry and riderless' horses — still moving through time after the poet's death.",
    "'Indefatigable hoof-taps' — the tireless, unstoppable movement of words through time.",
    "The fixed stars governing a life — fate, forces beyond the poet's control.",
    "Confessional poetry — deeply personal, autobiographical, emotionally raw.",
    "The poem seems to anticipate the poet's death — one of its most disturbing qualities.",
    "Plath died by suicide at age 30; Ariel was published two years later."
  ]
});

addText({
  "id": "the-rival",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "The Rival",
  "author": "Sylvia Plath",
  "year": 1961,
  "summary": "'The Rival' was written by Sylvia Plath in July 1961, during the period of her marriage to Ted Hughes. It was posthumously collected in Ariel (1965). The poem is addressed to an unnamed rival — a woman whom Plath sees as competing with her for emotional and creative dominance.\n\nThe poem opens by comparing the rival to the moon: 'If the moon smiled, she would resemble you.' The moon, in Plath's poetry, is frequently associated with coldness, brightness, and a kind of inhuman perfection that is also sterility. The rival shares the moon's qualities: she is brilliant, she is cold, she moves through other people's lives leaving only 'a trail of small gleams' — beautiful but insubstantial, like moonlight.\n\nThe poem accuses the rival of lacking genuine emotion and genuine darkness. She writes letters full of what Plath calls a 'heartlessness' — the letters are brilliant and polished but reveal no real feeling, no genuine vulnerability. The rival is compared to the moon again: 'you are always there, / Circling with your black outline.' The rival's presence is constant, cold, and relentless.\n\nThe poem ends with one of Plath's most memorable images: 'And your first gift is making stone out of everything you touch.' The rival's touch petrifies — turns everything she encounters to cold, lifeless stone. This is the Medusa myth reversed: where Medusa's gaze turned people to stone, the rival's touch does the same.",
  "themes": [
    {
      "title": "Competition, Jealousy, and the Moon as Symbol",
      "detail": "'The Rival' is one of Plath's most psychologically precise poems — an expression of jealousy and competitive feeling that manages to be both deeply personal and carefully controlled. The poem's emotional intensity is conveyed not through direct statement but through the sustained comparison with the moon.\n\nThe moon in Plath's poetry is a complex symbol. It is associated with feminine beauty and power, but also with coldness, sterility, and a kind of inhuman perfection. The moon illuminates but does not warm; it is brilliant but its light is borrowed. When Plath compares the rival to the moon, she is saying: the rival is brilliant, beautiful, and influential — but her brilliance is cold, her beauty is sterile, and her influence is ultimately destructive.\n\nThe poem's accusation against the rival — that she lacks genuine darkness, that her letters reveal a 'heartlessness' — is also an accusation about authenticity. For Plath, genuine feeling requires a willingness to go into darkness, to acknowledge pain and vulnerability. The rival, in Plath's presentation, is too polished, too coldly perfect, to do this. She stays on the surface, reflecting light without generating heat.\n\nThe biographical context of the poem — written during the period of Plath's marriage breakdown, possibly addressed to another woman in Ted Hughes's life — adds a layer of personal intensity. But the poem transcends its biographical occasion to become a meditation on a certain kind of brilliant, cold personality."
    }
  ],
  "quotes": [
    {
      "text": "If the moon smiled, she would resemble you.\nYou leave the same impression\nOf something beautiful, but annihilating.",
      "sig": "The poem's opening comparison — the rival is like the moon: beautiful but cold, brilliant but sterile, impressive but ultimately 'annihilating.' The word 'annihilating' is key: the rival's beauty destroys rather than nourishes."
    },
    {
      "text": "And your first gift is making stone out of everything you touch.",
      "sig": "The poem's devastating final line — the rival's gift is petrification, the turning of everything she touches to cold stone. An allusion to the Medusa myth, and a precise characterisation of a certain kind of brilliant, cold personality."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Rival'.",
    "How does Plath use the moon as a symbol in 'The Rival'?",
    "Discuss the themes of jealousy and competition in 'The Rival'.",
    "Discuss 'The Rival' as an example of confessional poetry.",
    "Compare 'The Rival' with 'Morning Song' as expressions of different aspects of Plath's emotional world."
  ],
  "rememberPoints": [
    "Written July 1961 — during the period of Plath's marriage to Ted Hughes.",
    "Posthumously collected in Ariel (1965).",
    "The moon as symbol — cold, brilliant, beautiful but sterile and borrowed.",
    "The rival's 'heartlessness' — brilliant surface without genuine emotional depth.",
    "'Making stone out of everything you touch' — the Medusa myth; petrification as destructive brilliance.",
    "'Something beautiful, but annihilating' — the poem's central paradox.",
    "Confessional poetry — deeply personal, possibly addressing a specific rival in Plath's life.",
    "Three stanzas of four lines each — controlled, precise formal structure."
  ]
});

addText({
  "id": "crossing-the-water",
  "paper": "241103",
  "paperTitle": "Twentieth Century Poetry",
  "type": "Poem",
  "title": "Crossing the Water",
  "author": "Sylvia Plath",
  "year": 1962,
  "summary": "'Crossing the Water' was written by Sylvia Plath in 1962 and posthumously published in the collection of the same name in 1971, which gathered poems written between 1960 and 1963 not included in Ariel. The poem is a short, precise lyric meditating on an experience of being in a boat at night — crossing dark water.\n\nThe poem opens with an image of two black cut-paper people in a boat, crossing a black lake. Everything in the poem is dark: the lake is black, the flowers beside it are black, the tree trunks are black, the poppies are black. This is not the natural colours of a night scene but a deliberate monochrome — the colour of death, of depression, of a world from which colour has been drained.\n\nThe poem moves from the literal boat crossing to a meditation on silence and darkness. The stars are 'far too far' — not a source of comfort or orientation but of distance and cold. The darkness and the coldness become emblems of an interior state — the poem is as much about an emotional or psychological crossing as about a physical one.\n\n'Crossing the Water' is characteristic of Plath's 1962 poetry in its compression, its precise imagery, and its use of black-and-white contrast to suggest psychological states.",
  "themes": [
    {
      "title": "Darkness, Silence, and the Interior Journey",
      "detail": "'Crossing the Water' transforms a simple physical experience — crossing a lake in a boat at night — into an exploration of psychological and emotional darkness. The poem's pervasive blackness is not realism but expressionism: the external world is made to reflect an interior state of depression, isolation, and anxiety.\n\nThe two figures in the boat are described as 'black cut-paper people' — flat, artificial, lacking in interiority. This is characteristic of Plath's technique of self-objectification: she distances herself from her own emotional experience by presenting herself and another person as flat, two-dimensional figures, drained of colour and complexity.\n\nThe silence and the coldness of the poem — 'Cold worlds shake from the oar' — suggest a world from which warmth and meaning have been withdrawn. The stars are 'far too far' — not consoling but remote, indifferent. This is the universe of Plath's darker poetry: cold, indifferent, beautiful in its precision but offering no comfort.\n\nThe water crossing is also a metaphor — in many traditions, crossing water represents a journey between states of being, between life and death, between the present and the past or future. Plath does not make this metaphorical dimension explicit, but it is available to the reader."
    }
  ],
  "quotes": [
    {
      "text": "Black lake, black boat, two black, cut-paper people.",
      "sig": "The poem's opening line — everything is black, everything is flat and two-dimensional. The 'cut-paper people' are like silhouettes, drained of colour and interiority. The line establishes the poem's dominant mode: expressionist blackness reflecting psychological darkness."
    },
    {
      "text": "Stars open among the lilies.\nAre you not blinded by such expressionless sirens?",
      "sig": "A moment of cold beauty — the stars reflected among the water lilies. The 'expressionless sirens' are the stars themselves: beautiful but dangerous, attracting but offering nothing. The word 'expressionless' connects to the poem's theme of a world from which meaning has been withdrawn."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Crossing the Water'.",
    "How does Plath use colour and imagery in 'Crossing the Water'?",
    "Discuss the poem as an expression of psychological darkness.",
    "Compare 'Crossing the Water' with 'Morning Song' — discuss the range of Plath's emotional world."
  ],
  "rememberPoints": [
    "Written 1962; published posthumously in the collection Crossing the Water (1971).",
    "One of the 'interim' poems — written between The Colossus (1960) and Ariel (1965).",
    "Everything in the poem is black — expressionist use of monochrome to suggest psychological darkness.",
    "'Cut-paper people' — flat, two-dimensional self-objectification characteristic of Plath's technique.",
    "The water crossing as metaphor — transition between states, between life and death.",
    "Stars as 'expressionless sirens' — beautiful but cold and dangerous, offering no comfort.",
    "One of Plath's less celebrated but characteristic poems of compression and psychological precision."
  ]
});

addText({
  "id": "importance-of-being-earnest",
  "paper": "241105",
  "paperTitle": "Modern Drama",
  "type": "Play",
  "title": "The Importance of Being Earnest",
  "author": "Oscar Wilde",
  "year": 1895,
  "summary": "The Importance of Being Earnest, first performed in London on 14 February 1895, is Oscar Wilde's most celebrated play and one of the greatest comedies in the English language. Subtitled 'A Trivial Comedy for Serious People,' it is a masterpiece of wit, wordplay, and social satire, skewering Victorian upper-class society through a brilliantly constructed plot of double identity.\n\nAlgernon Moncrieff maintains a fictional invalid friend called Bunbury as a pretext for escaping social obligations. His friend Jack Worthing — who goes by the name 'Ernest' in London — maintains a fictional brother called Ernest as a similar escape from his country estate. Jack is in love with Gwendolen Fairfax, Algernon's cousin, who is in love with Jack partly because she finds the name 'Ernest' irresistibly attractive.\n\nWhen Algernon discovers Jack's secret, he impersonates the fictional brother Ernest at Jack's country estate, where he falls in love with Cecily Cardew, Jack's ward — who has also been conducting a fantasy correspondence with the fictional Ernest. Both women believe they are in love with someone named Ernest.\n\nWhen both Gwendolen and Cecily discover that neither of their lovers is actually named Ernest, both men rush off to be christened with the name Ernest. The resolution comes with the discovery that Jack is actually the long-lost son of Lady Bracknell's deceased sister — and that his real name is, in fact, Ernest. Both couples are united; and Jack has now learnt 'the vital Importance of Being Earnest.'\n\nLady Bracknell is one of the great comic characters in English drama — a formidable aristocratic monster who reduces human beings to their social qualifications. Her famous interrogation of Jack and her horror at discovering he was found in a handbag at Victoria Station are among the most celebrated comic scenes in English theatre.",
  "themes": [
    {
      "title": "Wit, Wordplay, and the Comedy of Manners",
      "detail": "The Importance of Being Earnest is the supreme example of the comedy of manners in English literature — a form of comedy that takes its humour from the contrast between the manners and pretensions of polite society and the reality beneath them. Wilde's wit operates primarily through language: through epigrams, paradoxes, reversals, and wordplay.\n\nThe play's central pun — on 'Ernest' (the name) and 'earnest' (meaning sincere, serious) — is its master trope. The characters repeatedly discuss the importance of being 'Ernest' (a man named Ernest), which becomes a vehicle for satirising the importance that Victorian society placed on appearances, on name and reputation, rather than on genuine moral character.\n\nWilde's epigrams are among the most celebrated in English literature. 'I can resist everything except temptation.' 'The truth is rarely pure and never simple.' 'In matters of grave importance, style, not sincerity, is the vital thing.' 'To lose one parent may be regarded as a misfortune; to lose both looks like carelessness.' These are not merely clever sayings — they are satirical inversions of conventional wisdom.\n\nThe play's comedy of manners targets several Victorian pieties: the sanctity of the family, the importance of social propriety, the value of earnestness and sincerity, and the reverence for wealth and social position. Lady Bracknell embodies all of these in their most absurd form — her concern for social propriety is so extreme it becomes its own form of immorality."
    },
    {
      "title": "Identity, Deception, and the Performance of Self",
      "detail": "The Importance of Being Earnest is built on a structure of double identity and systematic deception — Jack is Ernest in London and Jack in the country; Algernon invents Bunbury; both men decide to be christened Ernest. This structure of deception is not simply a plot device but a meditation on the relationship between identity and performance in social life.\n\nWilde's insight is that social identity is always a performance. 'Ernest' in London is not a different person from 'Jack' in the country; he is the same person performing a different role. The name 'Ernest' is a costume, a mask, a performance of a certain kind of desirable identity. When both Gwendolen and Cecily insist that they could only love someone named Ernest, they are insisting on the importance of the mask over the face — of the social performance over the actual person.\n\nThe play's happy ending — in which Jack discovers that his real name actually is Ernest — is both a resolution and a deepening of the joke. The mask turns out to be the face; the performance turns out to be the reality. In Wilde's world, there is no face behind the mask, no essential self beneath the social performance.\n\nWilde's own life — his homosexuality, his need to perform a respectable social identity while living a secret life — gives this theme a personal dimension. The play was written three months before Wilde's arrest and imprisonment for 'gross indecency,' and its theme of double life can be read as a coded expression of Wilde's own situation."
    }
  ],
  "quotes": [
    {
      "text": "To lose one parent, Mr Worthing, may be regarded as a misfortune; to lose both looks like carelessness.",
      "sig": "Lady Bracknell's most celebrated epigram — delivered when she discovers that Jack was found as a baby in a handbag at Victoria Station. The joke inverts moral logic: losing parents is treated as a social faux pas rather than a tragedy."
    },
    {
      "text": "The truth is rarely pure and never simple. Modern life would be very tedious if it were either, and modern literature a complete impossibility.",
      "sig": "Algernon's paradoxical observation — typical of Wilde's method of inverting Victorian pieties. The 'truth' that is 'pure and simple' is a Victorian ideal; Algernon dismisses it with characteristic elegance."
    },
    {
      "text": "In matters of grave importance, style, not sincerity, is the vital thing.",
      "sig": "Gwendolen's statement encapsulates the play's satirical argument: in Victorian society, style (appearance, manner, name) matters more than sincerity (genuine feeling, moral character)."
    }
  ],
  "importantQuestions": [
    "Discuss The Importance of Being Earnest as a comedy of manners.",
    "Analyse the use of wit and epigram in the play.",
    "Discuss the theme of identity and deception in the play.",
    "Write a character sketch of Lady Bracknell.",
    "How does Wilde satirise Victorian society?",
    "Discuss the significance of the name 'Ernest' in the play."
  ],
  "rememberPoints": [
    "First performed 14 February 1895, St James's Theatre, London.",
    "Subtitled 'A Trivial Comedy for Serious People.'",
    "The central pun: 'Ernest' (a name) vs. 'earnest' (sincere) — appearances over genuine character.",
    "Lady Bracknell is one of the great comic characters in English drama.",
    "The handbag at Victoria Station — one of the most celebrated comic revelations in English theatre.",
    "'Bunburying' — the practice of inventing fictitious excuses to escape social obligations.",
    "Wilde was arrested three months after the play's premiere — the play's themes of double identity took on tragic resonance.",
    "Gwendolen and Cecily both insist they could only love someone named Ernest — style over substance."
  ]
});

addText({
  "id": "the-caretaker",
  "paper": "241105",
  "paperTitle": "Modern Drama",
  "type": "Play",
  "title": "The Caretaker",
  "author": "Harold Pinter",
  "year": 1960,
  "summary": "The Caretaker was first performed in London in 1960 and is Harold Pinter's most celebrated play. It established 'Pinteresque' as a term describing a distinctive dramatic style characterised by menace beneath ordinary conversation, power struggles disguised as small talk, and inexplicable threat lurking behind domestic surfaces.\n\nThe play has three characters and a single setting: a cluttered, dilapidated room in West London. Aston is a quiet, gentle man who lives in the room; he brings home Davies, an elderly tramp he has found being attacked in a cafe. Mick is Aston's younger brother, who owns the building but visits irregularly.\n\nThe play revolves around Davies's attempt to secure his position in the room — to become its caretaker. Davies is manipulative, racist, aggressive, and self-pitying by turns. He attempts to play Aston and Mick against each other, siding with whichever brother seems more powerful at any given moment. He accepts Aston's offer of caretaker employment, then rejects it when he thinks Mick will offer him a better deal, then tries to reverse his rejection when Mick turns cold.\n\nAston's long monologue in Act II is the play's most remarkable passage. He describes how, years ago, he was subjected to electroconvulsive therapy (ECT) in a mental hospital — committed by his family and left mentally damaged, unable to think clearly or realise his plans. This revelation transforms the play: what seemed a simple domestic drama becomes a meditation on damage, kindness, and the impossibility of genuine connection.\n\nThe play ends with Davies's expulsion — Mick withdraws his offer and Aston finally tells Davies to leave. Davies pleads desperately. Aston is unmoved. The play ends with Davies's pleas dying away.",
  "themes": [
    {
      "title": "Power, Menace, and Pinteresque Language",
      "detail": "Harold Pinter's dramatic style is defined by the gap between what characters say and what they mean, by the use of silence and pause as dramatic elements, and by the sense that ordinary conversation conceals powerful currents of threat, desire, and manipulation.\n\nIn The Caretaker, language is consistently used as a weapon and a defence. Davies's speeches are full of complaint, self-justification, and manipulation — he constantly refers to 'going to Sidcup' (to retrieve his papers) as a reason for not working, but Sidcup is a perpetual deferral, never actually visited.\n\nMick's language is different but equally menacing. He delivers long, rapid speeches full of apparent friendliness and sudden aggression, shifting without warning between warmth and threat. His famous speech describing the renovations he plans for the building, ending with an abrupt dismissal of Davies, is characteristic of Pinteresque menace: ordinary conversation as a vehicle for power.\n\nPinter uses silence and pause as dramatically significant elements. The stage directions call for numerous pauses and silences — these are not empty moments but charged ones. Language, in Pinter's drama, is what prevents communication rather than enabling it."
    },
    {
      "title": "Isolation, Damage, and the Impossibility of Connection",
      "detail": "The Caretaker is ultimately a play about isolation and the impossibility of genuine human connection. Each of the three characters is profoundly isolated — not accidentally but structurally, because of who they are and what has happened to them.\n\nAston's isolation is the most poignant. His long monologue in Act II reveals that he was subjected to electroconvulsive therapy in a mental hospital — committed by his family and damaged by the treatment. The ECT has left him unable to think clearly, unable to complete projects (the room is full of unfinished work), unable to connect with others in any sustained way. His kindness to Davies is genuine but also futile.\n\nDavies's isolation is self-created. His racism, his manipulation, his inability to trust or commit — all ensure that he can never achieve the stability he claims to want. He drives away the only person who offered him genuine kindness (Aston) by attempting to betray him.\n\nThe play's ending — Davies's expulsion, his desperate pleas, Aston's silence — is deeply bleak. The one genuine human connection in the play (Aston's offering of shelter) has been destroyed by Davies's manipulation. All three characters are left in their respective isolations."
    }
  ],
  "quotes": [
    {
      "text": "I could be the caretaker here, you know... I'll look after things for you.",
      "sig": "Davies's attempt to secure his position — the word 'caretaker' is the play's central irony, since Davies is incapable of caring for anything or anyone. His offer is simultaneously an expression of genuine desire for stability and a manipulation for self-interest."
    },
    {
      "text": "They... they used to come round with the, the... used to give me... the electric shock...",
      "sig": "Aston's halting, fragmented account of his ECT treatment — the most moving passage in the play. The hesitancy and fragmentation of the language enacts the damage that was done to him."
    }
  ],
  "importantQuestions": [
    "Discuss The Caretaker as an example of Pinteresque drama.",
    "Analyse the theme of power and manipulation in the play.",
    "Write a character sketch of Davies.",
    "What is the significance of Aston's monologue in Act II?",
    "How does Pinter use language, silence, and pause in The Caretaker?",
    "Discuss the theme of isolation in The Caretaker."
  ],
  "rememberPoints": [
    "First performed 1960 at the Arts Theatre, London.",
    "Harold Pinter (1930-2008) — British playwright, Nobel Prize for Literature 2005.",
    "Three characters: Aston, Mick, Davies — single setting: a cluttered room in West London.",
    "'Pinteresque' — the term derived from this play's style: menace beneath ordinary conversation.",
    "Aston's ECT monologue in Act II — the play's most poignant and most revealing passage.",
    "Davies's racism is central to his character — and to his ultimate isolation.",
    "'Going to Sidcup' — Davies's perpetual deferral of action, a symbol of his inability to commit.",
    "Language as weapon and defence — characters use words to avoid genuine communication.",
    "The play ends with Davies's expulsion and desperate pleas — Aston's silence."
  ]
});

addText({
  "id": "look-back-in-anger",
  "paper": "241105",
  "paperTitle": "Modern Drama",
  "type": "Play",
  "title": "Look Back in Anger",
  "author": "John Osborne",
  "year": 1956,
  "summary": "Look Back in Anger, first performed at the Royal Court Theatre, London, on 8 May 1956, launched the 'kitchen sink drama' movement and introduced the 'Angry Young Man' to British cultural life. Its premiere is widely regarded as the moment when post-war British theatre was transformed from a genteel, middle-class form into something rawer and more socially engaged.\n\nThe play is set in a cramped attic apartment in the English Midlands shared by Jimmy Porter, his wife Alison, and their lodger Cliff Lewis. The setting itself — furnished with ironing boards and Sunday newspapers — was deliberately anti-theatrical, a rejection of conventional drawing-room drama.\n\nJimmy Porter is the play's central character and problem. He is a university-educated working-class man who sells sweets at a market stall — a man who feels that his intelligence and anger have no outlet in the complacent, class-ridden Britain of the 1950s. He is brilliantly articulate but his brilliance is turned almost entirely toward attack — toward attacking Alison, attacking the middle class, attacking the Establishment.\n\nAlison is the focus of much of Jimmy's attack. She is the daughter of a retired colonel — middle-class, composed, and emotionally defended. Jimmy loves her but cannot stop attacking her. The play's most famous image — Alison ironing while Jimmy rants — captures their relationship precisely.\n\nThe third act sees Alison return after a miscarriage, no longer defended — the miscarriage has broken through her composure — and Jimmy and Alison tentatively reconcile in their private game of squirrels and bears. The reconciliation is fragile and ambiguous.",
  "themes": [
    {
      "title": "The Angry Young Man — Class, Rage, and Post-War Disillusionment",
      "detail": "Look Back in Anger is the founding text of the 'Angry Young Man' phenomenon — the term used to describe a generation of writers in the 1950s who expressed fierce dissatisfaction with the complacency and class rigidity of post-war British society.\n\nJimmy Porter is angry for specific reasons: he is a working-class man of intelligence and education who finds that his society has no place for him. The class system that he hates is the concrete reality of his daily life. He has the language, the intelligence, and the cultural awareness of the educated middle class; he does not have the social connections, the financial security, or the ease that makes that awareness useful.\n\nThe post-war context is crucial. By 1956, the initial optimism of the Labour government's social reforms had given way to disillusionment — the old class structures had not been broken; the Empire was collapsing with Suez; the Establishment remained intact. Jimmy's anger is not merely personal but historical: he is angry at a whole era's failure to fulfil its promises.\n\nJimmy's anger is also deeply personal and gendered. He attacks Alison — the representative of the middle class in his domestic space — with a ferocity that goes beyond political argument into something more disturbing. His famous speech wishing that Alison would lose a baby so that she would feel something, would be broken out of her composure, is one of the most disturbing moments in post-war British theatre."
    },
    {
      "title": "Kitchen Sink Drama — Form and Social Realism",
      "detail": "Look Back in Anger is the founding text of kitchen sink drama — a theatrical movement of the 1950s and 1960s that rejected the genteel drawing-room settings of conventional British theatre and replaced them with the raw domestic reality of working-class and lower-middle-class life.\n\nThe play's setting — a one-room flat in the English Midlands, furnished with ironing boards, Sunday newspapers, and a jazz trumpet — was deliberately anti-theatrical. Before Look Back in Anger, British theatre was dominated by West End drawing-room comedy. Osborne's flat was a provocation: this is where real people live, this is the drama that emerges from it.\n\nThe kitchen sink setting is not merely a matter of stage design — it is an ideological statement. The ironing board is the play's central prop: Alison irons throughout the play, and the image of a woman ironing while her husband rants is one of the most resonant images of post-war British domestic life.\n\nKitchen sink drama influenced a generation of British playwrights (Arnold Wesker, Shelagh Delaney, David Storey) and a generation of British film-makers (the Free Cinema movement). Its insistence on the dramatic potential of ordinary, working-class domestic life transformed British cultural expectations about what drama could be and who it could be about."
    }
  ],
  "quotes": [
    {
      "text": "Why don't we have a little game? Let's pretend we're human beings, and that we're actually alive... I want to feel every kind of human experience.",
      "sig": "Jimmy's despairing demand for genuine feeling and authentic experience — he is surrounded by people who are defended, composed, emotionally unavailable. His demand is understandable but his method (anger, attack) is self-defeating."
    },
    {
      "text": "There aren't any good, brave causes left. If the big bang does come, and we all get killed off, it won't be in aid of the old-fashioned grand design. It'll just be for the Brave New — nothing-very-much-thank-you.",
      "sig": "Jimmy's most direct statement of post-war disillusionment — there are no great causes left, no noble sacrifices available. The 'Angry Young Man' is angry partly because there is nothing adequate to be angry for."
    }
  ],
  "importantQuestions": [
    "Discuss Look Back in Anger as an example of kitchen sink drama.",
    "Analyse the character of Jimmy Porter. Is he sympathetic?",
    "Discuss the theme of class and post-war disillusionment in the play.",
    "How does Osborne use the domestic setting in Look Back in Anger?",
    "Write a character sketch of Alison Porter.",
    "Discuss the relationship between Jimmy and Alison — is it love or destruction?"
  ],
  "rememberPoints": [
    "First performed 8 May 1956, Royal Court Theatre, London.",
    "Launched the 'kitchen sink drama' movement and the 'Angry Young Man' phenomenon.",
    "Set in a one-room flat in the English Midlands — deliberately anti-theatrical, working-class domestic space.",
    "Jimmy Porter — university-educated working-class man selling sweets at a market stall.",
    "The ironing board — central prop, symbol of Alison's composure and domestic routine.",
    "'There aren't any good, brave causes left' — Jimmy's statement of post-war disillusionment.",
    "Alison's miscarriage — the event that breaks through her composure and allows a fragile reconciliation.",
    "The squirrels and bears game — Jimmy and Alison's private fantasy world, a refuge from anger.",
    "Influenced Arnold Wesker, Shelagh Delaney, David Storey — a generation of British playwrights.",
    "John Osborne (1929-1994) — his own life was as turbulent as Jimmy Porter's."
  ]
});

addText({
  "id": "passage-to-india",
  "paper": "241107",
  "paperTitle": "Twentieth Century Novel",
  "type": "Novel",
  "title": "A Passage to India",
  "author": "E.M. Forster",
  "year": 1924,
  "summary": "A Passage to India, published in 1924, is E.M. Forster's last novel and his masterpiece — a complex, multi-layered work about the relationship between the British colonial administrators and the Indian population of Chandrapore during the early 1920s.\n\nThe novel is structured in three parts: Mosque, Caves, and Temple. In the first part (Mosque), the newcomers Mrs. Moore and her companion Adela Quested arrive in India with the hope of experiencing the 'real India.' Through the young Indian doctor Aziz, they begin to form connections that cross the colonial divide. Aziz and Mrs. Moore meet in a mosque and discover a spiritual sympathy — a recognition of shared humanity across cultural difference.\n\nIn the second part (Caves), Aziz organises an expedition to the Marabar Caves — ancient, featureless limestone caves that produce a strange, reverberant echo that reduces all sounds to the same indifferent 'boum.' In the caves, Mrs. Moore experiences a profound spiritual crisis: the echo destroys her capacity for love and meaning, producing nihilistic despair. Adela Quested, separated from the group in the caves, emerges in a state of shock and accuses Aziz of sexual assault.\n\nThe accusation divides the colonial community along racial lines. The British close ranks against Aziz; the Indians rally in support. Aziz is arrested and brought to trial. At the trial, Adela withdraws her accusation — she had imagined or hallucinated the assault — and Aziz is acquitted. But the damage to colonial relations is irreversible.\n\nThe third part (Temple) is set two years later, during a Hindu festival. Aziz and Fielding (the one Englishman who had supported Aziz) meet again, but the friendship cannot be fully restored under the conditions of colonial rule. The novel ends with Aziz and Fielding riding together, and the earth and sky themselves seeming to say 'No, not yet' to the possibility of friendship between Indians and English.",
  "themes": [
    {
      "title": "Colonialism, Race, and the Impossibility of Connection",
      "detail": "A Passage to India is Forster's most sustained examination of the colonial relationship. The novel's argument is that genuine friendship and connection across the colonial divide is impossible — not because individuals cannot overcome racial and cultural difference, but because the colonial system itself makes such connection structurally impossible.\n\nThe relationship between Aziz and Fielding is the novel's central exploration. Fielding is the most sympathetic English character — he genuinely likes and respects Aziz, he supports him at the trial, he believes in the possibility of friendship across cultural difference. But even this most sympathetic of colonial figures cannot ultimately bridge the divide.\n\nThe trial is the novel's central dramatic event. When Adela accuses Aziz, the British community immediately closes ranks — not because they necessarily believe Aziz is guilty but because the accusation threatens the colonial order. The assumption of Indian guilt and British innocence is built into the colonial system at every level.\n\nThe novel's ending — 'No, not yet... No, not there' — is a statement about historical time: genuine friendship and equality between Indians and British is possible in principle, but not under these historical conditions. The 'not yet' is a critique of the liberal hope that goodwill and personal virtue can overcome structural injustice."
    },
    {
      "title": "The Marabar Caves and the Abyss of Meaning",
      "detail": "The Marabar Caves are the novel's central symbol and the source of its most profound philosophical questioning. The caves are ancient, featureless limestone chambers that produce a strange, reverberant echo: whatever sound is made — a noise, a word, a sentence — is returned as the same indifferent 'boum.' The caves reduce all sounds, all meanings, to the same uniform nothingness.\n\nFor Mrs. Moore, the caves provoke a profound spiritual crisis. She has been a woman of genuine religious faith — a kind of Christian love that seeks connection and meaning in all things. The caves' echo destroys this: it suggests that all of human meaning and experience is equally insignificant, equally reducible to the same uniform sound. After the caves, Mrs. Moore loses her capacity for love and her will to engage with life. She dies on the voyage back to England.\n\nThe caves are a symbol of what Forster calls the 'muddle' — the sense that the universe may be fundamentally indifferent to human meaning and human love. The echo reduces everything — prayer, poetry, love — to the same meaningless vibration. This is a deeply nihilistic vision, and Forster does not resolve it.\n\nThe three-part structure of the novel — Mosque (Islamic spirituality), Caves (nihilistic mystery), Temple (Hindu festival) — represents three different ways of relating to the cosmos. The mosque represents the possibility of connection through shared spiritual values; the caves represent the abyss of meaninglessness; the temple represents a different kind of spirituality that may offer an alternative."
    }
  ],
  "quotes": [
    {
      "text": "'No, not yet,' and the sky said, 'No, not there.'",
      "sig": "The novel's famous final lines — the response of the earth and sky when Aziz asks whether he and Fielding can be friends. The answer is not 'no' but 'not yet, not there': genuine friendship is possible in principle but impossible under these historical conditions."
    },
    {
      "text": "In the cave, it is 'boum.'",
      "sig": "The description of the Marabar caves' echo — the sound that reduces all human meanings to the same indifferent vibration. The 'boum' is the sound of nihilism: of a universe that does not distinguish between love and hatred, prayer and blasphemy."
    }
  ],
  "importantQuestions": [
    "Discuss A Passage to India as a novel about colonialism.",
    "Analyse the significance of the Marabar Caves in the novel.",
    "Discuss the theme of friendship across cultural difference in the novel.",
    "Write a character sketch of Aziz.",
    "How does Forster present the relationship between British and Indian characters?",
    "Discuss the significance of the novel's three-part structure.",
    "What does the novel suggest about the possibility of genuine connection under colonial conditions?"
  ],
  "rememberPoints": [
    "Published 1924 — Forster's last novel.",
    "Set in Chandrapore — a fictional town based on Bankipore (now Patna), Bihar, India.",
    "Three-part structure: Mosque (Islamic spirituality), Caves (nihilism), Temple (Hindu festival).",
    "The Marabar Caves and their echo ('boum') — central symbol of nihilism and the abyss of meaning.",
    "Aziz — the Indian protagonist; warm, imaginative, vulnerable to colonial injustice.",
    "Fielding — the most sympathetic English character; but even his goodwill cannot overcome the colonial structure.",
    "Mrs. Moore's spiritual crisis in the caves — loss of faith and will to live.",
    "Adela Quested's accusation — divides the colonial community along racial lines.",
    "'No, not yet' — the novel's famous ending; friendship is possible but not under these historical conditions.",
    "Forster drew on his own two visits to India (1912-13 and 1921) in writing the novel."
  ]
});

addText({
  "id": "to-the-lighthouse",
  "paper": "241107",
  "paperTitle": "Twentieth Century Novel",
  "type": "Novel",
  "title": "To the Lighthouse",
  "author": "Virginia Woolf",
  "year": 1927,
  "summary": "To the Lighthouse, published in 1927, is Virginia Woolf's most celebrated novel and one of the masterpieces of Modernist fiction. It is deeply autobiographical — the Ramsay family is based on Woolf's own family, and the novel is in some ways an act of mourning and reconciliation with her parents.\n\nThe novel is divided into three parts: 'The Window,' 'Time Passes,' and 'The Lighthouse.' In the first part, the Ramsay family and their guests spend a day at their summer house in the Hebrides. Mr. Ramsay is a philosopher — brilliant, self-centred, emotionally demanding. Mrs. Ramsay is the emotional centre of the household — generous, beautiful, and deeply practical. The central action is the question of whether the weather will be good enough for a trip to the lighthouse tomorrow. Mr. Ramsay says it will not be; Mrs. Ramsay holds open the possibility.\n\nThe novel's technique is stream of consciousness — we move in and out of different characters' minds, experiencing their thoughts and perceptions directly. Among the guests is Lily Briscoe, a painter trying to complete a painting of Mrs. Ramsay with James, the youngest child.\n\nThe second part, 'Time Passes,' covers the years of World War I in a peculiar way — the house is empty, the furniture deteriorating in the dark, while significant events (Mrs. Ramsay's death, Andrew Ramsay's death in the war, Prue Ramsay's death in childbirth) are mentioned in square brackets, almost as afterthoughts.\n\nThe third part, 'The Lighthouse,' takes place years later. Mr. Ramsay finally takes James and Cam to the lighthouse. In the moment that Mr. Ramsay reaches the lighthouse, Lily Briscoe, back at the house, completes her painting: 'With a sudden intensity, as if she saw it clear for a second, she drew a line there, in the centre.' The painting is finished — she has had her vision.",
  "themes": [
    {
      "title": "Stream of Consciousness and the Inner Life",
      "detail": "To the Lighthouse is one of the defining works of the Modernist technique of stream of consciousness — the attempt to render the flow of thought and perception as it actually occurs in the human mind, before it is shaped by logical argument or narrative convention.\n\nWoolf's stream of consciousness is not a simple transcription of thought — it is a carefully crafted literary technique that selects and shapes mental experience to convey the particular quality of individual consciousness. The thoughts Woolf gives to her characters are associative rather than logical — one thought leads to another not through argument but through emotional resonance and sensory connection.\n\nThe novel's stream of consciousness also enables Woolf to explore the gap between what people think and what they say. Characters in the novel frequently think things they cannot or do not say: Lily thinks critically about Mr. Tansley; Mr. Bankes thinks admiringly about Mrs. Ramsay; James thinks resentfully about his father.\n\nThe stream of consciousness technique also enables Woolf to explore the nature of time — the way in which the past is always present in consciousness, the way in which significant moments are preserved in memory while years of ordinary experience vanish. 'The Window' takes place over a single day but contains, in the characters' memories, their entire pasts."
    },
    {
      "title": "Art, Mortality, and the Permanence of the Work",
      "detail": "One of the novel's central concerns is the relationship between art and mortality — the question of whether art can achieve the kind of permanence that life cannot. This concern is embodied in Lily Briscoe's painting, which runs as a structural parallel to the journey to the lighthouse.\n\nLily is a painter who has been working for ten years on a painting of Mrs. Ramsay. The difficulty of the painting is the difficulty of capturing life in art: how to represent something as complex, as alive, as Mrs. Ramsay within the two-dimensional frame of a canvas.\n\nMrs. Ramsay dies between 'The Window' and 'The Lighthouse,' and her death is, in a sense, what enables Lily to complete the painting. By the end of the novel, Lily has a vision — Mrs. Ramsay sitting again with James in the window — and this vision allows her to make the final mark. The painting is finished; it may be, in itself, nothing — but 'she had had her vision.'\n\nThe novel suggests that art's permanence is not physical (paintings deteriorate, books are forgotten) but experiential — the vision, the perception, the moment of completeness. This is a Modernist aesthetics: the work of art as the crystallisation of a moment of vision, valuable not because it endures but because it was achieved."
    }
  ],
  "quotes": [
    {
      "text": "For nothing was simply one thing.",
      "sig": "Lily Briscoe's central insight — one of the novel's key philosophical statements. The world cannot be reduced to simple certainties; every person, every moment, every object is complex, multiple, irreducible. This is both Woolf's aesthetics and her ethics."
    },
    {
      "text": "[A shell exploded. Twenty or thirty young men were blown up in France, among them Andrew Ramsay, whose death, mercifully, was instantaneous.]",
      "sig": "The announcement of Andrew Ramsay's death in the novel's second section — enclosed in square brackets, reduced to a parenthetical statement in the midst of a description of the house's deterioration. The brackets enact the novel's argument about time: human tragedy is swallowed by impersonal time."
    },
    {
      "text": "I have had my vision.",
      "sig": "Lily Briscoe's final thought — the last line of the novel. The painting is complete. Whether it endures or not, she has had her vision — the moment of artistic completeness that is the novel's goal and reward."
    }
  ],
  "importantQuestions": [
    "Discuss To the Lighthouse as an example of Modernist fiction.",
    "Analyse the stream of consciousness technique in To the Lighthouse.",
    "Discuss the theme of art and mortality in To the Lighthouse.",
    "Write a character sketch of Mrs. Ramsay.",
    "How does Woolf present the theme of time in the novel?",
    "Discuss the significance of the lighthouse as a symbol.",
    "Compare Mrs. Ramsay and Lily Briscoe as contrasting models of womanhood."
  ],
  "rememberPoints": [
    "Published 1927 — Woolf's most celebrated novel.",
    "Deeply autobiographical: Mrs. Ramsay is based on Woolf's mother Julia Stephen; Mr. Ramsay on her father Leslie Stephen.",
    "Three-part structure: The Window / Time Passes / The Lighthouse.",
    "Stream of consciousness technique — thoughts and perceptions rendered directly, associatively.",
    "'Time Passes' section — the house deteriorates while significant events (deaths) are noted in square brackets.",
    "Mrs. Ramsay — the emotional centre of the household; dies between parts I and III.",
    "Lily Briscoe — an unmarried painter; her completion of the painting parallels the journey to the lighthouse.",
    "'I have had my vision' — the novel's final line; the value of artistic completeness.",
    "The dinner party scene in Part I — one of Woolf's most celebrated passages.",
    "Woolf (1882-1941) — a central figure in Bloomsbury Group; died by suicide during World War II."
  ]
});

addText({
  "id": "sons-and-lovers",
  "paper": "241107",
  "paperTitle": "Twentieth Century Novel",
  "type": "Novel",
  "title": "Sons and Lovers",
  "author": "D.H. Lawrence",
  "year": 1913,
  "summary": "Sons and Lovers, published in 1913, is D.H. Lawrence's third novel and his first masterpiece — a semi-autobiographical bildungsroman exploring the early life of Paul Morel, a young man growing up in the Nottinghamshire mining community of Bestwood.\n\nThe novel's first section focuses on Paul's parents: his father Walter Morel, a miner with warm physical vitality but limited intellectual aspirations, and his mother Gertrude Morel, an educated, ambitious woman who has married beneath her and transferred her unfulfilled aspirations onto her sons. The Morel marriage is deeply unhappy — Gertrude despises Walter's drinking and crude vitality; Walter resents Gertrude's middle-class pretensions.\n\nAs Paul grows up, it becomes clear that the central subject of the novel is the psychological relationship between Paul and his mother. Gertrude Morel's love for her sons is intense to the point of possessiveness — she has transferred all the emotional energy of an unfulfilling marriage into her relationships with her sons.\n\nPaul's relationships with two women — Miriam Leivers and Clara Dawes — are shaped and ultimately destroyed by his bond with his mother. Miriam is a sensitive, spiritual girl; Paul is drawn to her intellectually and spiritually but cannot commit physically, partly because his mother disapproves and partly because he cannot separate from Gertrude enough to give himself to another woman. Clara Dawes is a sensual, separated woman who satisfies Paul's physical needs — but this relationship too cannot sustain itself.\n\nGertrude Morel dies of cancer near the novel's end. Paul assists her death by giving her an overdose of morphine — an act of mercy but also of release, for both of them. The novel's final image is of Paul walking toward the city, toward life, with a determination to live rather than to follow his mother into death.",
  "themes": [
    {
      "title": "The Oedipal Theme — Sons and Their Mothers",
      "detail": "Sons and Lovers is one of the first major novels to be explicitly shaped by what Freud called the Oedipus complex — the intense, often possessive relationship between a mother and her son that prevents the son from forming fully committed adult relationships. Lawrence was not directly influenced by Freud when writing the novel, but the psychological dynamics he describes are strikingly parallel to Freudian theory.\n\nGertrude Morel's love for Paul is intense to the point of possessiveness. She invests in Paul all the emotional energy that her marriage cannot provide — her intellectual ambitions, her social aspirations, her need for a loving and responsive partner. Paul, in turn, is deeply bonded to his mother: he shares her values, her aesthetic sensibility, and her social ambitions.\n\nThe consequence of this intense bond is that Paul cannot give himself fully to any other woman. His relationship with Miriam is frustrated by his inability to commit physically; his relationship with Clara is presented as a separate sphere from his relationship with Miriam, and neither woman can have the whole of him. The whole of him belongs, in some fundamental sense, to his mother.\n\nLawrence presents this bond not simply as pathological but as something more complex: the product of a specific social situation (a woman trapped in an unhappy marriage) and of genuine love (Gertrude genuinely loves Paul and Paul genuinely loves his mother). The tragedy is not that the love is false but that it is too exclusive, too consuming, to leave room for other love."
    },
    {
      "title": "Class, Work, and the Mining Community",
      "detail": "Sons and Lovers is also a vivid social document of working-class life in the English Midlands at the turn of the 20th century. Lawrence's Bestwood — based on his native Eastwood — is a community shaped by the coal mine: its rhythms, its physical environment, its social hierarchies, and its cultural limitations are all determined by the fact of mining.\n\nWalter Morel is the novel's portrait of the working-class male at his most vital and most limited. He is physically warm, socially gregarious, and genuinely skilled at his work — Lawrence's descriptions of Walter at work in the mine, or making fuses at home, are among the novel's most vivid passages. But Walter's world is constrained by his class.\n\nPaul's aspiration to escape the mining community — through art, through education, through his mother's encouragement — is the novel's social drama. He works as a clerk at a surgical appliance factory, studies painting, reads widely. His mother's ambitions for him are real ambitions — she wants him to rise above the coal dust of Bestwood and achieve something in the larger world.\n\nLawrence's treatment of working-class life is neither romanticised nor condescending. He presents it with the specificity of genuine knowledge — he grew up in it, he loved some of its qualities (the physical warmth, the community solidarity) while hating others (the constraint, the violence, the limited horizons). This ambivalence gives Sons and Lovers its particular honesty."
    }
  ],
  "quotes": [
    {
      "text": "She was very tender to him. When all went wrong with him... she put her arms around him, and rocked him to and fro... It was to his mother he turned, not to his wife.",
      "sig": "Paul's fundamental orientation — toward his mother rather than toward any other woman. This is the novel's central psychological fact."
    },
    {
      "text": "She turned with such dignity to her husband... that he felt flustered and at a disadvantage.",
      "sig": "Gertrude Morel's characteristic composure in the face of Walter's bluster — the social and intellectual difference between them expressed in a single exchange."
    }
  ],
  "importantQuestions": [
    "Discuss Sons and Lovers as an autobiographical novel.",
    "Discuss the oedipal theme in Sons and Lovers.",
    "Analyse the relationship between Paul and his mother Gertrude Morel.",
    "Write a character sketch of Walter Morel. How does Lawrence present the working-class man?",
    "How does Lawrence present the theme of class and social aspiration in the novel?",
    "Discuss Paul's relationships with Miriam and Clara. What does each relationship represent?",
    "Discuss Sons and Lovers as a bildungsroman."
  ],
  "rememberPoints": [
    "Published 1913 — Lawrence's third novel, his first masterpiece.",
    "Semi-autobiographical: Paul Morel is based on Lawrence himself; Gertrude Morel on his mother Lydia Lawrence.",
    "Set in Bestwood — based on Eastwood, Nottinghamshire, Lawrence's mining community birthplace.",
    "The Oedipal theme — intense mother-son bond preventing adult romantic commitment.",
    "Walter Morel — working-class miner; warm and vital but limited; based on Lawrence's father.",
    "Miriam Leivers — spiritual, intellectual; cannot satisfy Paul's physical needs.",
    "Clara Dawes — sensual, independent; satisfies Paul's physical needs but not his emotional ones.",
    "Paul assists his mother's death with morphine — an act of mercy and release.",
    "The novel's final image: Paul walking toward the city, toward life, with determination to survive.",
    "D.H. Lawrence (1885-1930) — working-class background, grammar school scholarship, became a major Modernist writer."
  ]
});

addText({
  "id": "grass-is-singing",
  "paper": "241107",
  "paperTitle": "Twentieth Century Novel",
  "type": "Novel",
  "title": "The Grass is Singing",
  "author": "Doris Lessing",
  "year": 1950,
  "summary": "The Grass is Singing is Doris Lessing's debut novel, published in 1950, and set in Southern Rhodesia (now Zimbabwe) in the 1940s. It tells the story of Mary Turner, a white woman who is murdered by her houseboy Moses, and works backwards from this crime to understand what led to it.\n\nThe novel opens with a newspaper article reporting Mary Turner's murder — she has been killed by Moses, her native houseboy, who makes no attempt to escape or deny his action. The novel then works backward to tell Mary's story and her relationship with Dick Turner, the farmer she married, and with Moses.\n\nMary is a white woman of the settler class — practical, sociable, and deeply shaped by the racial codes of her society. When she marries Dick Turner — an unsuccessful farmer struggling to make his land productive — she is utterly unprepared for the isolation, the poverty, and the physical hardship of farm life.\n\nThe farm is a site of failure and deterioration. Dick is an idealist who cannot manage his farm efficiently; the land resists him; the money runs out. Mary, trapped in the farmhouse, deteriorates psychologically — she becomes increasingly erratic, increasingly unable to manage the household, increasingly obsessed with her relationship with the farm's native workers, particularly Moses.\n\nMoses is the houseboy whom Mary initially dismisses in a rage (she hits him in front of the other workers). When he is reassigned to the house, the relationship between them becomes increasingly complex and transgressive: Moses begins to perform intimate services for Mary (helping her dress, caring for her when she is ill), and the boundary between servant and master begins to dissolve.\n\nThe novel ends as it began: Moses kills Mary. Lessing does not explain the killing directly — the reader must interpret it. The novel's conclusion is deliberately ambiguous, leaving the reader to grapple with the complexities of colonial violence and racial guilt.",
  "themes": [
    {
      "title": "Colonialism, Race, and the Racial Hierarchy",
      "detail": "The Grass is Singing is a sustained examination of the colonial racial hierarchy in Southern Rhodesia — the system of white supremacy that shaped every aspect of social life and that Lessing presents as psychologically and morally destructive to everyone it touches.\n\nMary Turner embodies the contradictions of the white settler class. She has absorbed the racial codes of her society completely — she cannot conceive of a relationship with a Black African that is not defined by the categories of master and servant. Her relationship with Moses begins to transgress these categories, and this transgression terrifies her precisely because it reveals desires and feelings that the racial hierarchy forbids.\n\nThe native workers are presented with more complexity and more dignity than was common in colonial literature of the period. Moses, in particular, is given a presence and a psychology that exceeds what the colonial system allows him. His murder of Mary is not presented as the action of a savage but as the action of a human being responding to an impossible situation.\n\nThe novel's most powerful argument is that the colonial racial hierarchy is destructive to everyone — not only to the colonised but to the colonisers. Mary's psychological deterioration is partly the product of isolation and poverty, but it is also the product of the distortions that the racial hierarchy produces in personal relationships."
    },
    {
      "title": "Psychological Deterioration and the Farm as Prison",
      "detail": "The Grass is Singing traces Mary Turner's psychological deterioration with great precision. Mary is not a particularly complex or admirable person — she is shallow, class-conscious, and shaped by racial prejudice. But Lessing presents her deterioration as the product of a specific situation — isolation, poverty, and the distortions of colonial life.\n\nThe farmhouse is Mary's prison. She arrives expecting a version of the comfortable, sociable life she has always known; she finds instead an isolated farmhouse in the veld, with no servants (because Dick cannot afford them), no social life (because their poverty excludes them from the white social world), and no outlets for her energy and sociability.\n\nMary's relationship with Moses is the novel's most carefully drawn psychological drama. She oscillates between two contradictory impulses: the racial hierarchy demands that she maintain distance and authority; her increasing psychological fragility makes this impossible. When Moses begins to perform intimate services for her, the colonial boundary dissolves, and with it Mary's sense of her own identity.\n\nThe novel's ending — Mary's murder — is the culmination of a relationship that has become unsustainable within the social framework that surrounds it. Lessing leaves the interpretation deliberately open: Moses's action is simultaneously comprehensible and inexplicable, simultaneously a protest and a mercy."
    }
  ],
  "quotes": [
    {
      "text": "They have buried her; and the mealies come up, and the sun beats down, and the sky is white and empty, and everything goes on as before.",
      "sig": "The novel's opening paragraph, after the murder — the indifference of the natural world to human tragedy. The veld continues; the sun beats down; life goes on. This cosmic indifference frames the human drama that follows."
    },
    {
      "text": "She was thinking that... it was all wrong, all wrong, all wrong. It was wrong to live here, it was wrong to be here.",
      "sig": "Mary's growing awareness that her life on the farm is fundamentally impossible — a recognition that the colonial situation, her marriage, and her psychological state have produced a condition she cannot survive."
    }
  ],
  "importantQuestions": [
    "Discuss The Grass is Singing as a colonial novel.",
    "Analyse the relationship between Mary Turner and Moses.",
    "How does Lessing present the theme of racial hierarchy in the novel?",
    "Discuss the theme of psychological deterioration in the novel.",
    "Write a character sketch of Mary Turner.",
    "What does the novel suggest about the consequences of colonialism for the colonisers as well as the colonised?"
  ],
  "rememberPoints": [
    "Published 1950 — Lessing's debut novel; immediate success.",
    "Set in Southern Rhodesia (now Zimbabwe) in the 1940s.",
    "The novel begins with Mary Turner's murder — then works backward to explain it.",
    "Mary Turner — white settler woman; psychologically deteriorates under the conditions of farm isolation.",
    "Dick Turner — unsuccessful, idealistic white farmer; trapped by the colonial dream of land ownership.",
    "Moses — the houseboy; given a dignity and complexity unusual in colonial fiction of the period.",
    "The racial hierarchy is shown to be destructive to everyone — coloniser and colonised alike.",
    "The farm as prison — isolation, poverty, and the impossibility of normal human relationships.",
    "Doris Lessing (1919-2013) — born in Persia, raised in Southern Rhodesia; Nobel Prize for Literature 2007."
  ]
});

addText({
  "id": "wild-nights",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Wild Nights — Wild Nights!",
  "author": "Emily Dickinson",
  "year": 1861,
  "summary": "'Wild Nights — Wild Nights!' (c. 1861; first published 1891) is one of Emily Dickinson's most celebrated and most debated poems — a poem of intense erotic longing and imagined fulfillment, written in her characteristic short quatrains with slant rhyme and dashes.\n\nThe poem opens with an exclamation: 'Wild Nights — Wild Nights! / Were I with thee / Wild Nights should be / Our luxury!' The speaker addresses an absent beloved, imagining the wild nights they would spend together if they were united. The 'wild nights' are clearly erotic — they represent an intensity of experience, of passion, that is both desired and slightly dangerous.\n\nThe second stanza introduces nautical imagery: 'Futile — the winds — / To a Heart in port — / Done with the Compass — / Done with the Chart!' If the speaker were in 'port' — safely harboured with the beloved — the winds of uncertainty and longing would be futile, powerless. She would have no need of compass or chart (the instruments of navigation) because she would have arrived at her destination.\n\nThe third stanza continues the nautical metaphor: 'Rowing in Eden — / Ah, the Sea! / Might I but moor — Tonight — / In Thee!' The speaker imagines rowing in Eden — in paradise — on the sea of passion. And the final longing: 'Might I but moor — Tonight — / In Thee!' — to anchor, to find harbour, in the beloved. The poem is both explicitly sexual and deeply spiritual; the erotic and the mystical are intertwined in a way characteristic of Dickinson's poetry.",
  "themes": [
    {
      "title": "Erotic Longing and the Absent Beloved",
      "detail": "'Wild Nights — Wild Nights!' is one of Dickinson's most overtly erotic poems — a poem of intense physical and spiritual longing for an absent beloved. The 'wild nights' of the title are explicitly pleasurable and slightly dangerous — they represent an intensity of experience that the speaker desires but does not currently have.\n\nDickinson's editors and early readers were uncomfortable with the poem's erotic directness. Thomas Wentworth Higginson (one of Dickinson's correspondents) expressed concern about publishing it, worried that readers would draw biographical conclusions. But Dickinson's eroticism is never simply carnal — it is always also spiritual, always connected to her broader concerns with death, immortality, and the nature of passionate experience.\n\nThe poem's addressee — the 'thee' to whom the speaker directs her longing — is never identified. The poem has been read as addressed to a specific person, as a meditation on erotic experience in general, or as a spiritual poem in which the beloved is God or Christ (a reading supported by the Eden imagery and the word 'moor,' which can mean to anchor in port or, in older usage, to convert). Dickinson's poetry is characteristically resistant to a single, definitive interpretation.\n\nThe poem's formal compression — three stanzas of four short lines each, with Dickinson's characteristic slant rhyme and heavy use of dashes — concentrates its emotional intensity. The exclamation marks and the repeated 'Wild Nights' create an urgency and excitement that the poem's regular form simultaneously contains and releases."
    }
  ],
  "quotes": [
    {
      "text": "Wild Nights — Wild Nights! / Were I with thee / Wild Nights should be / Our luxury!",
      "sig": "The poem's famous opening — exclamatory, urgent, erotic. 'Luxury' is carefully chosen: the wild nights are not merely pleasurable but luxurious, abundant, rich."
    },
    {
      "text": "Might I but moor — Tonight — / In Thee!",
      "sig": "The poem's closing lines — the speaker's desire to find harbour ('moor') in the beloved. The nautical metaphor of port and anchor is also, in older usage, a metaphor of religious conversion. The erotic and the spiritual are characteristically intertwined."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Wild Nights — Wild Nights!'",
    "Discuss the use of nautical imagery in the poem.",
    "How does Dickinson combine the erotic and the spiritual in this poem?",
    "Discuss Dickinson's use of dashes and exclamation marks in the poem.",
    "Compare 'Wild Nights — Wild Nights!' with 'I Felt a Funeral in My Brain'."
  ],
  "rememberPoints": [
    "Written c. 1861; first published 1891 — Dickinson died in 1886.",
    "Dickinson published fewer than a dozen poems during her lifetime; most were published posthumously.",
    "Three stanzas of four short lines each — Dickinson's characteristic hymn metre.",
    "Slant rhyme and heavy use of dashes — characteristic Dickinson formal features.",
    "The poem's erotic directness made early editors uncomfortable.",
    "The addressee is never identified — the poem resists biographical reduction.",
    "'Moor' — to anchor in port; but also possibly a religious term (to convert).",
    "The erotic and the spiritual are intertwined throughout Dickinson's work.",
    "Emily Dickinson (1830-1886) — lived as a recluse in Amherst, Massachusetts."
  ]
});

addText({
  "id": "i-felt-a-funeral",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "I Felt a Funeral, in My Brain",
  "author": "Emily Dickinson",
  "year": 1861,
  "summary": "'I Felt a Funeral, in My Brain' (c. 1861; first published 1896) is one of Emily Dickinson's most psychologically intense poems — a first-person account of the speaker's experience of mental breakdown, loss of sanity, or possibly death, rendered through the sustained metaphor of a funeral being conducted inside the speaker's mind.\n\nThe poem opens with the speaker describing a sense of oppressive numbing — mourners treading 'to and fro' in her brain until sense breaks. The repetitive, mechanical treading of the mourners creates the effect of mental insistence — the mind repeating the same thoughts or sensations until they overwhelm ordinary consciousness.\n\nIn subsequent stanzas, the funeral proceeds: a service with a drum beaten 'like stormings' of the mind; boots of lead scraping across the soul; a bell tolling, space ringing as if all Being were an ear. The poem tracks the progressive collapse of the speaker's mental structure — first sense breaks, then feeling becomes numb, then identity dissolves.\n\nThe final stanza is one of the most arresting in American poetry: 'And then a Plank in Reason, broke, / And I dropped down, and down — / And hit a World, at every plunge, / And Finished knowing — then —.' The 'plank in reason' breaking is the final collapse of the rational mind; the speaker drops through world after world, striking each as she falls; and finally 'Finished knowing' — a completion that is simultaneously madness, death, and perhaps transcendence of rational knowledge.",
  "themes": [
    {
      "title": "Mental Breakdown and the Funeral Metaphor",
      "detail": "'I Felt a Funeral, in My Brain' uses the extended metaphor of a funeral to render the experience of mental breakdown — the progressive loss of rational control, the overwhelming of ordinary consciousness by something larger and darker.\n\nThe choice of the funeral as metaphor is typically Dickinsonian — she uses death and its rituals repeatedly as a vehicle for exploring other kinds of experience (grief, depression, the loss of self). By locating the funeral inside the brain, Dickinson makes it internal: the mourners, the service, the bells are all elements of the speaker's own mental experience.\n\nThe funeral's progression through the poem tracks the progression of the breakdown: first 'Sense was breaking through' (sense breaking down); then the drum of the service beating 'like stormings' (the mind overwhelmed by sensation); then boots of lead across the soul (the numbness of depression or dissociation); then space ringing (the dissolution of ordinary perception); then the plank in reason breaking (the final collapse of rational control).\n\nThe poem can be read as an account of a specific psychological experience (a breakdown, a panic attack, a depressive episode) or as a meditation on death and what lies beyond it. Dickinson's characteristic ambiguity makes both readings available simultaneously."
    }
  ],
  "quotes": [
    {
      "text": "I felt a Funeral, in my Brain, / And Mourners to and fro / Kept treading — treading — till it seemed / That Sense was breaking through —",
      "sig": "The poem's opening — the funeral metaphor established immediately. The repetition of 'treading — treading —' creates the effect of the mourners' mechanical repetition, the mind's insistent circling around something overwhelming."
    },
    {
      "text": "And then a Plank in Reason, broke, / And I dropped down, and down — / And hit a World, at every plunge, / And Finished knowing — then —",
      "sig": "The poem's devastating final stanza — the rational mind collapses, the speaker falls through world after world, and finally 'Finished knowing.' The ending is ambiguous: madness, death, or transcendence? Dickinson refuses to specify."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'I Felt a Funeral, in My Brain'.",
    "Discuss the use of the funeral metaphor in the poem.",
    "How does Dickinson use form and sound to enact the poem's content?",
    "What is the significance of the poem's final stanza?",
    "Discuss 'I Felt a Funeral, in My Brain' as an exploration of mental breakdown."
  ],
  "rememberPoints": [
    "Written c. 1861; first published 1896.",
    "Extended funeral metaphor — the breakdown of the rational mind rendered as a funeral in the brain.",
    "Progressive structure — each stanza marks a further stage in the breakdown.",
    "'A Plank in Reason, broke' — the collapse of rational consciousness; one of Dickinson's most arresting images.",
    "'Finished knowing — then —' — ambiguous ending: madness, death, or transcendence.",
    "The dashes create a sense of fragmentation and hesitation characteristic of Dickinson's style.",
    "One of Dickinson's most psychologically intense and most celebrated poems."
  ]
});

addText({
  "id": "i-taste-a-liquor",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "I Taste a Liquor Never Brewed",
  "author": "Emily Dickinson",
  "year": 1861,
  "summary": "'I Taste a Liquor Never Brewed' (c. 1860; first published 1861 in the Springfield Republican) is a joyful, exuberant celebration of natural beauty and the intoxicating power of the summer landscape. The poem is uncharacteristic of Dickinson's more sombre, introspective work — it is light, playful, and celebratory.\n\nThe speaker declares that she has been drinking a liquor that was never brewed from any vat upon Rhine — a liquor not fermented from ordinary grapes. The liquor she is drunk on is the summer air, the sunlight, the natural beauty of the New England summer.\n\nThe poem develops this conceit of natural intoxication through its stanzas: the speaker will drink until the angels beckon her; until the seraphim swing their snowy hats; until the saints run to the windows to see the little tippler leaning against the sun. The tippler is drunk, but on the beauty of the natural world rather than on wine.\n\nThe poem is one of Dickinson's most overtly celebratory — a hymn to the intoxicating power of summer and of natural beauty. Its lightness and playfulness make it accessible, while its characteristic precision of imagery (the 'tankards scooped in Pearl' from which the bees drink) reveals Dickinson's always-present attention to the specific and the concrete.",
  "themes": [
    {
      "title": "Natural Beauty as Intoxication",
      "detail": "'I Taste a Liquor Never Brewed' is a joyful extension of the Romantic tradition of celebrating the natural world. Dickinson gives it a characteristic twist: she renders the experience of natural beauty in terms of intoxication, of drunkenness — a comparison that is both comic (the little tippler leaning against the sun) and spiritually serious (drunkenness as a state of heightened perception, of openness to experience).\n\nThe poem belongs to a tradition that includes Keats's 'Ode to a Nightingale' (where Keats imagines drinking the wine of the Muses) and Emerson's Transcendentalist celebration of the natural world as a source of spiritual intoxication. But Dickinson's treatment is more playful and more irreverent — the speaker is not a reverent devotee of nature but a gleeful little drunkard, leaning against the sun.\n\nThe poem's natural world is specific and closely observed: the tankards scooped in Pearl (the flowers from which bees drink their nectar), the air itself as the liquor, the landlord who cannot shut the door against the speaker's drinking. These are not generic pastoral details but the precise observations of a poet who lived in close relationship with the natural world of New England."
    }
  ],
  "quotes": [
    {
      "text": "I taste a liquor never brewed — / From Tankards scooped in Pearl —",
      "sig": "The poem's famous opening — the liquor of natural beauty has never been brewed by ordinary means; it comes from 'tankards scooped in pearl,' i.e., flowers. The image combines the natural (flowers) with the precious (pearl) in characteristic Dickinson fashion."
    },
    {
      "text": "Till Seraphs swing their snowy Hats — / And Saints — to windows run — / To see the little Tippler / Leaning against the — Sun —",
      "sig": "The poem's celebratory final stanza — the speaker's drunkenness on natural beauty is so extreme that even the angels and saints come to watch. The image of the 'little Tippler / Leaning against the — Sun' is comic, endearing, and slightly irreverent."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'I Taste a Liquor Never Brewed'.",
    "How does Dickinson use the conceit of intoxication in the poem?",
    "Discuss the poem as a celebration of the natural world.",
    "Compare 'I Taste a Liquor Never Brewed' with one of Dickinson's darker poems."
  ],
  "rememberPoints": [
    "Written c. 1860; published 1861 in the Springfield Republican — one of the few Dickinson poems published in her lifetime.",
    "One of Dickinson's most joyful and accessible poems — untypical of her more sombre work.",
    "The central conceit: natural beauty as intoxication, the speaker as a 'little tippler.'",
    "'Tankards scooped in Pearl' — flowers from which bees drink nectar.",
    "The angels and saints come to watch the speaker lean against the sun — comic irreverence.",
    "Connects to the Romantic and Transcendentalist traditions of celebrating natural beauty."
  ]
});

addText({
  "id": "when-lilacs-last",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "When Lilacs Last in the Dooryard Bloom'd",
  "author": "Walt Whitman",
  "year": 1865,
  "summary": "'When Lilacs Last in the Dooryard Bloom'd' was written in 1865, shortly after the assassination of President Abraham Lincoln on 14 April 1865. It is one of the great elegies in American literature — a sustained meditation on death, grief, and the consolation of nature and poetry.\n\nThe poem does not name Lincoln. Instead, it uses three recurring symbols to organise its meditation: the lilac (which blooms every spring and therefore represents the eternal return of life), the evening star (Venus, a symbol of Lincoln himself, which Whitman watched sinking in the western sky in the evenings of April 1865), and the hermit thrush (whose song in the swamp represents the voice of nature, of death understood as part of the natural cycle).\n\nThe poem moves through several phases: the speaker's initial grief and inability to give the star and the lilac to 'the one I love'; the walking through America's landscape as the coffin of Lincoln passes through it (historically, Lincoln's body was transported from Washington to Springfield, Illinois, in a slow procession through many states); the thrush's song in the swamp, calling the speaker to understand death as part of the natural order; and finally the singer's acceptance of death and his ability to weave his song — the poem itself — out of lilac, star, and thrush.\n\nThe poem's form is characteristically Whitmanesque: free verse of great variety and flexibility, long lines that breathe with the rhythm of natural speech, repetition and parallelism as structural principles, and a cataloguing of American places and things that situates the elegy within the specific geography and culture of the nation.",
  "themes": [
    {
      "title": "Elegy, Death, and Natural Consolation",
      "detail": "'When Lilacs Last in the Dooryard Bloom'd' is one of the great elegies in the English language — comparable to Milton's 'Lycidas' and Tennyson's In Memoriam in its sustained engagement with grief and its movement toward some form of acceptance or consolation.\n\nThe poem's three symbols — lilac, star, and thrush — organise Whitman's meditation on death. The lilac returns every spring: its annual blooming means that beauty and life persist even in the face of death. The evening star (Venus) represents Lincoln — it is the object of Whitman's love and grief, and its sinking in the western sky enacts the President's death. The thrush, singing 'death's carol' in the swamp, represents the voice of nature that understands death as part of the natural cycle — as completion rather than extinction.\n\nThe poem's movement is from grief toward acceptance — from the paralysis of initial mourning ('I cease from my song for thee') toward the capacity to sing, to weave a poem out of the materials of grief. The 'lustrous and drooping star' of Lincoln's death becomes, by the poem's end, part of the 'tallying chant' that the speaker can now sing — grief transformed into art.\n\nThe elegy is a poem of national mourning as well as personal grief. Lincoln's death is presented as a wound to the American nation — the poem's procession of the coffin through the American landscape makes explicit that Whitman is mourning not just a man but the leader of a nation in crisis."
    },
    {
      "title": "Whitman's Free Verse and the Democratic Voice",
      "detail": "'When Lilacs Last in the Dooryard Bloom'd' is one of Whitman's supreme achievements in free verse — the long, flexible, rhythmically various lines that he had developed in Leaves of Grass and that became one of the defining features of American poetry.\n\nWhitman's free verse is not simply the absence of rhyme and metre — it is a positive formal achievement. His lines are organised by repetition and parallelism (rhetorical patterns with roots in the Bible and in Hebrew poetry), by a kind of musical phrasing, and by the cataloguing and enumeration of American places, people, and things.\n\nThe poem's voice is characteristically Whitmanesque — intimate and public simultaneously. Whitman addresses the 'comrades' who grieve with him, addresses the stars and the thrush directly, and addresses the nation as a whole. This democratic, inclusive voice — the voice of a man who speaks for and with all Americans rather than apart from them — is one of Whitman's most significant achievements.\n\nThe poem's influence on American poetry has been enormous. Its free verse, its national scope, its combination of personal grief and public mourning, and its willingness to treat death directly and without evasion became models for later American elegists from Hart Crane to Allen Ginsberg."
    }
  ],
  "quotes": [
    {
      "text": "When lilacs last in the dooryard bloom'd, / And the great star early droop'd in the western sky in the night, / I mourn'd, and yet shall mourn with ever-returning spring.",
      "sig": "The poem's famous opening — establishing the three central symbols (lilac, star) and the time frame (the spring of Lincoln's assassination). 'Ever-returning spring' establishes the lilac as a symbol of cyclical return."
    },
    {
      "text": "Come lovely and soothing death, / Undulate round the world, serenely arriving, arriving.",
      "sig": "Part of the thrush's song — death personified as gentle and soothing, arriving serenely rather than violently. This is the poem's central consolatory vision: death as part of the natural order, as arrival rather than extinction."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'When Lilacs Last in the Dooryard Bloom'd'.",
    "Discuss the three central symbols of the poem — lilac, star, and thrush.",
    "How does Whitman use free verse in the poem?",
    "Discuss the poem as a national elegy for Lincoln.",
    "Compare 'When Lilacs Last in the Dooryard Bloom'd' with 'O Captain! My Captain!' as responses to Lincoln's death."
  ],
  "rememberPoints": [
    "Written 1865, shortly after Lincoln's assassination on 14 April 1865.",
    "Lincoln is never named in the poem — represented by the 'great star early droop'd in the western sky.'",
    "Three symbols: lilac (eternal return of life), evening star (Lincoln), hermit thrush (nature's voice).",
    "Free verse — long, flexible lines organised by repetition, parallelism, and catalogue.",
    "The poem is included in Whitman's 'Memories of President Lincoln' in Leaves of Grass.",
    "One of the greatest elegies in American literature — comparable to Milton's 'Lycidas'.",
    "'Come lovely and soothing death' — death as arrival, as completion, as part of the natural order.",
    "Whitman (1819-1892) — 'the good grey poet'; his free verse transformed American poetry."
  ]
});

addText({
  "id": "o-captain",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "O Captain! My Captain!",
  "author": "Walt Whitman",
  "year": 1865,
  "summary": "'O Captain! My Captain!' was written by Walt Whitman in 1865, following the assassination of President Abraham Lincoln. Unlike the other great Lincoln elegy 'When Lilacs Last in the Dooryard Bloom'd,' this poem uses a regular rhyme scheme and regular stanza structure — making it unusual in Whitman's work and far more accessible to general readers. It became one of the most widely memorised and recited poems in American literary history.\n\nThe poem uses the extended metaphor of a ship captain who has died at the moment of his ship's triumphant return to port. The captain (Lincoln) has guided the 'fearful trip' (the Civil War) to its conclusion — the ship (the nation) has 'weathered every rack' and the prize (Union, the end of slavery) has been won. But as the ship enters the harbour, amidst the celebration of the crowds and the ringing of bells, the captain lies fallen on the deck — dead.\n\nThe poem has three stanzas, each ending with the refrain 'Fallen cold and dead.' The speaker addresses the captain directly and urgently: 'O Captain! My Captain! rise up and hear the bells; / Rise up — for you the flag is flung — for you the bugle trills.' The urgency of the address makes the captain's inability to respond all the more devastating.\n\nWhitman himself eventually came to regard the poem as inferior to his other Lincoln poems — too conventional, too bound by regular form. But it captured the popular imagination and remained his most famous poem throughout his lifetime and after.",
  "themes": [
    {
      "title": "Elegy, National Grief, and the Captain Metaphor",
      "detail": "'O Captain! My Captain!' is a formal elegy — one of the very few Whitman poems to use regular rhyme and metre — and its formality is appropriate to its public subject. The assassination of Lincoln was a national catastrophe, and Whitman's choice of a regular, accessible form reflects his desire to speak to all Americans.\n\nThe ship/captain metaphor is both simple and resonant. The ship of state is a traditional political metaphor — used by Plato, Shakespeare, and many others — and Whitman uses it to present the Civil War as a perilous voyage successfully completed. The prize (Union, abolition of slavery, preservation of the nation) has been won; the port (peace) has been reached. But the captain who guided the ship through the storm has died at the moment of victory.\n\nThe contrast between the public celebration and the private grief is the poem's central dramatic irony. The crowds cheer, the bells ring, the flag flies — and the captain is dead. The public triumph and the personal loss are simultaneous, and neither can cancel the other. This is Whitman's most direct statement of the tragedy of Lincoln's death.\n\nThe poem's refrain — 'Fallen cold and dead' — is simple and devastating. Its repetition at the end of each stanza gives the poem its elegiac rhythm and its emotional weight. The simplicity of the words concentrates their meaning: Lincoln has died, physically, finally, irrevocably."
    }
  ],
  "quotes": [
    {
      "text": "O Captain! my Captain! our fearful trip is done, / The ship has weather'd every rack, the prize we sought is won.",
      "sig": "The poem's triumphant opening — the Civil War ('fearful trip') is over, the nation preserved ('the prize we sought is won'). But the triumph is immediately shadowed by the captain's death."
    },
    {
      "text": "But O heart! heart! heart! / O the bleeding drops of red, / Where on the deck my Captain lies, / Fallen cold and dead.",
      "sig": "The poem's devastating turn — from public triumph to private grief. 'Fallen cold and dead' is the poem's first refrain, repeated at the end of each stanza."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'O Captain! My Captain!'",
    "Compare 'O Captain! My Captain!' with 'When Lilacs Last in the Dooryard Bloom'd' as elegies for Lincoln.",
    "How does Whitman use the ship metaphor in the poem?",
    "Discuss the tension between public triumph and private grief in the poem."
  ],
  "rememberPoints": [
    "Written 1865, following Lincoln's assassination on 14 April 1865.",
    "One of the very few Whitman poems to use regular rhyme and stanza form.",
    "The Civil War as the 'fearful trip'; Lincoln as the captain; the nation as the ship.",
    "'Fallen cold and dead' — the refrain, repeated at the end of each stanza.",
    "Whitman eventually considered the poem inferior to his other Lincoln elegies — too conventional.",
    "But it became his most famous poem during his lifetime — widely memorised and recited.",
    "The contrast between public celebration and private grief is the poem's central dramatic irony."
  ]
});

addText({
  "id": "negro-speaks-of-rivers",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Negro Speaks of Rivers",
  "author": "Langston Hughes",
  "year": 1921,
  "summary": "'The Negro Speaks of Rivers' was written by Langston Hughes in 1920, when he was eighteen years old, on a train crossing the Mississippi River. It was published in 1921 in The Crisis (the NAACP journal) — the first poem Hughes published in a major journal. It became one of the most celebrated poems of the Harlem Renaissance and one of the foundational texts of African American literature.\n\nThe poem is a meditation on the deep historical roots of African and African American civilisation. The speaker identifies himself with the great rivers of human history: the Euphrates (in Mesopotamia, one of the cradles of civilisation), the Congo (where the speaker 'built my hut near the Congo and it lulled me to sleep'), the Nile (where the speaker 'looked upon the Nile and raised the pyramids above it'), and the Mississippi (where the speaker heard Abe Lincoln go down to New Orleans, and saw 'its muddy bosom turn all golden in the sunset').\n\nThrough this identification with ancient rivers, the speaker claims an unbroken cultural identity stretching back to the beginnings of human civilisation — before slavery, before the transatlantic slave trade, before the degradation of African Americans in the United States. The poem insists that Black Americans are not without history, without civilisation, without dignity: they are the heirs of ancient civilisations that built the pyramids and shaped the first human cultures.\n\nThe poem is dedicated to W.E.B. Du Bois — the great African American intellectual and civil rights leader.",
  "themes": [
    {
      "title": "African American History, Identity, and the Rivers",
      "detail": "'The Negro Speaks of Rivers' is one of the most significant poems of the Harlem Renaissance precisely because of what it claims: that African Americans have a history, a civilisation, and a cultural identity that predates American slavery and American racism.\n\nThe poem's structure — the speaker identifying himself with the great rivers of human history — is both a rhetorical strategy and a philosophical claim. By saying 'I bathed in the Euphrates when dawns were young,' Hughes's speaker is claiming that the consciousness of African Americans is as ancient as human civilisation itself.\n\nThe Mississippi River is the most resonant of the poem's rivers — it is the American river, the river of slavery. But the poem's speaker has known the Mississippi as he has known the Euphrates and the Congo and the Nile — with the same deep familiarity. The Mississippi is made part of a larger African and human geography.\n\nThe poem's refrain — 'I've known rivers: / Ancient, dusky rivers. / My soul has grown deep like the rivers' — is one of the most resonant in African American poetry. The soul that has 'grown deep like the rivers' is both specifically African American (shaped by a history of suffering) and universally human (connected to the deepest sources of civilisation)."
    }
  ],
  "quotes": [
    {
      "text": "I've known rivers: / I've known rivers ancient as the world and older than the / flow of human blood in human veins.",
      "sig": "The poem's famous opening — immediately establishing the speaker's claim to ancient, pre-human knowledge. The rivers are 'older than the flow of human blood in human veins' — they predate humanity itself."
    },
    {
      "text": "My soul has grown deep like the rivers.",
      "sig": "The poem's refrain — its central statement. The soul deepened by suffering and by history, as rivers deepen over centuries. One of the most resonant lines in African American poetry."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Negro Speaks of Rivers'.",
    "Discuss the significance of the rivers as symbols in the poem.",
    "How does Hughes reclaim African American history in the poem?",
    "Discuss the poem as a founding text of the Harlem Renaissance.",
    "Compare 'The Negro Speaks of Rivers' with 'Harlem (A Dream Deferred)'."
  ],
  "rememberPoints": [
    "Written 1920 (Hughes aged 18); published 1921 in The Crisis.",
    "Dedicated to W.E.B. Du Bois — the great African American intellectual and civil rights leader.",
    "The four rivers: Euphrates (Mesopotamia), Congo (central Africa), Nile (Egypt), Mississippi (America).",
    "The poem claims an unbroken African civilisational identity predating American slavery.",
    "'My soul has grown deep like the rivers' — the refrain; one of the most resonant lines in African American poetry.",
    "A founding text of the Harlem Renaissance — asserts Black history, dignity, and cultural identity.",
    "Langston Hughes (1902-1967) — the central poet of the Harlem Renaissance."
  ]
});

addText({
  "id": "i-too",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "I, Too",
  "author": "Langston Hughes",
  "year": 1926,
  "summary": "'I, Too' was published by Langston Hughes in 1926 in his first collection The Weary Blues. It is one of the most celebrated poems of the Harlem Renaissance — a direct assertion of African American identity, dignity, and future equality, written in response to Walt Whitman's 'I Hear America Singing.'\n\nThe poem opens: 'I, too, sing America.' This is a direct echo of Whitman's poem — but where Whitman's America was implicitly white, Hughes's poem insists that he, too, is America. The 'I' of Hughes's poem is 'the darker brother' — the African American who is part of America but is sent to eat in the kitchen when company comes.\n\nThe poem's second stanza is forward-looking and confident: 'But I laugh, / And eat well, / And grow strong.' The darker brother is not broken by his exclusion — he grows strong in the kitchen. And he looks forward to the day when 'company comes' and he will sit at the table as an equal. Nobody will dare say to him 'Eat in the kitchen, then.'\n\nThe poem ends with a simple, proud assertion: 'I, too, am America.' This is not a plea but a statement — not a request for inclusion but an insistence on a belonging that already exists, that was always already there.",
  "themes": [
    {
      "title": "African American Identity and the Claim to America",
      "detail": "'I, Too' is one of the most direct assertions of African American identity and belonging in American poetry. Its form — the simple, declarative first-person statement — enacts its argument: the African American speaker does not need to ask for recognition or plead for inclusion. He asserts his identity and his belonging as facts.\n\nThe poem's response to Whitman is both homage and critique. Whitman's democratic vision — his America of singing workers — was genuinely inclusive in aspiration but limited in practice: his America was implicitly white. Hughes's poem insists on expanding that vision to include the 'darker brother.' The African American is not asking to join Whitman's America — he is insisting that he is already part of it.\n\nThe kitchen is the poem's central image: it represents segregation, exclusion, and the relegation of African Americans to an inferior social position. But Hughes transforms the kitchen from a symbol of degradation into a space of strength: in the kitchen, the speaker laughs, eats well, and grows strong. His exclusion does not break him; it makes him stronger.\n\n'I, too, am America' — the poem's final line — is not merely a claim about social rights but about cultural identity. The African American is America: he has helped build it, he has shaped its culture, he has suffered for it and contributed to it. His belonging is not contingent on white recognition but is already, always, a fact."
    }
  ],
  "quotes": [
    {
      "text": "I, too, sing America. / I am the darker brother.",
      "sig": "The poem's opening — the echo of Whitman and the assertion of African American identity. 'The darker brother' is both literal (darker skin) and familial (a brother to Whitman's white America)."
    },
    {
      "text": "Tomorrow, / I'll be at the table / When company comes. / Nobody'll dare / Say to me, / 'Eat in the kitchen,' / Then.",
      "sig": "The poem's forward-looking vision — the future in which the African American sits at the table as an equal. 'Nobody'll dare' is confident assertion, not wishful thinking."
    },
    {
      "text": "I, too, am America.",
      "sig": "The poem's final, proud statement — not 'I want to be America' or 'I should be America' but 'I am America.' An assertion of belonging that does not depend on others' recognition."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'I, Too'.",
    "How does Hughes use Whitman's 'I Hear America Singing' as a starting point?",
    "Discuss the significance of the kitchen as a symbol in the poem.",
    "Discuss 'I, Too' as a poem of African American identity and assertion.",
    "Compare 'I, Too' with 'The Negro Speaks of Rivers'."
  ],
  "rememberPoints": [
    "Published 1926 in The Weary Blues — Hughes's first collection.",
    "A direct response to Whitman's 'I Hear America Singing.'",
    "The kitchen as symbol of segregation and exclusion — but also a space of growth and strength.",
    "'I, too, am America' — assertion of belonging, not request for inclusion.",
    "Part of the Harlem Renaissance — the flowering of African American arts and culture in the 1920s.",
    "Hughes (1902-1967) — the central poet of the Harlem Renaissance, 'the poet laureate of Harlem.'"
  ]
});

addText({
  "id": "weary-blues",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Weary Blues",
  "author": "Langston Hughes",
  "year": 1925,
  "summary": "'The Weary Blues' is the title poem of Langston Hughes's first collection, published in 1926. The poem was written in 1925 and won first prize in a poetry competition sponsored by Opportunity magazine. It is one of the founding texts of the Harlem Renaissance and one of the first serious literary engagements with the blues as an artistic form.\n\nThe poem describes a speaker who listens to a Black pianist playing the blues in a Harlem club. The pianist plays 'a syncopated tune,' rocks back and forth with 'a mellow croon,' and sings lyrics that the poem quotes directly: 'Ain't got nobody in all this world, / Ain't got nobody but ma self. / I's gwine to quit ma frownin' / And put ma troubles on the shelf.' These are classic blues lyrics — expressing loneliness, resignation, and the determination to survive through humour and music.\n\nThe poem alternates between the speaker's description of the pianist and the direct quotation of the blues lyrics, creating a kind of double perspective: the observer's outside view and the musician's inside expression. The blues lyrics, with their African American vernacular English ('ma,' 'I's gwine'), are embedded within the poem's more literary English.\n\nThe poem ends with the pianist going to bed — he has poured his sorrow and his life into his music, and he 'slept like a rock or a man that's dead.' This ambiguous ending — exhaustion, or something deeper — is the poem's quietly devastating conclusion.",
  "themes": [
    {
      "title": "The Blues as Art Form and African American Expression",
      "detail": "'The Weary Blues' is significant not only as a poem but as a cultural statement about the value and seriousness of the blues as an art form. In the 1920s, the blues was generally regarded by white Americans (and by some middle-class Black Americans) as low, vulgar, and uneducated — associated with the poorest segments of the African American community.\n\nHughes's poem insists on the artistic seriousness and the cultural significance of the blues. By giving the blues lyrics a central place in his poem — by embedding them within a literary framework that treats them with the same respect as any other form of artistic expression — Hughes makes a claim: the blues is art, not mere entertainment; it is serious expression, not mere amusement.\n\nThe blues is also, for Hughes, a form of resistance and survival. The lyrics he quotes express a profound loneliness and isolation. But the act of singing them, of making them into music, is simultaneously an acknowledgment of suffering and a refusal to be destroyed by it. The blues musician does not deny his pain; he transforms it into art.\n\nHughes's own poetic technique in the poem — the use of blues rhythms, the vernacular language, the direct quotation of blues lyrics — is itself an argument about the relationship between poetry and music, between literary tradition and folk tradition."
    }
  ],
  "quotes": [
    {
      "text": "By the pale dull pallor of an old gas light / He did a lazy sway... / He did a lazy sway... / To the tune o' those Weary Blues.",
      "sig": "The description of the pianist — the repetition of 'He did a lazy sway' echoes the blues's own musical repetition. Precise visual setting."
    },
    {
      "text": "I got the Weary Blues / And I can't be satisfied. / Got the Weary Blues / And can't be satisfied — / I ain't happy no mo' / And I wish that I had died.",
      "sig": "The blues lyrics at the heart of the poem — expressing the depth of the musician's sorrow. The vernacular English is embedded in the poem with full respect for its own linguistic integrity."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Weary Blues'.",
    "How does Hughes use the blues as a structural and thematic element in the poem?",
    "Discuss the significance of the vernacular language in the poem.",
    "What does the poem suggest about the relationship between suffering and artistic expression?",
    "Discuss 'The Weary Blues' as a poem of the Harlem Renaissance."
  ],
  "rememberPoints": [
    "Written 1925; published 1926 in The Weary Blues — Hughes's first collection.",
    "Won first prize in a 1925 Opportunity magazine poetry competition.",
    "One of the first serious literary engagements with the blues as an artistic form.",
    "The poem embeds blues lyrics within a literary framework — asserting their artistic seriousness.",
    "The pianist 'slept like a rock or a man that's dead' — ambiguous ending; exhaustion or something deeper.",
    "Hughes's use of vernacular African American English is deliberate and respectful — not condescending.",
    "The blues as resistance and survival — transforming suffering into art.",
    "Langston Hughes (1902-1967) — 'the poet laureate of Harlem'; jazz and blues profoundly influenced his poetry."
  ]
});

addText({
  "id": "harlem",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Harlem (A Dream Deferred)",
  "author": "Langston Hughes",
  "year": 1951,
  "summary": "'Harlem (A Dream Deferred)' is one of Langston Hughes's most celebrated and most widely quoted poems. Published in 1951 in the collection Montage of a Dream Deferred, it asks a single question — 'What happens to a dream deferred?' — and offers a series of possible answers through similes and metaphors.\n\nDoes it dry up / like a raisin in the sun? — The dream shrivels and contracts, losing its vitality. Does it fester like a sore — / And then run? — The dream becomes infected, an open wound. Does it stink like rotten meat? — The dream decays, becomes putrid. Or crust and sugar over — / like a syrupy sweet? — The dream becomes coated with a sweet crust, a false appearance of pleasure concealing the rot beneath.\n\nMaybe it just sags / like a heavy load. — The dream becomes a burden rather than an aspiration, something that weighs the dreamer down rather than lifting them up.\n\nThe final question — the last line — is isolated and italicised: 'Or does it explode?' This is the poem's most dangerous and most politically significant suggestion: that a dream deferred too long does not merely decay or sag but becomes violent, erupts in explosion. The Civil Rights context — the poem was published in 1951, in the years leading up to the Civil Rights Movement — gives the final line its particular charge.",
  "themes": [
    {
      "title": "The Dream Deferred and African American Hope",
      "detail": "'Harlem (A Dream Deferred)' is simultaneously a personal poem (about the fate of individual human dreams) and a political poem (about the fate of African American aspirations in a racist society). Its brilliance lies in its ability to hold both dimensions simultaneously without reducing either.\n\nThe 'dream' refers most immediately to the American Dream — the promise of equality, opportunity, and self-realisation that American democracy officially offers to all its citizens. But for African Americans in 1951, this dream had been systematically deferred: by slavery, by Reconstruction's failure, by Jim Crow segregation, by systemic racism. The question 'What happens to a dream deferred?' is therefore also the question: what happens to a people whose aspirations are systematically suppressed?\n\nThe poem's series of similes maps the psychological and social consequences of deferred hope. The raisin represents shrinkage and withering; the sore represents festering and eventual discharge; the rotten meat represents putrefaction; the syrupy sweet represents a false sweetness concealing decay; the heavy load represents the burden of accumulated disappointment.\n\nThe final line — 'Or does it explode?' — introduces a different and more dangerous possibility. The explosion is not just psychological but social and political: a people whose dreams have been deferred too long may eventually erupt in violence. This was a prophetic observation in 1951; by the mid-1960s, urban riots in American cities (including Harlem itself) had made the prophecy literal."
    }
  ],
  "quotes": [
    {
      "text": "What happens to a dream deferred? / Does it dry up / like a raisin in the sun?",
      "sig": "The poem's famous opening — the central question asked immediately, and the first simile offered. The raisin in the sun is an image of shrivelling, of loss of vitality and juice. The image is domestic and familiar, making the poem's political argument accessible."
    },
    {
      "text": "Or does it explode?",
      "sig": "The poem's devastating final line — isolated, italicised, and left as a question. The explosion is both a psychological and a political threat: the consequence of too-long-deferred hope. A prophetic warning about the consequences of racism and oppression."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Harlem (A Dream Deferred)'.",
    "Discuss the significance of the poem's central metaphors and similes.",
    "How does Hughes present the theme of deferred hope in the poem?",
    "Discuss the political significance of the poem's final line.",
    "Compare 'Harlem' with 'I, Too' as expressions of different aspects of Hughes's poetry."
  ],
  "rememberPoints": [
    "Written 1951; published in Montage of a Dream Deferred (1951).",
    "One of Hughes's most widely quoted poems — 'What happens to a dream deferred?' is a famous cultural reference.",
    "The poem is structured around a series of similes: raisin, sore, rotten meat, syrupy sweet, heavy load.",
    "'Or does it explode?' — the final line, isolated and italicised; a political warning.",
    "The poem is both personal (about individual human dreams) and political (about African American aspirations).",
    "Published in 1951 — a decade before the Civil Rights Movement's most intense period.",
    "Prophetic: urban riots in Harlem and other American cities in the 1960s literalised the 'explosion.'",
    "The title 'A Dream Deferred' refers to the American Dream — specifically as denied to Black Americans by racism."
  ]
});

addText({
  "id": "road-not-taken",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Road Not Taken",
  "author": "Robert Frost",
  "year": 1916,
  "summary": "'The Road Not Taken' is Robert Frost's most famous poem, published in 1916 in Mountain Interval. It is also his most widely misread poem: most readers interpret it as a celebration of individualism — choosing the 'road less traveled' — when in fact the poem is about the arbitrariness of the choices we make and the stories we tell ourselves about those choices afterward.\n\nThe poem describes a speaker in a yellow wood (autumn) facing a fork in the road. He looks down one road as far as he can, then takes the other, telling himself it is 'less traveled by' — though he immediately admits that the roads are actually about equally worn ('Had worn them really about the same'). He tells himself he will take the other road another day, but also acknowledges that he knows he never will.\n\nThe poem's final stanza is its most famous and most misunderstood: 'Two roads diverged in a wood, and I — / I took the one less traveled by, / And that has made all the difference.' This is the speaker imagining himself in the future, telling the story of his choice. He will claim, in old age, that he took the less-traveled road and that this made all the difference. But the poem has shown us that the roads were actually about equal — the speaker's future self will have rewritten history to make his choice seem more heroic than it was.\n\nThe poem was written as a gentle joke aimed at Frost's friend Edward Thomas, who was famous for regretting (after their walks in England) that he had not taken a different path. Thomas read it as advice to enlist in World War I — he enlisted and was killed in 1917.",
  "themes": [
    {
      "title": "The Irony of Choice and Self-Deception",
      "detail": "'The Road Not Taken' is one of the great poems about self-deception — about the stories we tell ourselves to make our choices seem more deliberate, more significant, and more heroic than they actually were.\n\nThe poem's speaker faces a fork in the road. He tells himself he is choosing the 'less traveled' road — but the poem carefully undermines this claim: 'Though as for that the passing there / Had worn them really about the same.' Both roads are equally worn. The choice is essentially arbitrary — the speaker cannot tell which road is less traveled because they are about the same.\n\nThen comes the famous final stanza, in which the speaker imagines his future self: 'I shall be telling this with a sigh / Somewhere ages and ages hence.' His future self will tell the story of the choice as if it were significant, heroic, and deliberate — 'I took the one less traveled by, / And that has made all the difference.' But the poem has already shown us that this is a retrospective fiction.\n\nThis is Frost's deeply ironic insight: we can never know what the road not taken would have offered us; and so we construct stories in which our choices were significant and inevitable. The poem is not a celebration of individualism — it is a meditation on the human need to find meaning in arbitrary choices, and on the self-deception required to believe that our lives have been shaped by our own heroic decisions."
    }
  ],
  "quotes": [
    {
      "text": "Two roads diverged in a wood, and I — / I took the one less traveled by, / And that has made all the difference.",
      "sig": "The poem's famous final lines — typically read as a celebration of individualism and courageous choice. But in context, this is the speaker imagining his future self constructing a heroic narrative around an essentially arbitrary choice. The poem is about self-deception, not about the virtue of taking the less-traveled road."
    },
    {
      "text": "Though as for that the passing there / Had worn them really about the same.",
      "sig": "The poem's crucial undercutting moment — the speaker admits that the roads were actually about equally worn. This undermines the narrative he is constructing about choosing the 'less traveled' road. Most readers skip this line; it is the key to the poem's irony."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Road Not Taken'.",
    "Discuss the irony of the poem — how does it differ from its popular interpretation?",
    "What does the poem suggest about the nature of choice and self-deception?",
    "How does Frost use the fork in the road as a symbol?",
    "Discuss the biographical context of the poem — its relationship to Edward Thomas."
  ],
  "rememberPoints": [
    "Published 1916 in Mountain Interval.",
    "Frost's most famous and most widely misread poem.",
    "The poem is about self-deception, not about the virtue of choosing the less-traveled road.",
    "The roads were 'really about the same' — the choice was arbitrary, not heroic.",
    "Written as a gentle joke aimed at Frost's friend Edward Thomas.",
    "Thomas read the poem as advice to enlist in World War I — he enlisted and was killed in 1917.",
    "The final stanza imagines the speaker's future self constructing a heroic narrative around an arbitrary choice.",
    "Robert Frost (1874-1963) — four-time Pulitzer Prize winner."
  ]
});

addText({
  "id": "mending-wall",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Mending Wall",
  "author": "Robert Frost",
  "year": 1914,
  "summary": "'Mending Wall' is one of Robert Frost's most celebrated poems, published in 1914 in North of Boston. It describes two neighbours who meet each spring to repair the stone wall that divides their properties — a traditional practice in New England farming. But the poem uses this simple occasion to explore larger questions about the function and value of barriers between people.\n\nThe poem opens with the speaker's provocative observation: 'Something there is that doesn't love a wall.' Something in nature — frost, hunters, natural decay — constantly works to break down the wall. He questions the value of maintaining it: his property is apple orchard, his neighbour's is pine forest. There is no practical need for the wall between them — 'My apple trees will never get across / And eat the cones under his pines, I tell him.' But the neighbour insists on mending the wall every spring.\n\nThe neighbour's response to the speaker's questioning is the poem's most famous line: 'Good fences make good neighbours.' This is a proverb — conventional wisdom about the value of clear boundaries between people. The neighbour repeats it twice, without elaboration or argument.\n\nThe poem ends with the neighbour repeating his proverb, refusing to engage with the speaker's questioning. He is described as moving 'in darkness as it seems to me, / Not of woods only and the shade of trees.' The darkness is not literal but figurative — the neighbour is moving in the darkness of unexamined convention, of inherited wisdom accepted without question.",
  "themes": [
    {
      "title": "Walls, Boundaries, and the Question of Community",
      "detail": "'Mending Wall' uses a simple, practical occasion — the annual repairing of a stone wall — to explore larger questions about the function and value of barriers between people. The poem's central question: 'Why do we build walls? What are we walling in, and what are we walling out?'\n\nThe poem does not simply answer this question — it holds it open. The speaker is the questioner, the sceptic, the one who finds something in him that 'doesn't love a wall.' But the speaker is also somewhat playfully provocative — he is the one who notifies his neighbour when it is time for the wall-mending to begin. He perpetuates the very practice he questions.\n\nThe neighbour's position — 'Good fences make good neighbours' — is not simply dismissed by the poem. There is something to be said for clear boundaries between people: they prevent misunderstanding, they define responsibilities, they create the conditions for respectful coexistence. The neighbour's attachment to the proverb may be unreflective, but the proverb itself is not simply wrong.\n\nThe poem's tension — between the speaker's questioning scepticism and the neighbour's unreflective traditionalism — is not resolved. Both positions are present; neither is definitively endorsed. This openness is characteristic of Frost's best poetry: he poses questions without providing easy answers."
    }
  ],
  "quotes": [
    {
      "text": "Something there is that doesn't love a wall, / That wants it down.",
      "sig": "The poem's famous opening — the mysterious 'something' that works against walls is both a literal force (frost, hunters, natural decay) and a metaphorical one (the human impulse toward openness and connection)."
    },
    {
      "text": "Good fences make good neighbours.",
      "sig": "The neighbour's repeated proverb — the poem's most famous line. In context, it is both conventional wisdom and the object of the speaker's scepticism. The poem neither simply endorses nor simply rejects it."
    },
    {
      "text": "He moves in darkness as it seems to me, / Not of woods only and the shade of trees.",
      "sig": "The speaker's characterisation of his neighbour — moving in literal and figurative darkness. The neighbour has not examined the proverb he repeats. But the speaker's characterisation may also be unfair."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Mending Wall'.",
    "Discuss the significance of the wall as a symbol in the poem.",
    "What does 'Good fences make good neighbours' mean in the context of the poem?",
    "Discuss Frost's use of dialogue and dramatic situation in the poem.",
    "How does Frost explore the tension between tradition and questioning in 'Mending Wall'?"
  ],
  "rememberPoints": [
    "Published 1914 in North of Boston — Frost's second collection.",
    "Set in New England — the annual spring ritual of repairing stone walls is a genuine New England practice.",
    "'Something there is that doesn't love a wall' — deliberately refuses to name the force clearly.",
    "'Good fences make good neighbours' — the neighbour's proverb, repeated twice; the poem neither endorses nor rejects it.",
    "The speaker is also complicit — he notifies his neighbour when it is time for wall-mending.",
    "The neighbour 'moves in darkness' — the darkness of unexamined convention.",
    "Frost refused simple interpretation — the poem holds the question open rather than answering it."
  ]
});

addText({
  "id": "after-apple-picking",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "After Apple-Picking",
  "author": "Robert Frost",
  "year": 1914,
  "summary": "'After Apple-Picking' was published in 1914 in North of Boston. It is widely regarded as one of Frost's most complex and most resonant poems — a meditation on the end of the harvest season, on exhaustion, and possibly on death.\n\nThe poem is spoken by an apple-picker who has finished (or not quite finished) his harvest. He has picked apples all day; he is exhausted; there is a barrel still unfilled, and apples he did not pick. Now he is 'overtired / Of the great harvest I myself desired.' His exhaustion is both physical and metaphorical: it is the exhaustion of a man who has pursued his work with total commitment.\n\nThe poem's central image is the two-pointed ladder in the apple tree, pointing toward heaven. The apple-picker describes looking through a pane of ice that had formed overnight on a drinking trough — looking through it at the sky and then letting it fall and break. This strange, dreamy image sets the poem's oneiric (dream-like) tone.\n\nHe anticipates the sleep that is coming, wondering whether it will be ordinary sleep or 'just some human sleep' — or something else: the sleep of the woodchuck (hibernation), or the longer sleep that may come after the harvest is done. The poem's form — irregular blank verse with irregular rhyme — mirrors its subject: not quite orderly, not quite resolved, drifting between sleep and waking.",
  "themes": [
    {
      "title": "Harvest, Exhaustion, and the Approach of Sleep",
      "detail": "'After Apple-Picking' is a poem about exhaustion — but also about the strange, dream-like quality of the mind as it approaches sleep after intense physical labour. Frost renders this state with extraordinary precision: the apple-picker's consciousness oscillates between the vivid sensory memories of the day's work and the anticipatory dreaming of the coming sleep.\n\nThe apple-picking is presented as a form of total commitment — the picker has pursued his harvest with complete dedication. The barrel still unfilled, the apples still unharvested, represent not failure but the inevitable incompleteness of any human enterprise. No matter how dedicated the worker, the harvest will never be entirely complete.\n\nThe poem's meditation on sleep — 'I am drowsing off. / I cannot rub the strangeness from my sight' — captures the peculiar state of consciousness between waking and sleep: the persistence of the day's sensory experience, the beginning of dream, the anticipation of rest.\n\nWhether the sleep the poem describes is ordinary human sleep, hibernation (like the woodchuck), or death is deliberately left open. The poem ends with the question: 'Or just some human sleep.' The 'just' is doing a great deal of work — is ordinary human sleep enough? Is it different from the other sleep? The poem refuses to answer."
    }
  ],
  "quotes": [
    {
      "text": "My long two-pointed ladder's sticking through a tree / Toward heaven still.",
      "sig": "The poem's opening image — the ladder pointing toward heaven. The ladder is both practical (the apple-picker's tool) and symbolic (the aspiration toward something beyond earthly labour)."
    },
    {
      "text": "One can see what will trouble / This sleep of mine, whatever sleep it is.",
      "sig": "The poem's meditation on the nature of the coming sleep — 'whatever sleep it is' leaves open the possibility that the sleep is more than ordinary sleep. Frost's characteristic refusal to specify."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'After Apple-Picking'.",
    "Discuss the theme of exhaustion and the approach of sleep in the poem.",
    "How does Frost use the apple-picking as a metaphor?",
    "What does the poem suggest about the relationship between work and rest, life and death?",
    "Discuss Frost's use of irregular blank verse in the poem."
  ],
  "rememberPoints": [
    "Published 1914 in North of Boston.",
    "One of Frost's most complex and most resonant poems.",
    "The two-pointed ladder pointing toward heaven — work and aspiration toward the transcendent.",
    "The pane of ice — a dream-image, offering a distorted view of the world.",
    "'Whatever sleep it is' — the ambiguity about whether the sleep is ordinary, hibernation, or death.",
    "Irregular blank verse with irregular rhyme — form mirrors the drowsing, unfixed quality of the poem's consciousness."
  ]
});

addText({
  "id": "birches",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Birches",
  "author": "Robert Frost",
  "year": 1915,
  "summary": "'Birches' was published in 1915 and is one of Robert Frost's most beloved poems. It begins with a precise observation of birch trees in winter — their branches bent toward the ground by the weight of ice-storms — and uses this natural phenomenon as the starting point for a meditation on the human imagination, on play, and on the desire to escape from reality.\n\nThe poem opens with the speaker noticing bent birch trees and having a momentary fantasy: he likes to think some boy's been swinging on them. He knows the scientific explanation — ice-storms bent the birches — but he prefers the more human explanation: a boy who has spent hours swinging from the branches.\n\nThe poem's centre is the description of the boy who swings on birches. He has learned the art of swinging — 'He learned all there was / To learn about not launching out too soon / And so not carrying the tree away / Clear to the ground.' The art requires judgment, balance, a willingness to go to the limit without going too far.\n\nThe poem's final movement turns personal: the speaker says he would like to be a swinger of birches himself — to escape from 'considerations' (the burdens and complexities of adult life) by climbing a birch tree and getting away from earth for a while. But the aspiration is balanced: 'I'd like to go by climbing a birch tree / And come back.' 'Earth's the right place for love. / I don't know where it's likely to go better.'",
  "themes": [
    {
      "title": "Imagination, Escape, and the Right Balance",
      "detail": "'Birches' is a poem about the human imagination and its function: the ability to transform scientific explanation into something more human, and the ability to use the imagination as a temporary escape from the burdens of adult reality.\n\nThe speaker's preference for the 'boy's been swinging' explanation over the ice-storm explanation is a deliberate imaginative choice: he would rather believe in the human explanation than accept the impersonal scientific truth. This is the imagination working to humanise the natural world, to make it meaningful by connecting it to human experience.\n\nThe art of swinging birches — learning 'not to launch out too soon,' to go to the top and ride the branches gently down — is both a physical skill and a moral image. It represents the right balance between aspiration (climbing as high as possible) and wisdom (not going so high that you fall or damage the tree). The birch-swinger must know when to let go, when to come down.\n\nThe poem's meditation on escape is characteristically Frostian: the desire to escape from earthly burdens is real and understandable, but the escape must always end in return. 'Earth's the right place for love. / I don't know where it's likely to go better.' The speaker does not want to escape permanently — he wants to go up, toward heaven, and come back. The birch is the perfect vehicle for this kind of temporary escape: it takes you to the top of its arc and brings you back to the earth."
    }
  ],
  "quotes": [
    {
      "text": "I'd like to get away from earth awhile / And then come back to it and begin over.",
      "sig": "The poem's central desire — not permanent escape but temporary transcendence, followed by return. The speaker wants to go 'toward heaven' and come back: to be renewed by the aspiration without abandoning the earth."
    },
    {
      "text": "Earth's the right place for love. / I don't know where it's likely to go better.",
      "sig": "The poem's affirmation of earthly life — despite the desire for escape, the speaker knows that the earth is where love is, where life is, where value is."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Birches'.",
    "Discuss the theme of imagination and escape in the poem.",
    "How does Frost use the birch trees as a symbol?",
    "What does the poem suggest about the relationship between aspiration and reality?"
  ],
  "rememberPoints": [
    "Published 1915; collected in Mountain Interval (1916).",
    "One of Frost's most beloved and most accessible poems.",
    "The bent birch trees — the starting point for a meditation on imagination, play, and escape.",
    "The boy who swings birches — the art of going to the limit without exceeding it.",
    "'Earth's the right place for love' — affirmation of earthly life despite the desire for escape.",
    "The aspiration is always toward return — not permanent escape but temporary transcendence."
  ]
});

addText({
  "id": "death-hired-man",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Death of the Hired Man",
  "author": "Robert Frost",
  "year": 1914,
  "summary": "'The Death of the Hired Man' is one of Robert Frost's narrative poems, published in 1914 in North of Boston. It takes the form of a conversation between Warren and Mary, a farm couple, as they discuss the return of Silas, an aging hired man who has worked for them irregularly and unreliably over the years.\n\nSilas has returned to the farm, ill and apparently dying. Warren is inclined to turn him away — Silas has often abandoned the farm at the busiest times to work for neighbours who pay more, and Warren sees no reason to care for a man who showed him no loyalty. Mary, by contrast, feels compassion for Silas and wants to keep him.\n\nThe poem's dialogue is rich with characterisation and with the human complexities of loyalty, obligation, and compassion. The couple's different responses reveal different moral frameworks: Warren's is transactional (loyalty and care are owed to those who have earned them), Mary's is humanistic (care is owed to those who are suffering, regardless of what they have earned).\n\nThe poem's most celebrated passage is the exchange about the definition of home. Mary says: 'Home is the place where, when you have to go there, / They have to take you in.' Warren responds: 'I should have called it / Something you somehow haven't to deserve.' These two definitions capture the poem's central tension: is home a place of obligation or a place of unearned grace?\n\nThe poem ends with Warren going to check on Silas and returning to Mary with the news: 'Dead... He's dead.' Silas has died while they were debating his fate.",
  "themes": [
    {
      "title": "Home, Obligation, and Human Compassion",
      "detail": "'The Death of the Hired Man' is fundamentally a poem about home — about what home means, what obligations it creates, and what kind of care it demands. The poem's most famous lines offer two definitions of home that represent two different moral frameworks.\n\nWarren's definition is contractual: home is where you have to be taken in, where the obligation is inescapable. You take someone in not because you want to but because you have to. Mary's definition is more radically generous: home is something you haven't to deserve — it is given freely, not earned.\n\nThe tension between these two definitions runs throughout the poem. Warren sees Silas as someone who has forfeited his claim on their care through his disloyalty. Mary sees Silas as a human being in need, which is sufficient claim. Neither is simply right or wrong: Warren's sense of betrayal is legitimate; Mary's compassion is also legitimate.\n\nSilas's death while they are still debating is the poem's central irony. He dies waiting for them to decide whether to take him in. In retrospect, the decision was always to take him in, because that is what home means — it is where you have to go, and where they have to take you in. The debate was about the terms; the fact was never really in question."
    }
  ],
  "quotes": [
    {
      "text": "Home is the place where, when you have to go there, / They have to take you in.",
      "sig": "Mary's definition of home — simple, slightly bleak, but humane. Home is the place of inescapable obligation: you have to go there when you have nowhere else to go, and they have to take you in."
    },
    {
      "text": "I should have called it / Something you somehow haven't to deserve.",
      "sig": "Warren's counter-definition — more generous and more idealistic. Home is something you don't have to earn or deserve; it is given freely. This definition implies unconditional belonging."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Death of the Hired Man'.",
    "Discuss the two definitions of 'home' in the poem. Which does Frost endorse?",
    "Analyse the characters of Warren and Mary. What do they represent?",
    "Discuss Frost's use of dialogue and dramatic situation in the poem.",
    "What is the significance of Silas's death at the poem's end?"
  ],
  "rememberPoints": [
    "Published 1914 in North of Boston.",
    "A dramatic narrative poem — the story told through dialogue between Warren and Mary.",
    "Silas — the aging, unreliable hired man who has returned to die.",
    "Two definitions of home: Mary's ('where you have to go') and Warren's ('something you haven't to deserve').",
    "Silas dies while Warren and Mary are still debating whether to take him in.",
    "The poem is about obligation, compassion, and the nature of human community.",
    "One of Frost's most emotionally complex and most celebrated narrative poems."
  ]
});

addText({
  "id": "acquainted-night",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Acquainted with the Night",
  "author": "Robert Frost",
  "year": 1928,
  "summary": "'Acquainted with the Night' was published in 1928 in West-Running Brook. It is one of Frost's most formally precise poems — a terza rima sonnet (fourteen lines in iambic pentameter, following an ABA rhyme scheme derived from Dante's Inferno) — and one of his darkest, most melancholic works.\n\nThe poem opens with the spare declarative statement: 'I have been one acquainted with the night.' The speaker has been walking out in rain, beyond the furthest city light, outwalked the furthest city light — gone beyond where ordinary people go. He passes the city watchman (and looks away, unwilling or unable to explain himself). He has stood still and stopped the sound of feet when far away there was an interrupted cry from another street — but it is not a call for him, not a call for help, not a call to say goodbye.\n\nThe speaker watches an unearthly height — the moon or a clock tower — that proclaims the time is neither wrong nor right — an indifferent pronouncement. The poem ends by returning to its beginning: 'I have been one acquainted with the night.' This circular structure suggests the speaker's inability to escape from the night he describes.",
  "themes": [
    {
      "title": "Isolation, Melancholy, and the Night Walk",
      "detail": "'Acquainted with the Night' is Frost's most direct exploration of depression and existential isolation. The night walk — going out alone into the city at night, beyond the city's lights — is both literal and metaphorical: it is the movement of a consciousness that has gone beyond ordinary human connections and meanings, into the darkness beyond.\n\nThe speaker's relationship with the city watchman is telling: he passes him and looks away, unwilling or unable to explain himself. This failure of communication — the inability to account for oneself, to make one's inner state comprehensible to another person — is characteristic of the isolation the poem describes.\n\nThe interrupted cry from another street, and the speaker's careful noting that it is not a call for him, is one of the most desolating moments in Frost's poetry. The cry suggests that human connection and distress are happening all around him — but none of it involves him. He is beyond the range of human call and response.\n\nThe proclamation that the time is 'neither wrong nor right' is the poem's most philosophically charged moment: it suggests a universe that is indifferent to human categories of right and wrong, good and bad. This is not the malevolent universe of Hardy's pessimism but the indifferent universe that is perhaps even more terrifying — a universe that simply does not care."
    }
  ],
  "quotes": [
    {
      "text": "I have been one acquainted with the night.",
      "sig": "The poem's opening and closing line — its circular structure enacts its subject: the inability to escape from the night, the night as a permanent condition. The past tense ('have been') suggests accumulated experience."
    },
    {
      "text": "I have passed by the watchman on his beat / And dropped my eyes, unwilling to explain.",
      "sig": "The failure of communication — the speaker cannot or will not explain himself to the watchman. Isolation as an inability to account for oneself, to make one's inner state comprehensible to another person."
    },
    {
      "text": "One luminary clock against the sky / Proclaimed the time was neither wrong nor right.",
      "sig": "The poem's most philosophically charged image — the clock (or moon) proclaims a time that is 'neither wrong nor right.' An indifferent universe, unconcerned with human categories of good and bad."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Acquainted with the Night'.",
    "Discuss the theme of isolation and melancholy in the poem.",
    "How does Frost use the terza rima sonnet form in the poem?",
    "What does the proclamation that the time is 'neither wrong nor right' suggest?"
  ],
  "rememberPoints": [
    "Published 1928 in West-Running Brook.",
    "Terza rima sonnet — fourteen lines in iambic pentameter, ABA rhyme scheme (from Dante's Inferno).",
    "'I have been one acquainted with the night' — past tense, circular structure; the night as a permanent condition.",
    "The city watchman — the speaker looks away, unable to explain himself; failure of communication.",
    "The interrupted cry from another street — not a call for the speaker; isolation from human call and response.",
    "'Neither wrong nor right' — the indifference of the universe to human categories.",
    "One of Frost's darkest and most melancholic poems."
  ]
});

addText({
  "id": "tree-at-window",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Tree at My Window",
  "author": "Robert Frost",
  "year": 1928,
  "summary": "'Tree at My Window' was published in 1928 in West-Running Brook. It is one of Frost's most tender and most thoughtfully structured poems — a meditation on the relationship between the human interior life and the natural world, and on the differences and connections between them.\n\nThe poem describes a tree outside the speaker's window, whose top is almost touching the glass. The speaker has not closed his window against the tree because he is fond of it. He has watched it and because 'I thought of you / All winter long when you were too close by / To be a figure for the things that move / In the dark / Of the mind.'\n\nThe poem reflects on the different kinds of 'weather' that the tree and the speaker are subject to. The tree is subject to the weather of the outer world — 'outer weather'; the speaker is subject to the 'weather of your mind' — 'inner weather.' They are two different kinds of weather, two different kinds of turbulence. But they are connected: the speaker has watched the tree through winter, seeing in its struggle with the outer weather a reflection of his own struggle with the inner weather of his mind.\n\nThe poem ends with a statement of connection: Fate has put their heads together — 'Your head so much concerned with outer, / Mine with inner, weather.' The tree and the speaker share a fate — both are taken and tossed, both swept and almost lost — even though they are subject to different kinds of weather.",
  "themes": [
    {
      "title": "Inner Weather and Outer Weather — Human and Natural Worlds",
      "detail": "'Tree at My Window' is a meditation on the relationship between the human interior life ('inner weather') and the natural world ('outer weather') — and on the surprising connections between two apparently very different modes of experience.\n\nThe poem's central distinction — between the outer weather that buffets the tree and the inner weather of the speaker's mind — is also a connection. Both the tree and the speaker are subject to forces beyond their control; both are 'taken and tossed'; both are 'swept and all but lost.' The fact that they are subject to different kinds of weather does not prevent them from sharing a fate.\n\nThe poem's personification of Fate — 'That day she put our heads together' — gives the poem its characteristic Frostian whimsy. Fate, in Frost's vision, is not a grand cosmic force but an almost domestic one — she puts the tree and the speaker together with a kind of casual imagination, connecting them without their knowledge or consent.\n\nThe poem's tenderness — its affection for the tree, its sense that the tree has witnessed the speaker in his most vulnerable moments ('when I was taken and swept / And all but lost') — is characteristic of Frost's relationship with the natural world. Nature, for Frost, is not simply a backdrop or a symbol: it is a presence, a witness, a companion in the struggle with forces beyond one's control."
    }
  ],
  "quotes": [
    {
      "text": "That day she put our heads together, / Fate had her imagination about her, / Your head so much concerned with outer, / Mine with inner, weather.",
      "sig": "The poem's central conceit — Fate connecting the tree and the speaker. The distinction between 'outer weather' (the natural world) and 'inner weather' (the mind) is the poem's organising principle."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Tree at My Window'.",
    "Discuss the theme of the relationship between the human interior and the natural world.",
    "How does Frost use the distinction between 'outer weather' and 'inner weather' in the poem?",
    "Discuss Frost's use of personification in the poem."
  ],
  "rememberPoints": [
    "Published 1928 in West-Running Brook.",
    "A meditation on 'outer weather' (the natural world) and 'inner weather' (the human mind).",
    "The tree outside the window — a companion and witness to the speaker's inner struggles.",
    "'Fate had her imagination about her' — Fate personified as a domestic, casual force.",
    "One of Frost's most tender and most thoughtfully structured poems."
  ]
});

addText({
  "id": "young-goodman-brown",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Short Story",
  "title": "Young Goodman Brown",
  "author": "Nathaniel Hawthorne",
  "year": 1835,
  "summary": "'Young Goodman Brown' is a short story by Nathaniel Hawthorne, published in 1835. It is set in 17th-century Puritan New England — Salem, Massachusetts — and explores themes of sin, doubt, faith, and the nature of evil.\n\nGoodman Brown leaves his young wife Faith in Salem to make a journey into the forest at night. He meets a mysterious older man carrying a staff carved like a serpent — clearly a figure of the devil. Together they walk deeper into the forest. As they walk, Brown encounters various respected members of the Puritan community — the minister, Deacon Gookin, the old woman Goody Cloyse who taught him his catechism — all apparently making their way to the same forest gathering. He is horrified. He decides he cannot go further and hides behind a tree.\n\nThen he sees (or thinks he sees) Faith's pink ribbons falling from the sky, hears her voice among the Satanic worshippers, and concludes that she too has been corrupted. Brown rushes to the forest gathering — a black mass presided over by the devil — and sees all the people of Salem gathered, about to be inducted into the community of sin. At the moment when Brown and Faith are about to be baptised, Brown cries out to Faith to resist — and suddenly everything vanishes. He is alone in the forest.\n\nHawthorne deliberately leaves the central question unanswered: was the forest journey a real experience or a dream? Whether real or dream, the consequences are the same: Brown returns to Salem a changed man. He looks on his wife with suspicion; he shrinks from every religious ceremony; he dies a bitter, distrustful old man, 'his dying hour was gloom.'",
  "themes": [
    {
      "title": "Sin, Doubt, and the Destruction of Faith",
      "detail": "'Young Goodman Brown' is Hawthorne's most sustained exploration of the destructive consequences of doubt — specifically, of the discovery or imagination of universal sinfulness. The story's central question is whether human beings are fundamentally sinful, and what happens to a man when he becomes convinced they are.\n\nBrown's forest journey is an encounter with the possibility of universal corruption — the discovery (or imagination) that the entire Puritan community is secretly in league with the devil. Whether this is literal truth or the projection of Brown's own guilt and doubt is deliberately left ambiguous.\n\nThe destruction of Brown's faith is total and irreversible. Once he has seen (or imagined) the universal corruption of his community, he cannot un-see it. Every person he encounters becomes, for him, a potential hypocrite. His suspicion is all-consuming and unreasoning.\n\nHawthorne's argument is that this kind of all-encompassing suspicion — the belief in universal sinfulness — is itself a form of sin. Brown has abandoned the capacity for love, trust, and community that is the basis of genuine religious and social life. In his conviction of others' sinfulness, he has become isolated, bitter, and spiritually dead."
    },
    {
      "title": "Allegory, Ambiguity, and the Nature of Evil",
      "detail": "'Young Goodman Brown' is characteristic of Hawthorne's allegorical method: the characters are named for their moral qualities (Goodman Brown is a good man; Faith is his faith; the serpent-staff figure represents the devil), and the narrative moves between realistic and allegorical registers.\n\nThe story's central ambiguity — was the forest journey real or a dream? — is not simply a narrative trick but a philosophical point. The question of whether evil is in the world (objectively present) or in the mind (a projection of one's own guilt and paranoia) is the story's central question. Hawthorne does not answer it: both possibilities are equally available.\n\nThe allegorical names and settings connect the story to the Puritan tradition and to the specific history of Salem and the witch trials. Hawthorne was deeply aware of his own family's connection to the witch trials (his ancestor John Hathorne was one of the judges).\n\nThe pink ribbons of Faith — which Brown sees falling from the sky — are the story's most ambiguous symbol. They are literally Faith's hair ribbons; they are also, symbolically, the innocence and faith of his wife and of religious belief itself. When they fall, it seems that faith itself has fallen. But whether they fell or Brown imagined they fell is never answered."
    }
  ],
  "quotes": [
    {
      "text": "Had Goodman Brown fallen asleep in the forest and only dreamed a wild dream of a witch-meeting? Be it so, if you will. But, alas! it was a dream of evil omen for young Goodman Brown.",
      "sig": "Hawthorne's own intervention — the question of dream or reality posed and then left open. 'Be it so, if you will' transfers the question to the reader. The dream of evil has the same consequences as the reality of evil."
    }
  ],
  "importantQuestions": [
    "Discuss 'Young Goodman Brown' as an allegory.",
    "How does Hawthorne explore the theme of sin and doubt in the story?",
    "What is the significance of the central ambiguity — was the forest journey real or a dream?",
    "Discuss the character of Goodman Brown. Is he a sympathetic figure?",
    "Discuss the significance of Faith's name and of her pink ribbons."
  ],
  "rememberPoints": [
    "Published 1835; set in 17th-century Puritan New England (Salem, Massachusetts).",
    "The central ambiguity: was the forest journey real or a dream? Hawthorne deliberately leaves this open.",
    "Allegorical names: Goodman Brown (a good man), Faith (his faith and wife), the serpent-staff figure (the devil).",
    "The pink ribbons — Faith's ribbons falling from the sky; the loss of innocence and faith.",
    "Brown's discovery of universal sinfulness destroys his capacity for love, trust, and community.",
    "Hawthorne's ancestor John Hathorne was a judge at the Salem witch trials — the story is partly family guilt.",
    "Nathaniel Hawthorne (1804-1864) — author of The Scarlet Letter; a central figure in American Romanticism."
  ]
});

addText({
  "id": "hairy-ape",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Play",
  "title": "The Hairy Ape",
  "author": "Eugene O'Neill",
  "year": 1922,
  "summary": "The Hairy Ape is a play by Eugene O'Neill, first performed in 1922. It is an Expressionist drama about Yank, a stoker on an ocean liner who undergoes a crisis of identity after a chance encounter with the upper classes.\n\nYank is the ultimate working-class man — physically dominant and deeply satisfied with his identity as the man who shovels coal to power the ship. 'I'm steel and steam and smoke and the rest of it!' he declares. He belongs to the machine; the machine belongs to him. His identity is inseparable from his work and his body.\n\nThe play's crisis comes when Mildred Douglas, the wealthy daughter of a steel magnate, visits the stokers' quarters. She sees Yank and is revolted — 'Take me away! Oh, the filthy beast!' Her revulsion shocks Yank out of his secure self-understanding. He has been called a beast, an animal — like a hairy ape. And once the comparison is made, Yank cannot shake it.\n\nThe remainder of the play traces Yank's attempt to 'belong' — to find his place in the world after his identity has been destroyed. He goes to Fifth Avenue, where the wealthy socialites treat him as invisible. He joins the IWW (Industrial Workers of the World), but they reject him as a violent provocateur. He goes to the zoo and speaks to the gorilla — the only creature he can identify with — and is killed when he opens the gorilla's cage.\n\nThe play is a parable about alienation, class, and the dehumanising effects of industrial capitalism. Yank's tragedy is that he is too much a part of the machine to be accepted by the people above him, and too conscious (after Mildred's encounter) to be simply a mindless part of the machine.",
  "themes": [
    {
      "title": "Class, Identity, and the Crisis of Belonging",
      "detail": "The Hairy Ape is fundamentally a play about the crisis of identity that occurs when a working-class man is confronted with the contempt of the upper classes. Yank's identity before the encounter with Mildred is stable and powerful: he is the man who makes the ship go, the embodiment of industrial power.\n\nMildred's contempt — her cry of 'the filthy beast!' — destroys this self-understanding by suggesting that Yank is not a powerful human being but an animal, a hairy ape. The comparison is devastating because it cannot be simply rejected: Yank knows that from the perspective of the upper classes, he is seen as a beast.\n\nYank's subsequent attempts to find a place in the world — to 'belong' somewhere — are systematically frustrated. The wealthy socialites are indifferent to his existence; the labour union is frightened of his violence; the state throws him in jail. He is rejected by every social institution.\n\nO'Neill's argument is that industrial capitalism dehumanises the workers who power it — first by reducing them to physical function (stokers are simply coal-shovelling machines), and then by denying them any human status in the eyes of the class that benefits from their labour."
    },
    {
      "title": "Expressionism and the Staging of Alienation",
      "detail": "The Hairy Ape is an Expressionist play — it uses stylised staging, symbolic sets, and distorted language to represent psychological and social realities rather than realistic ones. O'Neill's Expressionism is influenced by the German Expressionist theatre of the 1910s and by the theatrical innovations of Strindberg and Wedekind.\n\nThe stokers' quarters in Scene I are designed to look like the interior of a cage — cramped, iron, oppressive. The stokers themselves are designed to look subhuman — massive, primitive, like cave men. This is Expressionist design: the set and the characters represent what they feel and what they are perceived as, not what they literally look like.\n\nFifth Avenue in Scene V is staged as a street of automatons — the wealthy socialites walking to church are puppet-like, identical, not quite human. This is O'Neill's satirical vision of the upper classes: they are no more human than the workers they despise — they are simply automatons of a different kind, programmed by convention and wealth.\n\nThe play's language is equally stylised. Yank speaks in a thick, ungrammatical working-class vernacular; the upper classes speak in a clipped, affected manner. These different registers of language embody different social positions and different relationships to power."
    }
  ],
  "quotes": [
    {
      "text": "I'm steel an' steam an' smoke an' de rest of it! It moves — speed — twenty-five knots a hour! Dat's me! I'm it!",
      "sig": "Yank's declaration of his identity before the crisis — he identifies completely with the ship's machinery, with speed and power and industrial might."
    },
    {
      "text": "Sure — animals! Dat's de right dope. What do dey tink I yam? Apes, dat's me!",
      "sig": "Yank's acceptance of the 'hairy ape' comparison after the crisis — he has internalised Mildred's contempt. His identity has been destroyed and he is trying to reconstruct it around the very label that was used to demean him."
    }
  ],
  "importantQuestions": [
    "Discuss The Hairy Ape as an Expressionist play.",
    "Analyse the theme of class and alienation in the play.",
    "Write a character sketch of Yank.",
    "How does Yank's identity change after his encounter with Mildred?",
    "What does the play suggest about the relationship between industrial capitalism and human dignity?",
    "Discuss the significance of the gorilla in the play."
  ],
  "rememberPoints": [
    "First performed 1922; one of O'Neill's early Expressionist plays.",
    "Expressionist drama — stylised staging, symbolic sets, distorted language.",
    "Yank — the stoker who identifies completely with the ship's machinery and industrial power.",
    "Mildred Douglas — the wealthy steel-owner's daughter whose contempt destroys Yank's self-understanding.",
    "'The filthy beast!' — Mildred's cry that begins Yank's crisis of identity.",
    "Fifth Avenue scene — the wealthy socialites as puppet-like automatons.",
    "The IWW — the radical labour union that rejects Yank as too violent.",
    "The gorilla — the only entity that 'accepts' Yank; Yank is killed when he opens its cage.",
    "Eugene O'Neill (1888-1953) — Nobel Prize for Literature 1936; the father of American drama."
  ]
});

addText({
  "id": "sun-also-rises",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Novel",
  "title": "The Sun Also Rises",
  "author": "Ernest Hemingway",
  "year": 1926,
  "summary": "The Sun Also Rises, published in 1926, was Ernest Hemingway's first major novel and the defining text of the Lost Generation. Set in the 1920s, it follows a group of American and British expatriates travelling from Paris to Pamplona, Spain, for the bullfighting festival.\n\nThe narrator is Jake Barnes, an American journalist living in Paris who was wounded in World War I in such a way as to leave him sexually impotent. He is in love with Lady Brett Ashley, a beautiful, promiscuous English woman who loves him in return but cannot commit to a relationship because of the nature of his injury. Jake's wound is both literal (the physical impotence) and metaphorical — it represents the damage done to a generation of men by the War.\n\nThe novel's characters include Robert Cohn (a Jewish-American writer in love with Brett), Bill Gorton (Jake's amiable friend), Michael Campbell (Brett's fiancé), and Pedro Romero (the young Spanish bullfighter with whom Brett has an affair during the Pamplona festival).\n\nThe novel's action culminates in Pamplona, where the fiesta atmosphere provides a backdrop for the emotional crises of the characters. Cohn fights with everyone because of his jealousy over Brett; Romero and Brett begin their affair; the group disintegrates. Jake, though damaged and unable to act as Brett's lover, remains the novel's moral centre — his knowledge of how to live well (fishing, good food, drink, watching bullfighting) provides the only positive values the novel offers.\n\nThe novel's epigraph — 'You are all a lost generation' (attributed to Gertrude Stein) — frames the story as a document of its time: the generation shaped by World War I, cut off from the traditional values that the War had destroyed, adrift in a world whose meaning they cannot reconstruct.",
  "themes": [
    {
      "title": "The Lost Generation — Post-War Disillusionment",
      "detail": "The Sun Also Rises is the defining novel of the Lost Generation — the generation of Americans who came of age during or just after World War I and who found that the War had destroyed the traditional values that had previously given life meaning.\n\nJake Barnes's wound is both literal and symbolic. His physical impotence represents the broader damage done to his generation by the War. He has been cut off from the possibility of a fully human life by the violence and arbitrariness of modern warfare. This wound is not a private tragedy but a representative one.\n\nThe characters' constant movement — Paris to Pamplona, Pamplona back to Paris — represents their inability to settle, to commit, to belong anywhere. They are expatriates in the most fundamental sense: exiled from a version of themselves and a set of values that no longer exist. Their drinking, their infidelities, their quarrels and reconciliations — all this is the behaviour of people who cannot find a stable framework of meaning.\n\nThe novel's title comes from Ecclesiastes: 'The sun also rises, and the sun goes down, and hastens to his place where he arose.' This biblical epigraph suggests the cyclical nature of experience — endless repetition without progress or meaning. The Lost Generation lives in this cycle: pleasure and pain, drinking and hangovers, love affairs that go nowhere."
    },
    {
      "title": "The Iceberg Theory — Style and Restraint",
      "detail": "The Sun Also Rises is the first full demonstration of what Hemingway called his 'iceberg theory' of fiction — the principle that the dignity of a story's movement comes from the writer's knowledge of what to leave out. If a writer knows what he is leaving out, the reader will feel the omitted material as strongly as if it had been stated.\n\nThe novel's surface — the dialogue, the descriptions of eating and drinking and travelling — is remarkably spare. Characters rarely describe their feelings directly; emotions are conveyed through action, through what is left unsaid, through the gaps in dialogue. Jake's love for Brett, his anguish at his inability to act on that love — none of this is stated explicitly. It is conveyed through what Jake notices, through the quality of his attention.\n\nThe bullfighting sequences are among the novel's most celebrated passages and the clearest demonstrations of the iceberg theory. Hemingway describes the bullfighting with precise technical knowledge — the movements of the matador, the quality of the bull — and through this precision conveys, without stating, the values that make bullfighting significant: courage, technical mastery, the willingness to confront danger and death with grace.\n\nThe iceberg theory means that the novel is also about what is not said: about the wound that is never explicitly described, about the love that is never consummated, about the values that are present by implication rather than by statement."
    }
  ],
  "quotes": [
    {
      "text": "Oh, Jake, we could have had such a damned good time together.",
      "sig": "Brett's final words to Jake — a statement of loss, of what might have been. The conditional tense ('could have had') acknowledges the impossibility."
    },
    {
      "text": "Isn't it pretty to think so?",
      "sig": "Jake's response to Brett — the novel's famous final line. 'Pretty' carries a double meaning: beautiful to imagine, but also naive and sentimental. Jake knows that the 'damned good time' they might have had is an illusion. Stoic, ironic, devastated."
    }
  ],
  "importantQuestions": [
    "Discuss The Sun Also Rises as a novel of the Lost Generation.",
    "Analyse the character of Jake Barnes.",
    "Discuss Hemingway's iceberg theory with reference to The Sun Also Rises.",
    "How does Hemingway present the theme of post-war disillusionment?",
    "Discuss the significance of the bullfighting sequences.",
    "Write a character sketch of Lady Brett Ashley."
  ],
  "rememberPoints": [
    "Published 1926 — Hemingway's first major novel.",
    "Set in 1920s Paris and Pamplona — the world of American expatriates in Europe.",
    "The Lost Generation — the epigraph attributed to Gertrude Stein.",
    "Jake Barnes — sexually impotent war veteran; narrator; in love with Brett but unable to act on it.",
    "Lady Brett Ashley — beautiful, promiscuous, independent; loves Jake but cannot commit to him.",
    "The iceberg theory — what is left out is felt as strongly as what is stated.",
    "The bullfighting — courage, technical mastery, confronting danger with grace; what the Lost Generation has lost.",
    "'Isn't it pretty to think so?' — the novel's famous final line; stoic, ironic, devastated.",
    "Ernest Hemingway (1899-1961) — Nobel Prize for Literature 1954."
  ]
});

addText({
  "id": "seize-the-day",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Novel",
  "title": "Seize the Day",
  "author": "Saul Bellow",
  "year": 1956,
  "summary": "Seize the Day is a short novel by Saul Bellow, published in 1956. It takes place over a single day in the life of Tommy Wilhelm — a failed salesman in his forties living in a New York hotel — and is widely regarded as one of Bellow's finest achievements: a concentrated, psychologically intense exploration of failure, suffering, and the possibility of redemption.\n\nTommy Wilhelm is a man in crisis: he has separated from his wife; he has lost his job; he is financially desperate; his elderly father, Dr. Adler, lives in the same hotel but refuses to help him financially or emotionally.\n\nThe novel's central relationship is between Tommy and his father Dr. Adler. Dr. Adler is a retired physician — successful, self-controlled, respected by the other hotel residents. He is deeply embarrassed by Tommy's failure and by Tommy's emotional neediness. Their relationship is one of the most painful father-son relationships in American literature.\n\nThe novel's other central relationship is between Tommy and Dr. Tamkin — a mysterious, possibly fraudulent financial advisor who convinces Tommy to invest his last money in commodities trading. Tamkin is a charlatan, a talker, a manipulator — but he also speaks profound truths about the human psyche. His distinction between the 'real soul' and the 'pretender soul' — the authentic self and the false self constructed for social survival — is the novel's central philosophical claim.\n\nThe novel ends with Tommy losing all his money when the commodities trade collapses. Wandering the streets, he finds himself carried by the crowd into a funeral chapel, where he weeps uncontrollably at the coffin of a stranger — weeping for himself, for his failures, for the life he has wasted. The weeping is his catharsis — 'the waters of his heart and soul came loose.'",
  "themes": [
    {
      "title": "Failure, the American Dream, and the Real Soul",
      "detail": "Seize the Day is a devastating portrait of a particular kind of American failure — the man who has not succeeded in the way that American culture demands success, and who is therefore seen (by himself and by others) as a failure as a human being.\n\nTommy Wilhelm's failure is multiple: professional, financial, and familial. These failures are presented not as the result of moral weakness but as the product of bad luck, bad choices, and above all the gap between Tommy's authentic self and the persona he has tried to construct for the American marketplace.\n\nDr. Tamkin's distinction between the 'real soul' and the 'pretender soul' is the novel's central intellectual framework. The pretender soul is the false self that human beings construct for social survival — the persona that performs success and confidence for the benefit of others. The real soul is the authentic self beneath this performance — needier, more confused, more emotional, more genuinely human. Tommy's tragedy is that his pretender soul is inadequate; his real soul keeps breaking through.\n\nThe American Dream — the promise of success available to all Americans — is both the context and the antagonist of the novel. Tommy has tried to live by the Dream; he has failed; and his failure has been compounded by the Dream's implicit verdict: if you have not succeeded, it is your own fault."
    },
    {
      "title": "The Funeral Ending and Catharsis",
      "detail": "The novel's ending — Tommy weeping at a stranger's funeral — is one of the most remarkable endings in American fiction. Tommy has wandered into a funeral chapel by accident, carried by the crowd, and finds himself sobbing over the coffin of a man he has never met.\n\nThe weeping is cathartic — 'the waters of his heart and soul came loose.' Tommy weeps for himself, for his failures, for the gap between the life he has lived and the life he wanted. The stranger's death becomes the occasion for his own grief, his own recognition of mortality and waste.\n\nBellow presents this catharsis ambiguously. Tommy is weeping in a funeral chapel for a stranger, surrounded by mourners who do not know him. His grief is real and profound — it is the most genuine thing he has felt all day. But it is also slightly absurd: the occasion for his catharsis is entirely accidental, entirely unconnected to his actual situation.\n\nThe novel's final image — Tommy sinking into the funeral crowd, weeping uncontrollably, reaching 'the consummation of his heart's ultimate need' — is both a moment of genuine spiritual release and a deeply ironic one. Tommy has found something — a depth of feeling, a confrontation with mortality — in the most unlikely of places. Whether this catharsis will change anything is left open."
    }
  ],
  "quotes": [
    {
      "text": "He was assigned to the suffering side of the world.",
      "sig": "The narrator's characterisation of Tommy — the sense that some people are simply more vulnerable to suffering than others, that suffering is not simply the product of failure but of a certain kind of sensitive, permeable selfhood."
    },
    {
      "text": "You're a grown man, you're a matured individual... I haven't got the money to lend you. You have to carry on.",
      "sig": "Dr. Adler's refusal to help Tommy — delivered in the coldest possible terms, dressed as reason and practicality. This refusal is the emotional climax of the novel's father-son relationship."
    }
  ],
  "importantQuestions": [
    "Discuss Seize the Day as a novel about failure and the American Dream.",
    "Analyse the relationship between Tommy Wilhelm and his father Dr. Adler.",
    "Discuss the significance of Dr. Tamkin's distinction between the 'real soul' and the 'pretender soul'.",
    "Write a character sketch of Tommy Wilhelm.",
    "Discuss the significance of the novel's ending — Tommy weeping at a stranger's funeral.",
    "How does Bellow present the theme of suffering in the novel?"
  ],
  "rememberPoints": [
    "Published 1956 — Bellow's fifth novel; widely regarded as one of his finest achievements.",
    "Takes place over a single day — concentrated, psychologically intense.",
    "Tommy Wilhelm — failed salesman in his forties; separated, broke, emotionally desperate.",
    "Dr. Adler — Tommy's father; successful, self-controlled, deeply embarrassed by Tommy's failure.",
    "Dr. Tamkin — mysterious financial advisor; charlatan but also profound observer of the human psyche.",
    "The 'real soul' and 'pretender soul' — Tamkin's distinction; authentic self vs. social performance.",
    "The commodities trading loss — Tommy's last money gone.",
    "The funeral ending — Tommy weeping at a stranger's coffin; catharsis, grief, possible beginning.",
    "Saul Bellow (1915-2005) — Nobel Prize for Literature 1976."
  ]
});

addText({
  "id": "iliad",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Epic Poem",
  "title": "Iliad",
  "author": "Homer",
  "year": 762,
  "summary": "The Iliad is an ancient Greek epic poem attributed to Homer, believed to have been composed in the 8th century BCE. It tells the story of a few weeks near the end of the ten-year Trojan War — specifically the events surrounding the wrath of Achilles, the greatest Greek warrior.\n\nThe poem opens with the declaration of its theme: 'Sing, goddess, the anger of Achilles son of Peleus.' Achilles has quarrelled with Agamemnon (the commander of the Greek forces) over a captive woman. Agamemnon has appropriated Achilles's war prize (Briseis), and Achilles in fury withdraws from the fighting. His withdrawal allows the Trojans, led by Hector (King Priam's son), to push the Greeks back to their ships.\n\nThe poem follows the consequences of Achilles's absence: many Greeks are killed; Patroclus, Achilles's closest friend, begs to be allowed to fight wearing Achilles's armour. Achilles agrees, but Patroclus is killed by Hector. Patroclus's death brings Achilles back to the war — not for Greek victory but for vengeance. He reconciles with Agamemnon, receives divine armour made by Hephaestus (described in the famous 'Shield of Achilles' passage), and returns to battle.\n\nThe poem's climax is Achilles's killing of Hector in single combat outside the walls of Troy. Achilles then dishonours Hector's body by dragging it around Patroclus's funeral pyre. The poem ends with the remarkable scene of Priam visiting Achilles's tent in secret, begging for the return of his son's body. Achilles is moved by pity and grief — he sees in Priam's grief a reflection of his own father's grief — and returns Hector's body. The poem ends with Hector's funeral.",
  "themes": [
    {
      "title": "Wrath, Honor, and the Costs of War",
      "detail": "The Iliad is a poem about wrath — specifically the wrath of Achilles and its devastating consequences. But it is also, and more profoundly, a poem about the costs of war: the death of young men, the grief of parents, the destruction of communities, and the ultimate futility of military glory.\n\nAchilles's wrath begins as a matter of honour (his war prize has been taken) but becomes something more consuming after Patroclus's death: it becomes grief transformed into rage, the need to punish the world for the loss of the person he loved most.\n\nBut the Iliad does not simply celebrate heroic wrath. It also shows its consequences: the deaths of countless warriors on both sides; the grief of the women left behind. Hector — the Trojans' greatest defender, a man fighting for his city and his family — is presented with as much dignity and sympathy as Achilles. His farewell to his wife Andromache and their son Astyanax is one of the most emotionally devastating passages in ancient literature.\n\nThe poem's moral complexity is most visible in the final book, when Priam comes to Achilles to beg for his son's body. Achilles — the most terrifying warrior in the poem — weeps with Priam, recognising their shared grief. Beyond the war's categories of Greek and Trojan, winner and loser, there is a shared human experience of loss and love."
    },
    {
      "title": "The Gods, Fate, and the Heroic Code",
      "detail": "The Iliad presents a world in which the gods are actively involved in human affairs — taking sides, interfering in battles, protecting their favourites. But even the gods cannot override fate: Achilles will die young; Troy will fall; these are fixed. The gods can influence the details but not the destiny.\n\nThe heroic code of the Iliad centres on honour (timé) — the social recognition that a warrior's deeds deserve. This is not internal moral virtue but external social recognition: honour is what others give you. Achilles's fury begins when his honour is violated by Agamemnon.\n\nBut the poem also shows the limitations of this heroic code. Achilles achieves the greatest glory (killing Hector) but at the greatest cost (Patroclus's death, his own impending death). Hector, the more domestically rooted hero (he has a wife and child; he is fighting for his city rather than for personal glory), is presented as more humanly complete than Achilles — but he dies.\n\nThe poem's gods are both majestic and somewhat comic — they quarrel among themselves, they are moved by personal preference and family loyalty rather than by justice. Zeus, the king of the gods, is bound by fate even while he presides over it."
    }
  ],
  "quotes": [
    {
      "text": "Sing, goddess, the anger of Achilles son of Peleus, / that brought countless ills upon the Achaeans.",
      "sig": "The epic's invocation — the first line of Western literature. The theme is announced immediately: anger (menis), its cause, and its consequences."
    },
    {
      "text": "As is the generation of leaves, so is that of humanity. / The wind scatters the leaves on the ground, but the live timber / burgeons with leaves again in the season of spring returning. / So one generation of men will grow while another dies.",
      "sig": "Glaukos's speech to Diomedes — one of the Iliad's most celebrated passages. The comparison of human generations to leaves is one of the oldest and most resonant similes in world literature."
    },
    {
      "text": "I put my lips to the hands of the man who killed my son.",
      "sig": "Priam's words to Achilles — the poem's most emotionally devastating moment. The father who kisses the hands of his son's killer: an act of extraordinary humility and love."
    }
  ],
  "importantQuestions": [
    "Discuss the theme of wrath and its consequences in the Iliad.",
    "Analyse the character of Achilles — is he a hero or a tragic figure?",
    "Discuss the character of Hector as a foil to Achilles.",
    "How does Homer present the relationship between gods and humans in the Iliad?",
    "Discuss the significance of the final book of the Iliad — Priam's visit to Achilles.",
    "What is the heroic code in the Iliad and what are its limitations?"
  ],
  "rememberPoints": [
    "Attributed to Homer — 8th century BCE.",
    "The Iliad and the Odyssey are the foundational texts of Western literature.",
    "The poem covers a few weeks near the end of the ten-year Trojan War.",
    "The central theme is the wrath (menis) of Achilles — announced in the first line.",
    "Patroclus's death brings Achilles back to war — grief transformed into fury.",
    "Hector — the Trojans' greatest defender; killed by Achilles; presented with dignity and sympathy.",
    "The Shield of Achilles — a famous ecphrasis (description of a work of art within the poem).",
    "The final book — Priam begs for Hector's body; Achilles weeps with him; they share grief.",
    "Fate (moira) — even the gods cannot override fate."
  ]
});

addText({
  "id": "agamemnon",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "Agamemnon",
  "author": "Aeschylus",
  "year": 458,
  "summary": "Agamemnon is the first play of Aeschylus's trilogy the Oresteia, produced in Athens in 458 BCE. It is the earliest surviving complete Greek tragedy and one of the greatest works of world drama.\n\nThe play tells the story of the return of Agamemnon, King of Argos, from Troy — and his murder by his wife Clytemnestra and her lover Aegisthus. A Watchman on the palace roof waits for the signal fire announcing the fall of Troy. When he announces the fall, his opening speech hints at dark things in the house: 'an ox has stepped on my tongue' (he dare not say what he knows).\n\nThe Chorus of Argive elders reflects on the causes of the war and on the moral law of Zeus — 'he who acts must suffer,' the law of retribution. Clytemnestra welcomes Agamemnon home with elaborate ceremony, laying a purple carpet for him to walk on — a gesture both of honour and of hubris (purple carpets were for the gods, not for men). Agamemnon's acceptance of this honour signals his fatal pride.\n\nCassandra, the Trojan prophetess brought as Agamemnon's captive, has a vision of the murders that have taken place in the house and are about to occur. She prophesies her own death and Agamemnon's, but the Chorus does not understand her. She goes into the palace knowingly to meet her death.\n\nFrom inside the palace, the audience hears Agamemnon's cries as he is killed. Clytemnestra emerges to justify the murder: she killed Agamemnon in revenge for his sacrifice of their daughter Iphigenia before the Trojan War. Aegisthus also justifies the killing as revenge for his family's suffering. The Chorus threatens revolt; the new rulers silence them. The play ends with the prophecy that Orestes (Agamemnon's son) will return to avenge his father.",
  "themes": [
    {
      "title": "Justice, Revenge, and the Cycle of Violence",
      "detail": "Agamemnon is the first act of a drama about the cycle of violence — the way in which each act of revenge creates the conditions for the next. The play is the beginning of a chain: Agamemnon sacrificed Iphigenia; Clytemnestra killed Agamemnon; Orestes will kill Clytemnestra. Each killing is both a crime and a justice — and neither characterisation is adequate on its own.\n\nThe moral law that the Chorus identifies — 'he who acts must suffer' (pasei pathein) — is not simply the law of revenge but the law of consequence: actions have consequences, and the consequences fall on the agent. This law is both a moral law (justice demands that wrongdoers suffer) and a tragic law (suffering falls on the innocent as well as the guilty).\n\nClytemnestra's justification for killing Agamemnon is both comprehensible and horrifying. Agamemnon sacrificed their daughter Iphigenia — this was a real crime. But her method of revenge — adultery, deception, murder — is also a crime. The play does not allow a simple moral verdict.\n\nThe purple carpet scene is the play's central visual image of hubris — the pride that leads to destruction. Clytemnestra's cunning rhetoric persuades Agamemnon to walk on what belongs to the gods. His acceptance of the divine honour is both a symptom and a cause of his destruction."
    },
    {
      "title": "Clytemnestra — The Play's True Protagonist",
      "detail": "Although the play is named for Agamemnon, its true protagonist is Clytemnestra — one of the most powerful and most fully realised female figures in ancient drama. She is brilliant, ruthless, and self-justifying — a woman who has taken power in a man's world and who uses that power with terrifying effectiveness.\n\nClytemnestra's control of the play's language is remarkable. She greets Agamemnon with a speech of elaborate courtesy that is also a subtle act of domination — she makes him walk on the purple carpet against his better judgment. She addresses the Chorus with a cool rationality that constantly exceeds theirs.\n\nHer motives are genuinely complex: she has genuine grief for Iphigenia; she has genuine anger at Agamemnon's betrayal (bringing home Cassandra); she has political ambitions; she has love for Aegisthus. These are not simple, unmixed motivations but the complex mixture of love, grief, ambition, and resentment that constitutes a real human psychology.\n\nClytemnestra is one of ancient drama's great transgressor figures — a woman who has violated the social order by taking a lover, by assuming political power, and by killing her husband. The play presents her transgression with full dramatic force and without simple condemnation."
    }
  ],
  "quotes": [
    {
      "text": "He who acts must suffer — this is ancient wisdom.",
      "sig": "The Chorus's statement of the play's central moral law — pasei pathein. Every act has consequences; suffering falls on the one who acts. This law drives the cycle of revenge that spans the Oresteia."
    },
    {
      "text": "Zeus, whoever Zeus may be — if that name pleases him — by that name I call on him.",
      "sig": "The Chorus's uncertain prayer — even the god's name is uncertain. This theological uncertainty is characteristic of Aeschylean tragedy."
    }
  ],
  "importantQuestions": [
    "Discuss Agamemnon as the first play of the Oresteia trilogy.",
    "Analyse the theme of justice and revenge in Agamemnon.",
    "Discuss the character of Clytemnestra as the play's protagonist.",
    "What is the significance of the purple carpet scene?",
    "Discuss the role of the Chorus in Agamemnon.",
    "How does Aeschylus present the theme of hubris in the play?"
  ],
  "rememberPoints": [
    "Performed 458 BCE in Athens — the earliest surviving complete Greek tragedy.",
    "The first play of the Oresteia trilogy — followed by The Libation Bearers and The Eumenides.",
    "The purple carpet scene — Agamemnon's acceptance of divine honour; hubris leading to destruction.",
    "Clytemnestra — the play's true protagonist; brilliant, ruthless, complex.",
    "Cassandra — the prophetess who sees the future but is not believed; goes to her death with full knowledge.",
    "'He who acts must suffer' — pasei pathein; the law of consequence driving the cycle of revenge.",
    "Aeschylus (c. 525-456 BCE) — the father of tragedy; introduced the second actor, enabling dialogue.",
    "The Oresteia ends with the establishment of the Athenian jury system — justice replacing personal revenge."
  ]
});

addText({
  "id": "medea",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "Medea",
  "author": "Euripides",
  "year": 431,
  "summary": "Medea is a tragedy by Euripides, first performed in Athens in 431 BCE. It tells the story of Medea, a foreign princess and powerful sorceress who, having used her magic to help Jason win the Golden Fleece, is abandoned by him when he decides to make a politically advantageous marriage to the princess of Corinth.\n\nThe play opens with Medea in Corinth, weeping and refusing food after Jason's abandonment. Her nurse and the Chorus of Corinthian women fear what she might do — she is a formidable woman, capable of terrible things. Creon, the King of Corinth, arrives to banish Medea and her children from Corinth, fearing her power. Medea begs for one day's grace, which Creon reluctantly grants.\n\nIn that single day, Medea carries out her revenge. She sends gifts to the new bride — a robe and crown poisoned with magic — which kill both the princess and Creon when they touch them. Then, in the play's most shocking act, she kills her own children — the children she has borne Jason — to deny him the continuation of his bloodline and to inflict the deepest possible wound.\n\nThe play ends with Medea escaping in a chariot drawn by dragons (given to her by her grandfather Helios, the sun god), holding the bodies of her children, while Jason rages below. She will go to Athens, under the protection of King Aegeus.\n\nMedea is one of the most disturbing and most morally complex plays in the ancient canon. Its protagonist is simultaneously a victim of male betrayal and a perpetrator of infanticide — a woman with genuine grievances who uses those grievances to justify an act of monstrous violence.",
  "themes": [
    {
      "title": "Betrayal, Revenge, and the Question of Justice",
      "detail": "Medea is a play about the relationship between betrayal and revenge — and about how far revenge, even when justified by genuine betrayal, can legitimately go. Jason's betrayal of Medea is genuine and severe: she gave up everything for him (her homeland, her family, her social identity); she used her magic to help him achieve his goals; she bore him children. His abandonment for a more advantageous marriage is a profound breach of faith.\n\nMedea's first act of revenge — the poisoned gifts that kill the princess and Creon — is extreme but comprehensible within the framework of Greek ideas about justice. Her enemies have harmed her; she harms them in return.\n\nThe killing of her children is something else entirely. It is not a symmetrical revenge — Jason has not harmed the children. The infanticide is an act of monstrous excess. Medea knows this: she debates the act within herself, weeping, before she carries it out. The play shows her as fully conscious of the horror of what she is doing.\n\nEuripides's moral argument is complex. He does not simply condemn Medea — her grievances are real, and Jason is presented as cold and calculating. But he also does not endorse her revenge — the infanticide is presented as a transgression beyond any possible justification."
    },
    {
      "title": "Medea as Outsider — Gender, Race, and Social Exclusion",
      "detail": "Medea's situation at the beginning of the play is one of total social isolation. She is a foreigner (from Colchis, on the Black Sea) in a Greek city; she has no family or social network in Corinth; she has given up everything to follow Jason and is now being cast aside.\n\nHer foreignness is crucial to the play's social dynamics. She is a barbarian in a Greek city, dependent entirely on Jason's social standing for her own social existence. When Jason abandons her, she has literally nowhere to go — until Aegeus offers her refuge.\n\nThe Chorus of Corinthian women is somewhat sympathetic to Medea — they understand her grievance — but their sympathy has limits. They cannot endorse the infanticide; at that point, they cease to be her advocates.\n\nThe play can be read as a critique of the social position of women in ancient Greece — utterly dependent on their husbands, with no legal standing of their own, unable to protect themselves from exactly the kind of abandonment Jason inflicts. Medea's monstrousness is partly the product of her social situation: she has no legitimate means of redress, no legal recourse, no social support."
    }
  ],
  "quotes": [
    {
      "text": "Of all things which are living and can form a judgment / we women are the most unfortunate creatures.",
      "sig": "Medea's speech to the Chorus on the position of women in marriage — they must submit to a stranger (their husband), with no means of knowing whether they have chosen well. A feminist avant-la-lettre moment in ancient drama."
    },
    {
      "text": "Do not weep; do not try to stop me. / I know my children must die... This must be done.",
      "sig": "Medea's resolution to kill her children — she debates with herself, she weeps, she feels the full horror of what she is about to do. But she does it anyway."
    }
  ],
  "importantQuestions": [
    "Discuss Medea as a play about betrayal and revenge.",
    "Analyse the character of Medea — is she sympathetic, monstrous, or both?",
    "Discuss the significance of Medea's foreignness in the play.",
    "How does Euripides present the theme of justice in Medea?",
    "Discuss the role of the Chorus in Medea.",
    "Is Medea's infanticide understandable or simply monstrous? Discuss."
  ],
  "rememberPoints": [
    "First performed 431 BCE in Athens — Euripides's most celebrated and most controversial play.",
    "Medea is a foreign princess from Colchis — her outsider status is crucial to the play's social dynamics.",
    "Jason abandons Medea to marry the princess of Corinth — a politically advantageous match.",
    "The poisoned gifts — the robe and crown that kill the princess and Creon.",
    "The infanticide — Medea kills her own children to deny Jason his bloodline; the play's most shocking act.",
    "Medea escapes in a dragon chariot — she is not punished; justice is not served.",
    "The play can be read as a critique of women's social position in ancient Greece.",
    "Euripides (c. 480-406 BCE) — the most psychologically realistic of the three great Greek tragedians."
  ]
});

addText({
  "id": "the-frogs",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "The Frogs",
  "author": "Aristophanes",
  "year": 405,
  "summary": "The Frogs is a comedy by Aristophanes, performed in Athens in 405 BCE — just after the deaths of the two great tragic dramatists Sophocles and Euripides. It is one of the best-preserved and most celebrated of Aristophanes's eleven surviving comedies.\n\nThe premise: the god Dionysus (patron of theatre) is so distressed by the poor quality of the tragic poets still alive in Athens that he decides to go to the Underworld to bring back Euripides, his favourite tragic poet. He goes disguised as Hercules, accompanied by his slave Xanthias.\n\nThe comedy of the play's first half comes from Dionysus's cowardice and incompetence as he attempts to impersonate Hercules — he is alternately terrified and boastful, constantly swapping identities with his slave when the disguise becomes dangerous. The title refers to the chorus of frogs who sing 'Brekekekex koax koax' at the crossing of the Styx — one of the most famous comic choruses in ancient drama.\n\nIn the Underworld, Dionysus discovers that Euripides (recently arrived after his death) is challenging Aeschylus (who has held the seat of honour as the greatest tragedian) for the throne of tragedy. Dionysus must adjudicate the contest between them. The second half of the play is a literary critical debate — the Agon — in which Euripides and Aeschylus argue for the superiority of their respective dramatic styles.\n\nAeschylus argues that tragedy should be morally uplifting and should present noble heroes; Euripides argues that tragedy should be realistic and present ordinary people and their problems honestly. In the end, Dionysus decides to bring back Aeschylus rather than Euripides, because Athens needs the moral seriousness and civic commitment that Aeschylus represents.",
  "themes": [
    {
      "title": "Comedy, Criticism, and the Purpose of Art",
      "detail": "The Frogs is unique among ancient comedies in being a sustained meditation on the nature and purpose of tragic art. Aristophanes — himself a comic playwright — is making serious arguments about what art is for, using the comic frame of the Underworld contest.\n\nThe debate between Aeschylus and Euripides is both parody and genuine literary criticism. Aeschylus's style is parodied as grandiloquent and obscure. Euripides's style is parodied as trivialising and demoralising — he brings kings on stage dressed in rags, has nurses and old women speaking obscenely, and has corrupted Athenian morals with clever sophistry.\n\nBut behind the parody, Aristophanes is making genuine claims. His preference for Aeschylus is a preference for a particular vision of art's social function: art should make men better citizens, should inspire them with noble examples, should sustain the civic virtues that enable a city to survive. Euripides's realism, however dramatically sophisticated, is socially corrosive — it teaches clever rhetoric without moral substance.\n\nThe play is also a meditation on Athens's political crisis — written in 405 BCE, the year before Athens's final defeat in the Peloponnesian War. The question of which poet to bring back from the dead is a question about what kind of city Athens can be."
    }
  ],
  "quotes": [
    {
      "text": "Brekekekex koax koax.",
      "sig": "The chorus of frogs — the most famous comic chorus in ancient drama. The frogs' song at the crossing of the Styx is both comic and slightly unnerving — it is the sound of the underworld."
    },
    {
      "text": "A poet should conceal what is wicked and not bring it forward and not instruct in it, but teach what is noble.",
      "sig": "Aeschylus's argument for the moral purpose of art — the poet should be a teacher of civic virtue. This is Aristophanes's view of what art should do, expressed through the character of the older poet."
    }
  ],
  "importantQuestions": [
    "Discuss The Frogs as a comedy about the nature and purpose of art.",
    "Compare the positions of Aeschylus and Euripides in the Agon. Which does Aristophanes prefer?",
    "How does Aristophanes use comedy to make serious points about art and society?",
    "Discuss the character of Dionysus in The Frogs.",
    "What does The Frogs suggest about the relationship between art and civic life?"
  ],
  "rememberPoints": [
    "Performed 405 BCE in Athens — the year before Athens's final defeat in the Peloponnesian War.",
    "The only ancient comedy to win a second performance at the festival.",
    "Premise: Dionysus goes to the Underworld to bring back Euripides (recently dead).",
    "The chorus of frogs — 'Brekekekex koax koax' — one of the most famous comic choruses in ancient drama.",
    "The Agon: Euripides and Aeschylus debate the superiority of their dramatic styles.",
    "Dionysus chooses Aeschylus over Euripides — preferring moral seriousness over clever realism.",
    "Aristophanes (c. 446-386 BCE) — the greatest comic playwright of ancient Athens."
  ]
});

addText({
  "id": "hippolytus",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "Hippolytus (Phaedra)",
  "author": "Seneca",
  "year": 54,
  "summary": "Seneca's Hippolytus (also known as Phaedra) is a tragedy written in the mid-first century CE. It retells the myth of Phaedra's fatal passion for her stepson Hippolytus — a myth also treated by Euripides in 428 BCE. Seneca's version is darker, more rhetorically intense, and more interested in the psychology of passion and guilt.\n\nPhaedra, wife of Theseus, has conceived an unnatural passion for Hippolytus, her stepson, who is devoted to the goddess Diana and to chastity. Phaedra's passion is presented as a curse inherited through her mother Pasiphae (who loved a bull) — a hereditary doom. In Seneca's version, Phaedra openly declares her passion to Hippolytus, who is horrified and rejects her with passionate rhetoric.\n\nPhaedra, in revenge for the rejection, accuses Hippolytus to Theseus (who has returned from the Underworld) of attempted rape. Theseus, believing the accusation, calls on Neptune (who has granted him three wishes) to punish Hippolytus. Neptune sends a bull from the sea that frightens Hippolytus's horses; Hippolytus is dragged to his death.\n\nWhen his dismembered body is brought back, Phaedra confesses the truth to Theseus and kills herself. Theseus is left with the knowledge that his curse has killed his innocent son.\n\nSeneca's play is distinguished from Euripides's version by its rhetorical intensity, its interest in Stoic philosophy (the dangers of passion and the importance of reason), and its graphic treatment of violence. Seneca's influence on Renaissance tragedy — especially on Elizabethan revenge tragedy — was enormous.",
  "themes": [
    {
      "title": "Passion, Reason, and Stoic Philosophy",
      "detail": "Seneca was a Stoic philosopher as well as a dramatist, and his tragedies are deeply shaped by Stoic ideas about the relationship between passion and reason. The central Stoic argument is that the passions — love, anger, fear, grief — are not simply emotions but cognitive errors, false judgments about what is truly good or bad. The wise man is governed by reason, not by passion.\n\nPhaedra embodies this Stoic diagnosis. She knows that her passion for Hippolytus is wrong — morally, legally, socially. She articulates this knowledge clearly: she struggles against the passion, she tries to resist it. But the passion is too strong. She is enslaved by it. In Stoic terms, she has allowed a false judgment to overwhelm the true one.\n\nHippolytus represents the opposite extreme — the man who has rejected passion entirely in favour of a life of chastity and rational virtue. But the play suggests that this rejection is also a form of imbalance. Hippolytus's absolute rejection of love makes him cold and somewhat inhuman; his priggish virtue provokes Phaedra's passion as much as it resists it.\n\nThe play's tragedy is that neither extreme — Phaedra's enslavement to passion, Hippolytus's rejection of it — leads to genuine human flourishing. Seneca's implicit Stoic argument is for the mean: the life governed by reason but not devoid of human feeling."
    },
    {
      "title": "Guilt, False Accusation, and the Consequences of Untruth",
      "detail": "One of the play's central moral themes is the catastrophic consequence of Phaedra's false accusation against Hippolytus. Her lie — that Hippolytus attempted to rape her — is both comprehensible and monstrous: comprehensible because she is acting from the wounded pride of rejection, monstrous because it leads directly to the death of an innocent person.\n\nTheseus's response to the accusation reveals the play's other great moral theme: the danger of acting in passionate anger without seeking the truth. Theseus does not investigate; he does not hear Hippolytus's defence; he acts instantly and violently. His passion (rage at his son's apparent betrayal) mirrors Phaedra's passion (love transformed into revenge). Both passions lead to disaster.\n\nThe play's ending — Phaedra's confession and suicide, Theseus's grief and guilt — stages the belated recognition that characterises Greek and Roman tragedy. The truth arrives too late. Hippolytus is already dead.\n\nSeneca's treatment is characteristically intense and rhetorical. The great speeches of accusation, lamentation, and confession are among the most elaborate and passionate in Roman drama. Seneca's influence on Renaissance tragedy — on Elizabethan revenge drama — was enormous: his rhetoric of passion, his graphic violence, and his intense psychological focus all became models for later dramatists."
    }
  ],
  "quotes": [
    {
      "text": "What madness is this? What fury drives me on? / Even in sin I know the face of virtue.",
      "sig": "Phaedra's statement of her own self-knowledge — she knows her passion is wrong, but she cannot resist it. This is the Stoic diagnosis of passion as cognitive error: she sees the truth but cannot act on it."
    },
    {
      "text": "Theseus, you are the innocent cause of your son's death.",
      "sig": "Phaedra's confession — she reveals to Theseus that he has killed his innocent son on the basis of her lie. The recognition arrives too late."
    }
  ],
  "importantQuestions": [
    "Discuss Seneca's Hippolytus as a Stoic tragedy.",
    "Analyse the theme of passion versus reason in the play.",
    "How does Seneca's treatment of the Phaedra myth differ from Euripides's?",
    "Discuss the theme of false accusation and its consequences in the play.",
    "Write a character sketch of Phaedra.",
    "Discuss Seneca's influence on Renaissance and Elizabethan tragedy."
  ],
  "rememberPoints": [
    "Written c. 50-54 CE — Seneca was a Roman Stoic philosopher and dramatist.",
    "Retells the myth also treated by Euripides in his Hippolytus (428 BCE).",
    "Phaedra's passion for Hippolytus — a hereditary curse through her mother Pasiphae.",
    "Hippolytus devoted to Diana and chastity — rejects Phaedra's declaration of love.",
    "Phaedra falsely accuses Hippolytus to Theseus — Theseus invokes Neptune's curse.",
    "Hippolytus dragged to death by his horses — bull from the sea sent by Neptune.",
    "Phaedra confesses and kills herself — Theseus left with knowledge of his role in his son's death.",
    "Seneca's Stoic philosophy: passion as cognitive error; reason as the proper guide of life.",
    "Seneca's influence on Renaissance tragedy — Elizabethan revenge drama drew heavily on his models.",
    "Seneca (c. 4 BCE - 65 CE) — Roman philosopher, dramatist, statesman; tutor to Nero."
  ]
});

addText({
  "id": "culture-and-imperialism",
  "paper": "241115",
  "paperTitle": "Literary Criticism",
  "type": "Critical Work",
  "title": "Culture and Imperialism",
  "author": "Edward Said",
  "year": 1993,
  "summary": "Culture and Imperialism (1993) is Edward Said's most sustained work of postcolonial literary and cultural criticism, following his earlier and more famous Orientalism (1978). Where Orientalism focused on how Western scholarship constructed the Middle East as an object of knowledge and domination, Culture and Imperialism extends this analysis to the relationship between Western literature — specifically the novel — and the history of European empire.\n\nSaid's central argument is that the great texts of 19th and early 20th century European literature — Jane Austen's Mansfield Park, Dickens's novels, Conrad's Heart of Darkness, Kipling's Kim — are not merely cultural products that happened to exist during the age of empire; they are works structurally shaped by imperial assumptions that, in turn, helped shape the cultural attitudes that made empire possible.\n\nSaid reads Jane Austen's Mansfield Park with particular attention. The Bertram family's wealth and social position depend on their plantation in Antigua — but this plantation is mentioned only in passing, never examined, never questioned. This silence is structural: the novel's entire social world is sustained by a colonial economy that the novel refuses to look at directly.\n\nSaid also develops his concept of 'contrapuntal reading' — a method of reading Western texts against the grain, attending not only to what they say but to what they silence, exclude, or marginalise. A contrapuntal reading of Mansfield Park hears both the dominant theme (the English country house, the social comedy) and the suppressed theme (the colonial economy that makes the country house possible).\n\nThe book's second major argument concerns the relationship between culture and resistance. Colonised peoples did not simply absorb Western cultural values passively — they engaged with them, contested them, and used the tools of Western culture (the novel, the epic, the lyric poem) to assert their own identities and claim their own histories.",
  "themes": [
    {
      "title": "Culture and Empire — The Novel as Colonial Document",
      "detail": "Said's most radical claim in Culture and Imperialism is that the great novels of the 19th century are works structurally shaped by imperial assumptions. They do not simply reflect empire passively; they actively participate in constructing the cultural attitudes that made empire possible.\n\nThe argument is not that the great novelists were conscious propagandists for empire. Jane Austen was not writing a defence of the slave trade when she wrote Mansfield Park. But she was writing within a cultural framework in which the colonial economy was simply assumed — taken for granted, built into the social world she described without being noticed or questioned. The Antigua plantation is the foundation of the Bertrams' social world; but it is not part of the novel's moral or social analysis.\n\nSaid's point is that this silence is not accidental or innocent. It reflects the degree to which empire had been normalised in early 19th-century British culture — so thoroughly absorbed into the social fabric that it required no justification, no attention, no moral examination.\n\nConrad's Heart of Darkness is another of Said's key texts. He acknowledges the novel's anti-colonial intent — Marlow's story is clearly a critique of Belgian colonial brutality. But he also argues, following Chinua Achebe, that Conrad's narrative reproduces colonial attitudes in its treatment of Africa and Africans. The anti-colonial critique is conducted from within a colonial epistemological framework."
    },
    {
      "title": "Contrapuntal Reading and the Recovery of Silenced Voices",
      "detail": "Said's methodological contribution in Culture and Imperialism is the concept of 'contrapuntal reading' — a way of reading Western texts that attends not only to their dominant themes but to what they exclude, silence, or marginalise. The metaphor is musical: a counterpoint is a melody that runs beneath and against the main melody, sometimes harmonising with it, sometimes contradicting it.\n\nA contrapuntal reading of Mansfield Park, for example, would hear not only the dominant melody (the social comedy of the English country house, the moral education of Fanny Price) but the suppressed counterpoint (the Antigua plantation, the colonial economy, the enslaved labour that makes the English social world possible). These two themes are in the novel simultaneously: the dominant one is what the novel is about, the suppressed one is what makes the novel possible.\n\nContrapuntal reading is also a method for reading colonial literature together with anti-colonial responses. Said argues that Kipling's Kim should be read alongside Indian nationalist writing that was happening simultaneously; that Conrad's Heart of Darkness should be read alongside Chinua Achebe's Things Fall Apart. Reading these texts together produces a richer and more honest account of the cultural history of empire.\n\nThe concept of contrapuntal reading has been enormously influential in postcolonial studies, providing a methodological framework for the recovery of silenced voices and suppressed histories from within the archive of Western cultural production."
    }
  ],
  "quotes": [
    {
      "text": "Contrapuntal reading... means reading a text with an understanding of what is involved when an author shows, for instance, that a colonial sugar plantation is seen as important to the process of maintaining a particular style of life in England.",
      "sig": "Said's definition of contrapuntal reading — attending to what is present in a text and to what is absent, to the dominant theme and to the suppressed counterpoint. Applied to Mansfield Park, it means hearing the Antigua plantation beneath the English country house."
    }
  ],
  "importantQuestions": [
    "Explain Said's concept of 'contrapuntal reading' with examples.",
    "Discuss Said's reading of Jane Austen's Mansfield Park in Culture and Imperialism.",
    "How does Said argue that Western literature is complicit in imperial ideology?",
    "Discuss Said's argument about culture and resistance in anti-colonial writing.",
    "Compare Said's approach with Arnold's or Eliot's — what are the major differences?",
    "Write a short note on Edward Said as a literary critic."
  ],
  "rememberPoints": [
    "Published 1993 — Said's most sustained work of postcolonial literary criticism.",
    "Follows Orientalism (1978) — extends its analysis from scholarship to literature.",
    "Central argument: the great European novels are structurally shaped by imperial assumptions.",
    "Key texts discussed: Mansfield Park (Austen), Heart of Darkness (Conrad), Kim (Kipling).",
    "'Contrapuntal reading' — attending to the dominant theme and the suppressed counterpoint simultaneously.",
    "The Antigua plantation in Mansfield Park — the colonial economy that the novel refuses to examine.",
    "Anti-colonial writers discussed: C.L.R. James, Chinua Achebe, Frantz Fanon, Aimé Césaire.",
    "Edward Said (1935-2003) — Palestinian-American scholar; the founding figure of postcolonial studies."
  ]
});

addText({
  "id": "rise-of-english",
  "paper": "241115",
  "paperTitle": "Literary Criticism",
  "type": "Critical Work",
  "title": "The Rise of English (from Literary Theory: An Introduction)",
  "author": "Terry Eagleton",
  "year": 1983,
  "summary": "'The Rise of English' is the opening chapter of Terry Eagleton's Literary Theory: An Introduction (1983), one of the most widely read works of literary theory in the English-speaking world. Eagleton is a Marxist literary critic, and in this chapter he offers a historical and ideological account of how 'English literature' as an academic discipline came to be established — and, crucially, what social and ideological functions it served.\n\nEagleton's central argument is that the study of English literature was not simply a natural academic development — an inevitable recognition of the cultural value of great literary texts. It was, rather, a deliberate ideological project, developed in response to specific historical circumstances: the decline of religion as a source of social cohesion and moral authority, and the rise of industrial capitalism with its associated social tensions and class conflicts.\n\nThe argument proceeds historically. In the mid-19th century, the Church of England was losing its hold on the working class. Religion had served as a powerful instrument of social control — teaching the poor to accept their lot, inculcating values of humility and deference. As religious authority declined, something else was needed to fill the ideological gap. Matthew Arnold provided the theoretical framework: he argued that culture — and specifically literature — could replace religion as a source of moral and spiritual values.\n\nEagleton traces how English literature was established as a university discipline in the late 19th and early 20th centuries, largely through the efforts of critics like F.R. Leavis and the Cambridge English school. He argues that the study of English literature served specific ideological functions: it created a sense of national cultural identity; it provided a common cultural heritage that could bridge class divisions; it inculcated liberal humanist values that were presented as universal but were actually the values of a specific class at a specific historical moment.\n\nThe chapter's conclusion is that literary criticism — and the study of literature in general — is never ideologically neutral. It always serves specific social interests, promotes specific values, and marginalises others. Eagleton's project is not to abandon literary criticism but to make its ideological dimensions visible.",
  "themes": [
    {
      "title": "Literature as Ideology — The Social Function of English Studies",
      "detail": "Eagleton's most provocative claim in 'The Rise of English' is that the academic study of literature is not a neutral intellectual activity but an ideological practice — one that serves specific social interests and promotes specific values.\n\nThe historical argument is precise. In Victorian Britain, as industrialisation transformed social relations and religion lost its hold on the working class, the ruling class needed new mechanisms of social cohesion and moral control. Matthew Arnold provided the theoretical justification: culture could perform the social function that religion had previously performed.\n\nEnglish literature as a discipline was particularly well-suited to this ideological function. Unlike the natural sciences or philosophy, literature could be presented as a vehicle for universally accessible moral and spiritual values. 'The best that has been thought and said' could be presented as the cultural heritage of all English people, regardless of class — a common patrimony that transcended class divisions even as it reinforced the cultural authority of those who defined what counted as 'the best.'\n\nEagleton also notes that English literature was first established as a serious academic subject not at Oxford or Cambridge but in the new mechanics' institutes and working-men's colleges that educated the working class. English literature was, from the beginning, an education for those who did not have access to the classical education of the ruling class. This origin shapes the discipline's ideological character: it was designed to civilise the working class, to give them a stake in the national culture."
    },
    {
      "title": "Eagleton's Marxist Critique and the Future of Literary Theory",
      "detail": "Eagleton's chapter is written from a Marxist perspective — one that sees cultural institutions not as neutral or universal but as part of the superstructure through which dominant classes maintain their ideological hegemony. This Marxist analysis does not simply dismiss literature or literary criticism as worthless; rather, it insists that literary criticism must become conscious of its own social position and ideological commitments.\n\nThe critique of liberal humanism — the ideology that underlies most academic literary criticism — is central to Eagleton's argument. Liberal humanism presents the values of great literature (sensitivity, individuality, moral complexity, the appreciation of beauty) as universal human values — available to all, transcending class and history. Eagleton argues that these are not universal human values but the particular values of a specific historical class (the bourgeoisie) — values presented as universal in order to naturalise and legitimate bourgeois hegemony.\n\nThe chapter's conclusion is not a call to abandon literary criticism but to transform it — to develop a literary criticism that is aware of its own ideological position, that reads texts not only for their aesthetic values but for their ideological content and their social functions.\n\nEagleton's position connects literary criticism to politics in a direct and explicit way that many literary critics find uncomfortable. His argument is that there is no politically neutral literary criticism — every critical practice, whether it knows it or not, serves specific social interests. The choice is not between political and non-political criticism but between criticism that is conscious of its politics and criticism that is not."
    }
  ],
  "quotes": [
    {
      "text": "Literature was the new religion, the spiritual complement to the order of industrial capitalism.",
      "sig": "Eagleton's characterisation of the ideological function of English literature in the 19th century — it replaced religion as a source of moral authority and social cohesion."
    },
    {
      "text": "The study of English was an ideology — a set of beliefs and practices that served the ruling class's need for social cohesion and cultural authority.",
      "sig": "Eagleton's central claim — the academic study of English literature is not a neutral intellectual practice but an ideological one, serving specific social interests."
    }
  ],
  "importantQuestions": [
    "Explain Eagleton's argument about the ideological function of English literature in 'The Rise of English'.",
    "How does Eagleton connect the rise of English studies to the decline of religion?",
    "Discuss Eagleton's critique of liberal humanism in literary criticism.",
    "Compare Eagleton's approach to literary criticism with Arnold's.",
    "What does Eagleton mean when he says that literary criticism is always ideological?",
    "Write a short note on Terry Eagleton as a literary critic."
  ],
  "rememberPoints": [
    "Published 1983 as the opening chapter of Literary Theory: An Introduction.",
    "Terry Eagleton — Marxist literary critic; one of the most influential critics of the 20th century.",
    "Central argument: English literature as an academic discipline serves an ideological function.",
    "Historical argument: literature replaced religion as a source of social cohesion in Victorian Britain.",
    "Arnold's role: he provided the theoretical justification for literature as a substitute for religion.",
    "English literature was first established in mechanics' institutes and working-men's colleges — education for the working class.",
    "Liberal humanism — the dominant ideology of academic literary criticism — presents bourgeois values as universal.",
    "Eagleton's Marxist critique: there is no politically neutral literary criticism.",
    "Literary Theory: An Introduction remains one of the most widely read works of literary theory in English."
  ]
});

addText({
  "id": "the-outsider",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Novel",
  "title": "The Outsider (The Stranger)",
  "author": "Albert Camus",
  "year": 1942,
  "summary": "The Outsider (L'Etranger in French; also translated as The Stranger) was published in 1942 by Albert Camus. It is one of the defining texts of 20th-century existentialism and absurdist philosophy.\n\nThe novel is narrated by Meursault, a French Algerian office worker living in Algiers. It is divided into two parts. The first part begins with the novel's famous opening: 'Mother died today. Or maybe yesterday; I can't be sure.' Meursault attends his mother's funeral, shows no visible grief, returns to Algiers, and immediately resumes his ordinary life — going to the beach, meeting his girlfriend Marie, watching a comedy film. His emotional detachment from everything is the novel's central characteristic.\n\nMeursault becomes involved with Raymond Sintès, a neighbour with a violent streak. Later, at the beach with Raymond and others, Meursault encounters an Arab man in an altercation. Later that day, alone on the beach, he encounters the Arab again. In an apparently motiveless act — 'because of the sun,' he will later say — Meursault shoots the Arab, then shoots him four more times.\n\nThe second part covers Meursault's trial. The prosecution builds its case not primarily around the crime itself but around Meursault's character — his failure to grieve at his mother's funeral, his attendance at a comedy film the next day, his apparent indifference to everything. He is convicted and sentenced to death, not because he is clearly guilty of premeditated murder but because he is morally alien to the values of the society judging him.\n\nIn his cell, Meursault is visited by a chaplain who tries to convince him to accept God and find consolation in religion. Meursault's fierce refusal is the novel's philosophical climax. He ends by opening himself to the 'gentle indifference of the world' — accepting the absurd with clarity and even with a kind of joy.",
  "themes": [
    {
      "title": "The Absurd and the Indifferent Universe",
      "detail": "The Outsider is the fictional embodiment of Camus's philosophy of the absurd, which he developed simultaneously in his essay The Myth of Sisyphus (1942). The absurd arises from the collision between the human desire for meaning and the universe's fundamental silence and indifference.\n\nMeursault is a man who has come to terms with the absurd by accepting the world on its own terms — as meaningless, purposeless, and indifferent. He does not mourn his mother because he accepts death as a natural fact, not as a tragedy requiring grief. He does not pretend to believe in God because he accepts the silence of the universe.\n\nThis acceptance of the absurd makes Meursault authentic but also makes him terrifying to the society around him. The society that puts him on trial is organised around shared fictions — the fiction that death is tragic, that grief is mandatory, that God gives life meaning. Meursault's refusal to participate in these fictions marks him as an outsider — an alien, a stranger.\n\nThe novel's title captures this quality: Meursault is l'étranger (also 'stranger,' 'foreigner,' 'alien') — not because he is a criminal but because he cannot perform the emotional and social conventions that society requires. His authenticity — his refusal to pretend — is precisely what makes him intolerable to a society built on pretending."
    },
    {
      "title": "Society, Judgment, and the Performance of Morality",
      "detail": "The novel's second part — the trial — is a brilliant and disturbing critique of the way in which social institutions judge individuals not on the specific acts they have committed but on their conformity to social and moral conventions.\n\nMeursault's trial is ostensibly about the murder of the Arab. But the prosecution's case turns almost entirely on Meursault's moral character — his failure to grieve at his mother's funeral, his resumption of a normal life afterward. The implicit argument is that a man who could behave this way at his mother's funeral is capable of cold-blooded murder.\n\nThis is a profound insight into how social judgment actually works. We do not judge people simply on the basis of specific acts — we judge them on the basis of whether they conform to the social and emotional norms that define a 'good person' in our culture. Meursault violates these norms so thoroughly that the court cannot see him as anything other than a monster.\n\nCamus is also making a point about the relationship between the judicial system and social ideology. The court presents itself as an instrument of objective justice. But what it actually judges is conformity to a particular set of social and moral norms. The 'justice' it dispenses is not universal but culturally specific — the justice of a particular society at a particular moment, dressed up as universal law.\n\nThe Arab who is killed remains nameless throughout the novel — 'the Arab' is how he is identified. This deliberate anonymisation has been criticised as reflecting the colonial blindness of the novel's narrative perspective."
    }
  ],
  "quotes": [
    {
      "text": "Mother died today. Or maybe yesterday; I can't be sure.",
      "sig": "The novel's famous opening — Meursault's emotional detachment established from the first sentence. His uncertainty about the date of his mother's death is not callousness but a form of radical honesty: he is not performing the conventional grief response."
    },
    {
      "text": "It was as if that great rush of anger had washed me clean, emptied me of hope; and, gazing up at the dark sky spangled with its signs and stars, for the first time, the first, I laid my heart open to the gentle indifference of the world.",
      "sig": "Meursault's final epiphany — his acceptance of the absurd and the universe's indifference. The 'gentle indifference' is not tragic but liberating: he is free from the illusions of meaning and the burden of hope."
    },
    {
      "text": "I had only a little time left and I didn't want to waste it on God.",
      "sig": "Meursault's refusal of the chaplain's consolation — a fierce, authentic rejection of the religious fiction."
    }
  ],
  "importantQuestions": [
    "Discuss The Outsider as an expression of Camus's philosophy of the absurd.",
    "Analyse the character of Meursault — is he a sympathetic figure?",
    "Discuss the significance of Meursault's trial in the novel.",
    "How does Camus present the theme of social conformity and judgment?",
    "Discuss The Outsider as a colonial novel — what is the significance of the Arab's anonymity?",
    "What does Meursault mean by 'the gentle indifference of the world'?"
  ],
  "rememberPoints": [
    "Published 1942 in French: L'Etranger — also translated as 'The Stranger.'",
    "The famous opening: 'Mother died today. Or maybe yesterday; I can't be sure.'",
    "Meursault — French Algerian office worker; emotionally detached, authentic, absurd hero.",
    "The murder of the Arab — apparently motiveless; 'because of the sun,' Meursault says.",
    "The trial — Meursault judged on his failure to grieve, not on the specific act of murder.",
    "The chaplain — refused by Meursault; he will not accept the consolation of God.",
    "'The gentle indifference of the world' — Meursault's acceptance of the absurd; his final liberation.",
    "The Arab remains nameless throughout — a significant colonial silence in the narrative.",
    "Camus published The Myth of Sisyphus (1942) simultaneously — the philosophical companion to the novel.",
    "Albert Camus (1913-1960) — Algerian-French writer; Nobel Prize for Literature 1957."
  ]
});

addText({
  "id": "mother-courage",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Play",
  "title": "Mother Courage and Her Children",
  "author": "Bertolt Brecht",
  "year": 1939,
  "summary": "Mother Courage and Her Children (Mutter Courage und ihre Kinder) was written by Bertolt Brecht in 1939 and first performed in Zurich in 1941. It is set during the Thirty Years' War (1618-1648) and follows Anna Fierling, known as Mother Courage, a canteen woman who travels with the armies selling provisions to soldiers.\n\nMother Courage is one of the most ambivalent protagonists in modern drama. She is a survivor — tough, practical, resourceful, and entirely committed to sustaining herself and her children through the war by selling provisions. She has three children: Eilif (by a Hungarian), Swiss Cheese (by a Swiss), and Kattrin (by a German, who left Kattrin mute after an assault). All three children will die in the course of the play.\n\nThe play is structured as a series of episodic scenes spanning twelve years of the war. Brecht uses the play's structure to make his Marxist argument: the war is not a moral catastrophe for which no one is responsible, but an economic system from which certain people profit. Mother Courage profits from the war — not greatly, but enough to survive. And her very profiting from the war contributes to its continuation.\n\nEach of Mother Courage's children dies because of the war and, implicitly, because of her inability to protect them from it. Kattrin is shot while beating a drum to warn a sleeping town of an impending attack — the play's most moving scene, the only genuinely selfless act in the play.\n\nAfter Kattrin's death, Mother Courage is left entirely alone. She harnesses herself to her wagon and drags it after the armies. The play ends with her walking alone, pursuing the war that has destroyed her family — unable or unwilling to learn the lesson that the play has staged for its audience.",
  "themes": [
    {
      "title": "The Alienation Effect (Verfremdungseffekt) and Epic Theatre",
      "detail": "Mother Courage and Her Children is Brecht's most celebrated application of his theory of 'epic theatre' — a form of drama fundamentally different from the Aristotelian tradition of emotional identification and catharsis.\n\nBrecht's epic theatre is designed not to produce emotional identification (where the audience loses itself in the characters' feelings) but critical distance (where the audience retains its ability to think rationally about what it is seeing). The central technique is the Alienation Effect (Verfremdungseffekt) — the deliberate making-strange of theatrical convention to prevent the audience from accepting what it sees as natural or inevitable.\n\nIn Mother Courage, the alienation effect operates through several techniques. The play is presented as a series of episodes with title cards announcing what will happen before it happens — so the audience can think about how it happens rather than simply wondering what will happen. Songs interrupt the action, creating distance and reflection. Mother Courage herself is designed to be simultaneously sympathetic (she is a mother trying to protect her children) and alienating (her commercial exploitation of the war makes her complicit in it).\n\nThe most powerful alienation technique is the play's ending. Mother Courage does not learn from her children's deaths. She harnesses herself to her wagon and follows the armies. This is not a tragic resolution (where the protagonist learns from suffering) but an anti-tragic one: the protagonist is incapable of learning, and the situation that destroyed her children will continue to destroy others."
    },
    {
      "title": "War, Commerce, and the Critique of Capitalism",
      "detail": "Mother Courage is Brecht's most sustained critique of the relationship between war and commerce — the way in which war is not simply a political or military phenomenon but an economic one, and the way in which individuals who profit from war are complicit in its continuation.\n\nMother Courage's wagon is the play's central symbol: it is both her home and her business. She sells provisions to soldiers, earns money from the war, and uses that money to keep herself and her children alive. The wagon is her livelihood and her trap: she cannot abandon the war because she depends on it economically.\n\nThis is Brecht's Marxist argument: individuals in a capitalist system are not simply free agents who can choose whether to participate in unjust economic arrangements. They are embedded in those arrangements, dependent on them for survival, shaped by them in their values. Mother Courage is not a bad person — she is a person who has internalised the logic of a system in which survival requires commercial participation in war.\n\nThe children's deaths all have economic dimensions. Swiss Cheese dies because he refuses to surrender the regimental cash box — his fidelity to his duty costs him his life. Eilif dies because a wartime virtue (military aggression) is a peacetime vice (murder). Kattrin dies warning the town of attack — the only selfless act in the play, by the only character without commercial interests."
    }
  ],
  "quotes": [
    {
      "text": "Whenever there are great virtues, it's a sure sign something's wrong.",
      "sig": "The Cook's ironic observation — in a world organised around war and commerce, the virtues (courage, loyalty, honesty) that people celebrate are the very qualities that get people killed. Brecht's dark joke about the relationship between morality and survival."
    },
    {
      "text": "I won't let you spoil my war for me. Destroys the weak, does it? Well, what does peace do for them, huh? War feeds its people better.",
      "sig": "Mother Courage's defence of the war — she needs the war to survive, and she has convinced herself that it is necessary. This is the play's central irony: the woman whose children are destroyed by the war cannot see the war as the cause of her destruction."
    },
    {
      "text": "Don't tell me peace has broken out when I've just gone and bought all these supplies.",
      "sig": "Mother Courage's comic horror at the news of peace — peace is an economic catastrophe for her. Captures the play's central argument with brutal clarity."
    }
  ],
  "importantQuestions": [
    "Discuss Mother Courage as an example of Brecht's epic theatre.",
    "Explain the Alienation Effect (Verfremdungseffekt) with reference to Mother Courage.",
    "Analyse the character of Mother Courage. Is she sympathetic or complicit?",
    "Discuss the theme of war and commerce in the play.",
    "What does the play suggest about the relationship between individual survival and systemic evil?",
    "Discuss the significance of the play's ending — Mother Courage harnessing herself to the wagon."
  ],
  "rememberPoints": [
    "Written 1939; first performed Zurich 1941; major production Berlin 1949 with Brecht's Berliner Ensemble.",
    "Set during the Thirty Years' War (1618-1648) — but clearly a commentary on World War II and war generally.",
    "Epic theatre — Brecht's alternative to Aristotelian tragedy; designed to produce critical distance, not emotional identification.",
    "The Alienation Effect (Verfremdungseffekt) — making-strange theatrical convention to prevent uncritical acceptance.",
    "Title cards, songs, episodic structure — all techniques of the alienation effect.",
    "Kattrin's death — the play's most moving scene; the only selfless act by the only character without commercial interests.",
    "The wagon — symbol of both survival and complicity; Mother Courage's home and her trap.",
    "The ending — Mother Courage harnesses herself to the wagon and follows the armies; she has not learned.",
    "Bertolt Brecht (1898-1956) — German playwright and poet; the most influential dramatist of the 20th century."
  ]
});

addText({
  "id": "crime-and-punishment",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Novel",
  "title": "Crime and Punishment",
  "author": "Fyodor Dostoyevsky",
  "year": 1866,
  "summary": "Crime and Punishment (Prestupleniye i nakazaniye) was published in 1866 in serial form in the Russian literary journal The Russian Messenger. It is Dostoyevsky's first great psychological novel — a profound exploration of guilt, suffering, and redemption through the story of Rodion Raskolnikov, a young student in St. Petersburg who murders a pawnbroker woman and her half-sister.\n\nRaskolnikov is a brilliant, impoverished former student who has developed a theory: that certain 'extraordinary' people — Napoleon, for example — have the right to transgress moral law for the greater good of humanity. He decides to test this theory by murdering Alyona Ivanovna, an old pawnbroker whom he regards as a louse — a parasitic, harmful presence who oppresses the poor people who bring their valuables to her.\n\nThe murder is committed in the novel's opening section. Raskolnikov kills the pawnbroker with an axe, and also kills her half-sister Lizaveta — a gentle, simple woman who arrives at the wrong moment. Raskolnikov escapes but is immediately plunged into a state of physical and psychological crisis — fever, delirium, guilt, and a progressive inability to sustain his theory.\n\nThe novel's main action covers the weeks following the murder. Raskolnikov is pursued not primarily by the police detective Porfiry Petrovich (who suspects him but cannot yet prove his guilt) but by his own conscience and his own contradiction: he has proved, by his inability to remain calm after the murder, that he is not an extraordinary individual but an ordinary one.\n\nThe central relationship is with Sonya Marmeladova — the daughter of a drunken official, who has become a prostitute to support her family. Sonya represents Christian humility, compassion, and suffering accepted as part of the human condition. She reads to Raskolnikov from the Gospel of John — the story of the raising of Lazarus — which becomes the novel's central symbolic moment.\n\nThe novel ends with Raskolnikov's confession and his departure for Siberia. Sonya follows him. The final pages describe the beginning of Raskolnikov's genuine conversion — the breaking open of his proud, isolated consciousness into genuine humility and the beginning of love.",
  "themes": [
    {
      "title": "Guilt, Consciousness, and the Failure of Rationalism",
      "detail": "Crime and Punishment is fundamentally a novel about the impossibility of purely rational ethics — about the failure of Raskolnikov's attempt to construct a moral theory that licenses murder, and about the overwhelming power of conscience and guilt that his theory cannot accommodate.\n\nRaskolnikov's theory — that extraordinary individuals have the right to transgress conventional morality — is a product of the 19th century's infatuation with great men and with utilitarian ethics. He has convinced himself that the murder of one 'louse' (the pawnbroker) is justified by the good that could be done with the money.\n\nBut from the moment of the murder, the theory fails. Raskolnikov expected to feel like an extraordinary individual — calm, superior, above ordinary human reactions. Instead he is overwhelmed by guilt, fever, and psychological collapse. He cannot maintain the rational detachment his theory requires. The murder has revealed not that he is extraordinary but that he is intensely, inescapably human.\n\nDostoyevsky's argument against rationalism is made not through philosophical argument but through psychological realism. He shows, from the inside, what happens to a consciousness that tries to act on a purely rational ethical theory. The result is not a purified, superior consciousness but a shattered one."
    },
    {
      "title": "Redemption, Suffering, and the Christian Vision",
      "detail": "Crime and Punishment is also a profoundly Christian novel — specifically a novel about the possibility of redemption through suffering. Dostoyevsky was a deeply Russian Orthodox Christian, and his vision of spiritual life was shaped by a tradition that valued suffering not as something to be avoided but as a vehicle for spiritual growth and purification.\n\nSonya Marmeladova is the novel's central embodiment of Christian virtue. She has accepted terrible degradation — prostitution — out of love for her family, and she bears this degradation with a humility and compassion that are the novel's moral counterweight to Raskolnikov's intellectual pride. Where Raskolnikov has tried to rise above ordinary humanity through his theory, Sonya has descended into the depths of human suffering and found love there.\n\nThe scene in which Sonya reads to Raskolnikov from the Gospel of John — the story of the raising of Lazarus — is one of the novel's most significant symbolic moments. Lazarus died and was raised from the dead by Christ; Raskolnikov, who is spiritually dead, must similarly be raised. The parallel is explicit: Sonya reads the story to Raskolnikov because she believes he is in the same condition as Lazarus, dead in his sins and capable of resurrection.\n\nThe novel's ending — Raskolnikov's confession, his imprisonment in Siberia, the beginning of his genuine conversion — is a narrative of spiritual resurrection. Raskolnikov's suffering in prison breaks through the proud, isolated consciousness that his theory had constructed and opens him to genuine human love."
    },
    {
      "title": "Porfiry Petrovich and the Dialectic of Detection",
      "detail": "Porfiry Petrovich — the detective who investigates the murder — is one of the great figures of Russian fiction and one of the most psychologically sophisticated investigators in all of literary crime fiction. His relationship with Raskolnikov is the novel's central intellectual drama.\n\nPorfiry suspects Raskolnikov from early on — he is too clever, too interested in the case, and his published article about 'extraordinary individuals' is essentially a confession of his worldview. But suspicion is not proof, and Porfiry's method is not conventional detective work but psychological cat-and-mouse.\n\nThe great conversations between Porfiry and Raskolnikov are masterpieces of intellectual sparring. Porfiry understands Raskolnikov's theory and engages with it seriously — not dismissing it but examining it, probing its weaknesses. He knows that Raskolnikov will eventually confess — not because he will be caught but because his own conscience will force it.\n\nPorfiry's final speech — in which he urges Raskolnikov to confess and accept his suffering — is not a conventional police appeal but something closer to pastoral care. He tells Raskolnikov that suffering will regenerate him, that the acceptance of punishment is the beginning of genuine life. This speech is both a detective's gambit and a genuine expression of Dostoyevsky's Christian philosophy."
    }
  ],
  "quotes": [
    {
      "text": "I didn't kill a human being, I killed a principle!",
      "sig": "Raskolnikov's attempt to maintain his theory after the murder — he killed not a person but a 'principle' (the principle of parasitic exploitation). But this rationalisation increasingly fails him."
    },
    {
      "text": "She reads to me about the raising of Lazarus.",
      "sig": "Raskolnikov's account of Sonya reading to him — the central symbolic passage of the novel. The raising of Lazarus is the novel's master metaphor: Raskolnikov is spiritually dead and must be raised through suffering and love."
    },
    {
      "text": "Life has taken the place of dialectics.",
      "sig": "The novel's near-final line — Raskolnikov's conversion is expressed in a rejection of the intellectual system (dialectics) that drove the murder. Life — felt, embodied, relational — has replaced abstract reasoning."
    }
  ],
  "importantQuestions": [
    "Discuss Crime and Punishment as a novel about guilt and the failure of rationalism.",
    "Analyse the character of Raskolnikov — what is his theory and why does it fail?",
    "Discuss the role of Sonya Marmeladova in the novel.",
    "How does Dostoyevsky present the theme of redemption through suffering?",
    "Discuss the significance of the Lazarus passage in the novel.",
    "Write a character sketch of Porfiry Petrovich.",
    "Discuss Crime and Punishment as a Christian novel."
  ],
  "rememberPoints": [
    "Published 1866 in serial form in The Russian Messenger.",
    "Raskolnikov's theory: extraordinary individuals have the right to transgress conventional morality.",
    "The murder: Alyona Ivanovna (the pawnbroker) and Lizaveta (her half-sister, an accidental victim).",
    "The theory fails: Raskolnikov's guilt and psychological collapse prove he is not 'extraordinary.'",
    "Sonya Marmeladova — a prostitute who supports her family; embodies Christian humility and love.",
    "The Lazarus passage — Sonya reads from the Gospel of John; the raising of the dead as the novel's master metaphor.",
    "Porfiry Petrovich — the detective who pursues Raskolnikov through psychological cat-and-mouse.",
    "The novel ends with Raskolnikov's confession, imprisonment in Siberia, and the beginning of conversion.",
    "'Life has taken the place of dialectics' — Dostoyevsky's rejection of rationalism in favour of lived experience.",
    "Fyodor Dostoyevsky (1821-1881) — one of the greatest novelists in world literature; deeply Russian Orthodox."
  ]
});

addText({
  "id": "when-lilacs-last",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "When Lilacs Last in the Dooryard Bloom'd",
  "author": "Walt Whitman",
  "year": 1865,
  "summary": "'When Lilacs Last in the Dooryard Bloom'd' was written in 1865, shortly after the assassination of President Abraham Lincoln on 14 April 1865. It is one of the great elegies in American literature — a sustained meditation on death, grief, and the consolation of nature and poetry.\n\nThe poem does not name Lincoln. Instead, it uses three recurring symbols to organise its meditation: the lilac (which blooms every spring and therefore represents the eternal return of life), the evening star (Venus, a symbol of Lincoln himself, which Whitman watched sinking in the western sky in the evenings of April 1865), and the hermit thrush (whose song in the swamp represents the voice of nature, of death understood as part of the natural cycle).\n\nThe poem moves through several phases: the speaker's initial grief and inability to give the star and the lilac to 'the one I love'; the walking through America's landscape as the coffin of Lincoln passes through it (historically, Lincoln's body was transported from Washington to Springfield, Illinois, in a slow procession through many states); the thrush's song in the swamp, calling the speaker to understand death as part of the natural order; and finally the singer's acceptance of death and his ability to weave his song — the poem itself — out of lilac, star, and thrush.\n\nThe poem's form is characteristically Whitmanesque: free verse of great variety and flexibility, long lines that breathe with the rhythm of natural speech, repetition and parallelism as structural principles, and a cataloguing of American places and things that situates the elegy within the specific geography and culture of the nation.",
  "themes": [
    {
      "title": "Elegy, Death, and Natural Consolation",
      "detail": "'When Lilacs Last in the Dooryard Bloom'd' is one of the great elegies in the English language — comparable to Milton's 'Lycidas' and Tennyson's In Memoriam in its sustained engagement with grief and its movement toward some form of acceptance or consolation.\n\nThe poem's three symbols — lilac, star, and thrush — organise Whitman's meditation on death. The lilac returns every spring: its annual blooming means that beauty and life persist even in the face of death. The evening star (Venus) represents Lincoln — it is the object of Whitman's love and grief, and its sinking in the western sky enacts the President's death. The thrush, singing 'death's carol' in the swamp, represents the voice of nature that understands death as part of the natural cycle — as completion rather than extinction.\n\nThe poem's movement is from grief toward acceptance — from the paralysis of initial mourning ('I cease from my song for thee') toward the capacity to sing, to weave a poem out of the materials of grief. The 'lustrous and drooping star' of Lincoln's death becomes, by the poem's end, part of the 'tallying chant' that the speaker can now sing — grief transformed into art.\n\nThe elegy is a poem of national mourning as well as personal grief. Lincoln's death is presented as a wound to the American nation — the poem's procession of the coffin through the American landscape makes explicit that Whitman is mourning not just a man but the leader of a nation in crisis."
    },
    {
      "title": "Whitman's Free Verse and the Democratic Voice",
      "detail": "'When Lilacs Last in the Dooryard Bloom'd' is one of Whitman's supreme achievements in free verse — the long, flexible, rhythmically various lines that he had developed in Leaves of Grass and that became one of the defining features of American poetry.\n\nWhitman's free verse is not simply the absence of rhyme and metre — it is a positive formal achievement. His lines are organised by repetition and parallelism (rhetorical patterns with roots in the Bible and in Hebrew poetry), by a kind of musical phrasing, and by the cataloguing and enumeration of American places, people, and things.\n\nThe poem's voice is characteristically Whitmanesque — intimate and public simultaneously. Whitman addresses the 'comrades' who grieve with him, addresses the stars and the thrush directly, and addresses the nation as a whole. This democratic, inclusive voice — the voice of a man who speaks for and with all Americans rather than apart from them — is one of Whitman's most significant achievements.\n\nThe poem's influence on American poetry has been enormous. Its free verse, its national scope, its combination of personal grief and public mourning, and its willingness to treat death directly and without evasion became models for later American elegists from Hart Crane to Allen Ginsberg."
    }
  ],
  "quotes": [
    {
      "text": "When lilacs last in the dooryard bloom'd, / And the great star early droop'd in the western sky in the night, / I mourn'd, and yet shall mourn with ever-returning spring.",
      "sig": "The poem's famous opening — establishing the three central symbols (lilac, star) and the time frame (the spring of Lincoln's assassination). 'Ever-returning spring' establishes the lilac as a symbol of cyclical return."
    },
    {
      "text": "Come lovely and soothing death, / Undulate round the world, serenely arriving, arriving.",
      "sig": "Part of the thrush's song — death personified as gentle and soothing, arriving serenely rather than violently. This is the poem's central consolatory vision: death as part of the natural order, as arrival rather than extinction."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'When Lilacs Last in the Dooryard Bloom'd'.",
    "Discuss the three central symbols of the poem — lilac, star, and thrush.",
    "How does Whitman use free verse in the poem?",
    "Discuss the poem as a national elegy for Lincoln.",
    "Compare 'When Lilacs Last in the Dooryard Bloom'd' with 'O Captain! My Captain!' as responses to Lincoln's death."
  ],
  "rememberPoints": [
    "Written 1865, shortly after Lincoln's assassination on 14 April 1865.",
    "Lincoln is never named in the poem — represented by the 'great star early droop'd in the western sky.'",
    "Three symbols: lilac (eternal return of life), evening star (Lincoln), hermit thrush (nature's voice).",
    "Free verse — long, flexible lines organised by repetition, parallelism, and catalogue.",
    "The poem is included in Whitman's 'Memories of President Lincoln' in Leaves of Grass.",
    "One of the greatest elegies in American literature — comparable to Milton's 'Lycidas'.",
    "'Come lovely and soothing death' — death as arrival, as completion, as part of the natural order.",
    "Whitman (1819-1892) — 'the good grey poet'; his free verse transformed American poetry."
  ]
});

addText({
  "id": "o-captain",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "O Captain! My Captain!",
  "author": "Walt Whitman",
  "year": 1865,
  "summary": "'O Captain! My Captain!' was written by Walt Whitman in 1865, following the assassination of President Abraham Lincoln. Unlike the other great Lincoln elegy 'When Lilacs Last in the Dooryard Bloom'd,' this poem uses a regular rhyme scheme and regular stanza structure — making it unusual in Whitman's work and far more accessible to general readers. It became one of the most widely memorised and recited poems in American literary history.\n\nThe poem uses the extended metaphor of a ship captain who has died at the moment of his ship's triumphant return to port. The captain (Lincoln) has guided the 'fearful trip' (the Civil War) to its conclusion — the ship (the nation) has 'weathered every rack' and the prize (Union, the end of slavery) has been won. But as the ship enters the harbour, amidst the celebration of the crowds and the ringing of bells, the captain lies fallen on the deck — dead.\n\nThe poem has three stanzas, each ending with the refrain 'Fallen cold and dead.' The speaker addresses the captain directly and urgently: 'O Captain! My Captain! rise up and hear the bells; / Rise up — for you the flag is flung — for you the bugle trills.' The urgency of the address makes the captain's inability to respond all the more devastating.\n\nWhitman himself eventually came to regard the poem as inferior to his other Lincoln poems — too conventional, too bound by regular form. But it captured the popular imagination and remained his most famous poem throughout his lifetime and after.",
  "themes": [
    {
      "title": "Elegy, National Grief, and the Captain Metaphor",
      "detail": "'O Captain! My Captain!' is a formal elegy — one of the very few Whitman poems to use regular rhyme and metre — and its formality is appropriate to its public subject. The assassination of Lincoln was a national catastrophe, and Whitman's choice of a regular, accessible form reflects his desire to speak to all Americans.\n\nThe ship/captain metaphor is both simple and resonant. The ship of state is a traditional political metaphor — used by Plato, Shakespeare, and many others — and Whitman uses it to present the Civil War as a perilous voyage successfully completed. The prize (Union, abolition of slavery, preservation of the nation) has been won; the port (peace) has been reached. But the captain who guided the ship through the storm has died at the moment of victory.\n\nThe contrast between the public celebration and the private grief is the poem's central dramatic irony. The crowds cheer, the bells ring, the flag flies — and the captain is dead. The public triumph and the personal loss are simultaneous, and neither can cancel the other. This is Whitman's most direct statement of the tragedy of Lincoln's death.\n\nThe poem's refrain — 'Fallen cold and dead' — is simple and devastating. Its repetition at the end of each stanza gives the poem its elegiac rhythm and its emotional weight. The simplicity of the words concentrates their meaning: Lincoln has died, physically, finally, irrevocably."
    }
  ],
  "quotes": [
    {
      "text": "O Captain! my Captain! our fearful trip is done, / The ship has weather'd every rack, the prize we sought is won.",
      "sig": "The poem's triumphant opening — the Civil War ('fearful trip') is over, the nation preserved ('the prize we sought is won'). But the triumph is immediately shadowed by the captain's death."
    },
    {
      "text": "But O heart! heart! heart! / O the bleeding drops of red, / Where on the deck my Captain lies, / Fallen cold and dead.",
      "sig": "The poem's devastating turn — from public triumph to private grief. 'Fallen cold and dead' is the poem's first refrain, repeated at the end of each stanza."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'O Captain! My Captain!'",
    "Compare 'O Captain! My Captain!' with 'When Lilacs Last in the Dooryard Bloom'd' as elegies for Lincoln.",
    "How does Whitman use the ship metaphor in the poem?",
    "Discuss the tension between public triumph and private grief in the poem."
  ],
  "rememberPoints": [
    "Written 1865, following Lincoln's assassination on 14 April 1865.",
    "One of the very few Whitman poems to use regular rhyme and stanza form.",
    "The Civil War as the 'fearful trip'; Lincoln as the captain; the nation as the ship.",
    "'Fallen cold and dead' — the refrain, repeated at the end of each stanza.",
    "Whitman eventually considered the poem inferior to his other Lincoln elegies — too conventional.",
    "But it became his most famous poem during his lifetime — widely memorised and recited.",
    "The contrast between public celebration and private grief is the poem's central dramatic irony."
  ]
});

addText({
  "id": "negro-speaks-of-rivers",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Negro Speaks of Rivers",
  "author": "Langston Hughes",
  "year": 1921,
  "summary": "'The Negro Speaks of Rivers' was written by Langston Hughes in 1920, when he was eighteen years old, on a train crossing the Mississippi River. It was published in 1921 in The Crisis (the NAACP journal) — the first poem Hughes published in a major journal. It became one of the most celebrated poems of the Harlem Renaissance and one of the foundational texts of African American literature.\n\nThe poem is a meditation on the deep historical roots of African and African American civilisation. The speaker identifies himself with the great rivers of human history: the Euphrates (in Mesopotamia, one of the cradles of civilisation), the Congo (where the speaker 'built my hut near the Congo and it lulled me to sleep'), the Nile (where the speaker 'looked upon the Nile and raised the pyramids above it'), and the Mississippi (where the speaker heard Abe Lincoln go down to New Orleans, and saw 'its muddy bosom turn all golden in the sunset').\n\nThrough this identification with ancient rivers, the speaker claims an unbroken cultural identity stretching back to the beginnings of human civilisation — before slavery, before the transatlantic slave trade, before the degradation of African Americans in the United States. The poem insists that Black Americans are not without history, without civilisation, without dignity: they are the heirs of ancient civilisations that built the pyramids and shaped the first human cultures.\n\nThe poem is dedicated to W.E.B. Du Bois — the great African American intellectual and civil rights leader.",
  "themes": [
    {
      "title": "African American History, Identity, and the Rivers",
      "detail": "'The Negro Speaks of Rivers' is one of the most significant poems of the Harlem Renaissance precisely because of what it claims: that African Americans have a history, a civilisation, and a cultural identity that predates American slavery and American racism.\n\nThe poem's structure — the speaker identifying himself with the great rivers of human history — is both a rhetorical strategy and a philosophical claim. By saying 'I bathed in the Euphrates when dawns were young,' Hughes's speaker is claiming that the consciousness of African Americans is as ancient as human civilisation itself.\n\nThe Mississippi River is the most resonant of the poem's rivers — it is the American river, the river of slavery. But the poem's speaker has known the Mississippi as he has known the Euphrates and the Congo and the Nile — with the same deep familiarity. The Mississippi is made part of a larger African and human geography.\n\nThe poem's refrain — 'I've known rivers: / Ancient, dusky rivers. / My soul has grown deep like the rivers' — is one of the most resonant in African American poetry. The soul that has 'grown deep like the rivers' is both specifically African American (shaped by a history of suffering) and universally human (connected to the deepest sources of civilisation)."
    }
  ],
  "quotes": [
    {
      "text": "I've known rivers: / I've known rivers ancient as the world and older than the / flow of human blood in human veins.",
      "sig": "The poem's famous opening — immediately establishing the speaker's claim to ancient, pre-human knowledge. The rivers are 'older than the flow of human blood in human veins' — they predate humanity itself."
    },
    {
      "text": "My soul has grown deep like the rivers.",
      "sig": "The poem's refrain — its central statement. The soul deepened by suffering and by history, as rivers deepen over centuries. One of the most resonant lines in African American poetry."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Negro Speaks of Rivers'.",
    "Discuss the significance of the rivers as symbols in the poem.",
    "How does Hughes reclaim African American history in the poem?",
    "Discuss the poem as a founding text of the Harlem Renaissance.",
    "Compare 'The Negro Speaks of Rivers' with 'Harlem (A Dream Deferred)'."
  ],
  "rememberPoints": [
    "Written 1920 (Hughes aged 18); published 1921 in The Crisis.",
    "Dedicated to W.E.B. Du Bois — the great African American intellectual and civil rights leader.",
    "The four rivers: Euphrates (Mesopotamia), Congo (central Africa), Nile (Egypt), Mississippi (America).",
    "The poem claims an unbroken African civilisational identity predating American slavery.",
    "'My soul has grown deep like the rivers' — the refrain; one of the most resonant lines in African American poetry.",
    "A founding text of the Harlem Renaissance — asserts Black history, dignity, and cultural identity.",
    "Langston Hughes (1902-1967) — the central poet of the Harlem Renaissance."
  ]
});

addText({
  "id": "i-too",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "I, Too",
  "author": "Langston Hughes",
  "year": 1926,
  "summary": "'I, Too' was published by Langston Hughes in 1926 in his first collection The Weary Blues. It is one of the most celebrated poems of the Harlem Renaissance — a direct assertion of African American identity, dignity, and future equality, written in response to Walt Whitman's 'I Hear America Singing.'\n\nThe poem opens: 'I, too, sing America.' This is a direct echo of Whitman's poem — but where Whitman's America was implicitly white, Hughes's poem insists that he, too, is America. The 'I' of Hughes's poem is 'the darker brother' — the African American who is part of America but is sent to eat in the kitchen when company comes.\n\nThe poem's second stanza is forward-looking and confident: 'But I laugh, / And eat well, / And grow strong.' The darker brother is not broken by his exclusion — he grows strong in the kitchen. And he looks forward to the day when 'company comes' and he will sit at the table as an equal. Nobody will dare say to him 'Eat in the kitchen, then.'\n\nThe poem ends with a simple, proud assertion: 'I, too, am America.' This is not a plea but a statement — not a request for inclusion but an insistence on a belonging that already exists, that was always already there.",
  "themes": [
    {
      "title": "African American Identity and the Claim to America",
      "detail": "'I, Too' is one of the most direct assertions of African American identity and belonging in American poetry. Its form — the simple, declarative first-person statement — enacts its argument: the African American speaker does not need to ask for recognition or plead for inclusion. He asserts his identity and his belonging as facts.\n\nThe poem's response to Whitman is both homage and critique. Whitman's democratic vision — his America of singing workers — was genuinely inclusive in aspiration but limited in practice: his America was implicitly white. Hughes's poem insists on expanding that vision to include the 'darker brother.' The African American is not asking to join Whitman's America — he is insisting that he is already part of it.\n\nThe kitchen is the poem's central image: it represents segregation, exclusion, and the relegation of African Americans to an inferior social position. But Hughes transforms the kitchen from a symbol of degradation into a space of strength: in the kitchen, the speaker laughs, eats well, and grows strong. His exclusion does not break him; it makes him stronger.\n\n'I, too, am America' — the poem's final line — is not merely a claim about social rights but about cultural identity. The African American is America: he has helped build it, he has shaped its culture, he has suffered for it and contributed to it. His belonging is not contingent on white recognition but is already, always, a fact."
    }
  ],
  "quotes": [
    {
      "text": "I, too, sing America. / I am the darker brother.",
      "sig": "The poem's opening — the echo of Whitman and the assertion of African American identity. 'The darker brother' is both literal (darker skin) and familial (a brother to Whitman's white America)."
    },
    {
      "text": "Tomorrow, / I'll be at the table / When company comes. / Nobody'll dare / Say to me, / 'Eat in the kitchen,' / Then.",
      "sig": "The poem's forward-looking vision — the future in which the African American sits at the table as an equal. 'Nobody'll dare' is confident assertion, not wishful thinking."
    },
    {
      "text": "I, too, am America.",
      "sig": "The poem's final, proud statement — not 'I want to be America' or 'I should be America' but 'I am America.' An assertion of belonging that does not depend on others' recognition."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'I, Too'.",
    "How does Hughes use Whitman's 'I Hear America Singing' as a starting point?",
    "Discuss the significance of the kitchen as a symbol in the poem.",
    "Discuss 'I, Too' as a poem of African American identity and assertion.",
    "Compare 'I, Too' with 'The Negro Speaks of Rivers'."
  ],
  "rememberPoints": [
    "Published 1926 in The Weary Blues — Hughes's first collection.",
    "A direct response to Whitman's 'I Hear America Singing.'",
    "The kitchen as symbol of segregation and exclusion — but also a space of growth and strength.",
    "'I, too, am America' — assertion of belonging, not request for inclusion.",
    "Part of the Harlem Renaissance — the flowering of African American arts and culture in the 1920s.",
    "Hughes (1902-1967) — the central poet of the Harlem Renaissance, 'the poet laureate of Harlem.'"
  ]
});

addText({
  "id": "weary-blues",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Weary Blues",
  "author": "Langston Hughes",
  "year": 1925,
  "summary": "'The Weary Blues' is the title poem of Langston Hughes's first collection, published in 1926. The poem was written in 1925 and won first prize in a poetry competition sponsored by Opportunity magazine. It is one of the founding texts of the Harlem Renaissance and one of the first serious literary engagements with the blues as an artistic form.\n\nThe poem describes a speaker who listens to a Black pianist playing the blues in a Harlem club. The pianist plays 'a syncopated tune,' rocks back and forth with 'a mellow croon,' and sings lyrics that the poem quotes directly: 'Ain't got nobody in all this world, / Ain't got nobody but ma self. / I's gwine to quit ma frownin' / And put ma troubles on the shelf.' These are classic blues lyrics — expressing loneliness, resignation, and the determination to survive through humour and music.\n\nThe poem alternates between the speaker's description of the pianist and the direct quotation of the blues lyrics, creating a kind of double perspective: the observer's outside view and the musician's inside expression. The blues lyrics, with their African American vernacular English ('ma,' 'I's gwine'), are embedded within the poem's more literary English.\n\nThe poem ends with the pianist going to bed — he has poured his sorrow and his life into his music, and he 'slept like a rock or a man that's dead.' This ambiguous ending — exhaustion, or something deeper — is the poem's quietly devastating conclusion.",
  "themes": [
    {
      "title": "The Blues as Art Form and African American Expression",
      "detail": "'The Weary Blues' is significant not only as a poem but as a cultural statement about the value and seriousness of the blues as an art form. In the 1920s, the blues was generally regarded by white Americans (and by some middle-class Black Americans) as low, vulgar, and uneducated — associated with the poorest segments of the African American community.\n\nHughes's poem insists on the artistic seriousness and the cultural significance of the blues. By giving the blues lyrics a central place in his poem — by embedding them within a literary framework that treats them with the same respect as any other form of artistic expression — Hughes makes a claim: the blues is art, not mere entertainment; it is serious expression, not mere amusement.\n\nThe blues is also, for Hughes, a form of resistance and survival. The lyrics he quotes express a profound loneliness and isolation. But the act of singing them, of making them into music, is simultaneously an acknowledgment of suffering and a refusal to be destroyed by it. The blues musician does not deny his pain; he transforms it into art.\n\nHughes's own poetic technique in the poem — the use of blues rhythms, the vernacular language, the direct quotation of blues lyrics — is itself an argument about the relationship between poetry and music, between literary tradition and folk tradition."
    }
  ],
  "quotes": [
    {
      "text": "By the pale dull pallor of an old gas light / He did a lazy sway... / He did a lazy sway... / To the tune o' those Weary Blues.",
      "sig": "The description of the pianist — the repetition of 'He did a lazy sway' echoes the blues's own musical repetition. Precise visual setting."
    },
    {
      "text": "I got the Weary Blues / And I can't be satisfied. / Got the Weary Blues / And can't be satisfied — / I ain't happy no mo' / And I wish that I had died.",
      "sig": "The blues lyrics at the heart of the poem — expressing the depth of the musician's sorrow. The vernacular English is embedded in the poem with full respect for its own linguistic integrity."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Weary Blues'.",
    "How does Hughes use the blues as a structural and thematic element in the poem?",
    "Discuss the significance of the vernacular language in the poem.",
    "What does the poem suggest about the relationship between suffering and artistic expression?",
    "Discuss 'The Weary Blues' as a poem of the Harlem Renaissance."
  ],
  "rememberPoints": [
    "Written 1925; published 1926 in The Weary Blues — Hughes's first collection.",
    "Won first prize in a 1925 Opportunity magazine poetry competition.",
    "One of the first serious literary engagements with the blues as an artistic form.",
    "The poem embeds blues lyrics within a literary framework — asserting their artistic seriousness.",
    "The pianist 'slept like a rock or a man that's dead' — ambiguous ending; exhaustion or something deeper.",
    "Hughes's use of vernacular African American English is deliberate and respectful — not condescending.",
    "The blues as resistance and survival — transforming suffering into art.",
    "Langston Hughes (1902-1967) — 'the poet laureate of Harlem'; jazz and blues profoundly influenced his poetry."
  ]
});

addText({
  "id": "harlem",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Harlem (A Dream Deferred)",
  "author": "Langston Hughes",
  "year": 1951,
  "summary": "'Harlem (A Dream Deferred)' is one of Langston Hughes's most celebrated and most widely quoted poems. Published in 1951 in the collection Montage of a Dream Deferred, it asks a single question — 'What happens to a dream deferred?' — and offers a series of possible answers through similes and metaphors.\n\nDoes it dry up / like a raisin in the sun? — The dream shrivels and contracts, losing its vitality. Does it fester like a sore — / And then run? — The dream becomes infected, an open wound. Does it stink like rotten meat? — The dream decays, becomes putrid. Or crust and sugar over — / like a syrupy sweet? — The dream becomes coated with a sweet crust, a false appearance of pleasure concealing the rot beneath.\n\nMaybe it just sags / like a heavy load. — The dream becomes a burden rather than an aspiration, something that weighs the dreamer down rather than lifting them up.\n\nThe final question — the last line — is isolated and italicised: 'Or does it explode?' This is the poem's most dangerous and most politically significant suggestion: that a dream deferred too long does not merely decay or sag but becomes violent, erupts in explosion. The Civil Rights context — the poem was published in 1951, in the years leading up to the Civil Rights Movement — gives the final line its particular charge.",
  "themes": [
    {
      "title": "The Dream Deferred and African American Hope",
      "detail": "'Harlem (A Dream Deferred)' is simultaneously a personal poem (about the fate of individual human dreams) and a political poem (about the fate of African American aspirations in a racist society). Its brilliance lies in its ability to hold both dimensions simultaneously without reducing either.\n\nThe 'dream' refers most immediately to the American Dream — the promise of equality, opportunity, and self-realisation that American democracy officially offers to all its citizens. But for African Americans in 1951, this dream had been systematically deferred: by slavery, by Reconstruction's failure, by Jim Crow segregation, by systemic racism. The question 'What happens to a dream deferred?' is therefore also the question: what happens to a people whose aspirations are systematically suppressed?\n\nThe poem's series of similes maps the psychological and social consequences of deferred hope. The raisin represents shrinkage and withering; the sore represents festering and eventual discharge; the rotten meat represents putrefaction; the syrupy sweet represents a false sweetness concealing decay; the heavy load represents the burden of accumulated disappointment.\n\nThe final line — 'Or does it explode?' — introduces a different and more dangerous possibility. The explosion is not just psychological but social and political: a people whose dreams have been deferred too long may eventually erupt in violence. This was a prophetic observation in 1951; by the mid-1960s, urban riots in American cities (including Harlem itself) had made the prophecy literal."
    }
  ],
  "quotes": [
    {
      "text": "What happens to a dream deferred? / Does it dry up / like a raisin in the sun?",
      "sig": "The poem's famous opening — the central question asked immediately, and the first simile offered. The raisin in the sun is an image of shrivelling, of loss of vitality and juice. The image is domestic and familiar, making the poem's political argument accessible."
    },
    {
      "text": "Or does it explode?",
      "sig": "The poem's devastating final line — isolated, italicised, and left as a question. The explosion is both a psychological and a political threat: the consequence of too-long-deferred hope. A prophetic warning about the consequences of racism and oppression."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Harlem (A Dream Deferred)'.",
    "Discuss the significance of the poem's central metaphors and similes.",
    "How does Hughes present the theme of deferred hope in the poem?",
    "Discuss the political significance of the poem's final line.",
    "Compare 'Harlem' with 'I, Too' as expressions of different aspects of Hughes's poetry."
  ],
  "rememberPoints": [
    "Written 1951; published in Montage of a Dream Deferred (1951).",
    "One of Hughes's most widely quoted poems — 'What happens to a dream deferred?' is a famous cultural reference.",
    "The poem is structured around a series of similes: raisin, sore, rotten meat, syrupy sweet, heavy load.",
    "'Or does it explode?' — the final line, isolated and italicised; a political warning.",
    "The poem is both personal (about individual human dreams) and political (about African American aspirations).",
    "Published in 1951 — a decade before the Civil Rights Movement's most intense period.",
    "Prophetic: urban riots in Harlem and other American cities in the 1960s literalised the 'explosion.'",
    "The title 'A Dream Deferred' refers to the American Dream — specifically as denied to Black Americans by racism."
  ]
});

addText({
  "id": "road-not-taken",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Road Not Taken",
  "author": "Robert Frost",
  "year": 1916,
  "summary": "'The Road Not Taken' is Robert Frost's most famous poem, published in 1916 in Mountain Interval. It is also his most widely misread poem: most readers interpret it as a celebration of individualism — choosing the 'road less traveled' — when in fact the poem is about the arbitrariness of the choices we make and the stories we tell ourselves about those choices afterward.\n\nThe poem describes a speaker in a yellow wood (autumn) facing a fork in the road. He looks down one road as far as he can, then takes the other, telling himself it is 'less traveled by' — though he immediately admits that the roads are actually about equally worn ('Had worn them really about the same'). He tells himself he will take the other road another day, but also acknowledges that he knows he never will.\n\nThe poem's final stanza is its most famous and most misunderstood: 'Two roads diverged in a wood, and I — / I took the one less traveled by, / And that has made all the difference.' This is the speaker imagining himself in the future, telling the story of his choice. He will claim, in old age, that he took the less-traveled road and that this made all the difference. But the poem has shown us that the roads were actually about equal — the speaker's future self will have rewritten history to make his choice seem more heroic than it was.\n\nThe poem was written as a gentle joke aimed at Frost's friend Edward Thomas, who was famous for regretting (after their walks in England) that he had not taken a different path. Thomas read it as advice to enlist in World War I — he enlisted and was killed in 1917.",
  "themes": [
    {
      "title": "The Irony of Choice and Self-Deception",
      "detail": "'The Road Not Taken' is one of the great poems about self-deception — about the stories we tell ourselves to make our choices seem more deliberate, more significant, and more heroic than they actually were.\n\nThe poem's speaker faces a fork in the road. He tells himself he is choosing the 'less traveled' road — but the poem carefully undermines this claim: 'Though as for that the passing there / Had worn them really about the same.' Both roads are equally worn. The choice is essentially arbitrary — the speaker cannot tell which road is less traveled because they are about the same.\n\nThen comes the famous final stanza, in which the speaker imagines his future self: 'I shall be telling this with a sigh / Somewhere ages and ages hence.' His future self will tell the story of the choice as if it were significant, heroic, and deliberate — 'I took the one less traveled by, / And that has made all the difference.' But the poem has already shown us that this is a retrospective fiction.\n\nThis is Frost's deeply ironic insight: we can never know what the road not taken would have offered us; and so we construct stories in which our choices were significant and inevitable. The poem is not a celebration of individualism — it is a meditation on the human need to find meaning in arbitrary choices, and on the self-deception required to believe that our lives have been shaped by our own heroic decisions."
    }
  ],
  "quotes": [
    {
      "text": "Two roads diverged in a wood, and I — / I took the one less traveled by, / And that has made all the difference.",
      "sig": "The poem's famous final lines — typically read as a celebration of individualism and courageous choice. But in context, this is the speaker imagining his future self constructing a heroic narrative around an essentially arbitrary choice. The poem is about self-deception, not about the virtue of taking the less-traveled road."
    },
    {
      "text": "Though as for that the passing there / Had worn them really about the same.",
      "sig": "The poem's crucial undercutting moment — the speaker admits that the roads were actually about equally worn. This undermines the narrative he is constructing about choosing the 'less traveled' road. Most readers skip this line; it is the key to the poem's irony."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Road Not Taken'.",
    "Discuss the irony of the poem — how does it differ from its popular interpretation?",
    "What does the poem suggest about the nature of choice and self-deception?",
    "How does Frost use the fork in the road as a symbol?",
    "Discuss the biographical context of the poem — its relationship to Edward Thomas."
  ],
  "rememberPoints": [
    "Published 1916 in Mountain Interval.",
    "Frost's most famous and most widely misread poem.",
    "The poem is about self-deception, not about the virtue of choosing the less-traveled road.",
    "The roads were 'really about the same' — the choice was arbitrary, not heroic.",
    "Written as a gentle joke aimed at Frost's friend Edward Thomas.",
    "Thomas read the poem as advice to enlist in World War I — he enlisted and was killed in 1917.",
    "The final stanza imagines the speaker's future self constructing a heroic narrative around an arbitrary choice.",
    "Robert Frost (1874-1963) — four-time Pulitzer Prize winner."
  ]
});

addText({
  "id": "mending-wall",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Mending Wall",
  "author": "Robert Frost",
  "year": 1914,
  "summary": "'Mending Wall' is one of Robert Frost's most celebrated poems, published in 1914 in North of Boston. It describes two neighbours who meet each spring to repair the stone wall that divides their properties — a traditional practice in New England farming. But the poem uses this simple occasion to explore larger questions about the function and value of barriers between people.\n\nThe poem opens with the speaker's provocative observation: 'Something there is that doesn't love a wall.' Something in nature — frost, hunters, natural decay — constantly works to break down the wall. He questions the value of maintaining it: his property is apple orchard, his neighbour's is pine forest. There is no practical need for the wall between them — 'My apple trees will never get across / And eat the cones under his pines, I tell him.' But the neighbour insists on mending the wall every spring.\n\nThe neighbour's response to the speaker's questioning is the poem's most famous line: 'Good fences make good neighbours.' This is a proverb — conventional wisdom about the value of clear boundaries between people. The neighbour repeats it twice, without elaboration or argument.\n\nThe poem ends with the neighbour repeating his proverb, refusing to engage with the speaker's questioning. He is described as moving 'in darkness as it seems to me, / Not of woods only and the shade of trees.' The darkness is not literal but figurative — the neighbour is moving in the darkness of unexamined convention, of inherited wisdom accepted without question.",
  "themes": [
    {
      "title": "Walls, Boundaries, and the Question of Community",
      "detail": "'Mending Wall' uses a simple, practical occasion — the annual repairing of a stone wall — to explore larger questions about the function and value of barriers between people. The poem's central question: 'Why do we build walls? What are we walling in, and what are we walling out?'\n\nThe poem does not simply answer this question — it holds it open. The speaker is the questioner, the sceptic, the one who finds something in him that 'doesn't love a wall.' But the speaker is also somewhat playfully provocative — he is the one who notifies his neighbour when it is time for the wall-mending to begin. He perpetuates the very practice he questions.\n\nThe neighbour's position — 'Good fences make good neighbours' — is not simply dismissed by the poem. There is something to be said for clear boundaries between people: they prevent misunderstanding, they define responsibilities, they create the conditions for respectful coexistence. The neighbour's attachment to the proverb may be unreflective, but the proverb itself is not simply wrong.\n\nThe poem's tension — between the speaker's questioning scepticism and the neighbour's unreflective traditionalism — is not resolved. Both positions are present; neither is definitively endorsed. This openness is characteristic of Frost's best poetry: he poses questions without providing easy answers."
    }
  ],
  "quotes": [
    {
      "text": "Something there is that doesn't love a wall, / That wants it down.",
      "sig": "The poem's famous opening — the mysterious 'something' that works against walls is both a literal force (frost, hunters, natural decay) and a metaphorical one (the human impulse toward openness and connection)."
    },
    {
      "text": "Good fences make good neighbours.",
      "sig": "The neighbour's repeated proverb — the poem's most famous line. In context, it is both conventional wisdom and the object of the speaker's scepticism. The poem neither simply endorses nor simply rejects it."
    },
    {
      "text": "He moves in darkness as it seems to me, / Not of woods only and the shade of trees.",
      "sig": "The speaker's characterisation of his neighbour — moving in literal and figurative darkness. The neighbour has not examined the proverb he repeats. But the speaker's characterisation may also be unfair."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Mending Wall'.",
    "Discuss the significance of the wall as a symbol in the poem.",
    "What does 'Good fences make good neighbours' mean in the context of the poem?",
    "Discuss Frost's use of dialogue and dramatic situation in the poem.",
    "How does Frost explore the tension between tradition and questioning in 'Mending Wall'?"
  ],
  "rememberPoints": [
    "Published 1914 in North of Boston — Frost's second collection.",
    "Set in New England — the annual spring ritual of repairing stone walls is a genuine New England practice.",
    "'Something there is that doesn't love a wall' — deliberately refuses to name the force clearly.",
    "'Good fences make good neighbours' — the neighbour's proverb, repeated twice; the poem neither endorses nor rejects it.",
    "The speaker is also complicit — he notifies his neighbour when it is time for wall-mending.",
    "The neighbour 'moves in darkness' — the darkness of unexamined convention.",
    "Frost refused simple interpretation — the poem holds the question open rather than answering it."
  ]
});

addText({
  "id": "after-apple-picking",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "After Apple-Picking",
  "author": "Robert Frost",
  "year": 1914,
  "summary": "'After Apple-Picking' was published in 1914 in North of Boston. It is widely regarded as one of Frost's most complex and most resonant poems — a meditation on the end of the harvest season, on exhaustion, and possibly on death.\n\nThe poem is spoken by an apple-picker who has finished (or not quite finished) his harvest. He has picked apples all day; he is exhausted; there is a barrel still unfilled, and apples he did not pick. Now he is 'overtired / Of the great harvest I myself desired.' His exhaustion is both physical and metaphorical: it is the exhaustion of a man who has pursued his work with total commitment.\n\nThe poem's central image is the two-pointed ladder in the apple tree, pointing toward heaven. The apple-picker describes looking through a pane of ice that had formed overnight on a drinking trough — looking through it at the sky and then letting it fall and break. This strange, dreamy image sets the poem's oneiric (dream-like) tone.\n\nHe anticipates the sleep that is coming, wondering whether it will be ordinary sleep or 'just some human sleep' — or something else: the sleep of the woodchuck (hibernation), or the longer sleep that may come after the harvest is done. The poem's form — irregular blank verse with irregular rhyme — mirrors its subject: not quite orderly, not quite resolved, drifting between sleep and waking.",
  "themes": [
    {
      "title": "Harvest, Exhaustion, and the Approach of Sleep",
      "detail": "'After Apple-Picking' is a poem about exhaustion — but also about the strange, dream-like quality of the mind as it approaches sleep after intense physical labour. Frost renders this state with extraordinary precision: the apple-picker's consciousness oscillates between the vivid sensory memories of the day's work and the anticipatory dreaming of the coming sleep.\n\nThe apple-picking is presented as a form of total commitment — the picker has pursued his harvest with complete dedication. The barrel still unfilled, the apples still unharvested, represent not failure but the inevitable incompleteness of any human enterprise. No matter how dedicated the worker, the harvest will never be entirely complete.\n\nThe poem's meditation on sleep — 'I am drowsing off. / I cannot rub the strangeness from my sight' — captures the peculiar state of consciousness between waking and sleep: the persistence of the day's sensory experience, the beginning of dream, the anticipation of rest.\n\nWhether the sleep the poem describes is ordinary human sleep, hibernation (like the woodchuck), or death is deliberately left open. The poem ends with the question: 'Or just some human sleep.' The 'just' is doing a great deal of work — is ordinary human sleep enough? Is it different from the other sleep? The poem refuses to answer."
    }
  ],
  "quotes": [
    {
      "text": "My long two-pointed ladder's sticking through a tree / Toward heaven still.",
      "sig": "The poem's opening image — the ladder pointing toward heaven. The ladder is both practical (the apple-picker's tool) and symbolic (the aspiration toward something beyond earthly labour)."
    },
    {
      "text": "One can see what will trouble / This sleep of mine, whatever sleep it is.",
      "sig": "The poem's meditation on the nature of the coming sleep — 'whatever sleep it is' leaves open the possibility that the sleep is more than ordinary sleep. Frost's characteristic refusal to specify."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'After Apple-Picking'.",
    "Discuss the theme of exhaustion and the approach of sleep in the poem.",
    "How does Frost use the apple-picking as a metaphor?",
    "What does the poem suggest about the relationship between work and rest, life and death?",
    "Discuss Frost's use of irregular blank verse in the poem."
  ],
  "rememberPoints": [
    "Published 1914 in North of Boston.",
    "One of Frost's most complex and most resonant poems.",
    "The two-pointed ladder pointing toward heaven — work and aspiration toward the transcendent.",
    "The pane of ice — a dream-image, offering a distorted view of the world.",
    "'Whatever sleep it is' — the ambiguity about whether the sleep is ordinary, hibernation, or death.",
    "Irregular blank verse with irregular rhyme — form mirrors the drowsing, unfixed quality of the poem's consciousness."
  ]
});

addText({
  "id": "birches",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Birches",
  "author": "Robert Frost",
  "year": 1915,
  "summary": "'Birches' was published in 1915 and is one of Robert Frost's most beloved poems. It begins with a precise observation of birch trees in winter — their branches bent toward the ground by the weight of ice-storms — and uses this natural phenomenon as the starting point for a meditation on the human imagination, on play, and on the desire to escape from reality.\n\nThe poem opens with the speaker noticing bent birch trees and having a momentary fantasy: he likes to think some boy's been swinging on them. He knows the scientific explanation — ice-storms bent the birches — but he prefers the more human explanation: a boy who has spent hours swinging from the branches.\n\nThe poem's centre is the description of the boy who swings on birches. He has learned the art of swinging — 'He learned all there was / To learn about not launching out too soon / And so not carrying the tree away / Clear to the ground.' The art requires judgment, balance, a willingness to go to the limit without going too far.\n\nThe poem's final movement turns personal: the speaker says he would like to be a swinger of birches himself — to escape from 'considerations' (the burdens and complexities of adult life) by climbing a birch tree and getting away from earth for a while. But the aspiration is balanced: 'I'd like to go by climbing a birch tree / And come back.' 'Earth's the right place for love. / I don't know where it's likely to go better.'",
  "themes": [
    {
      "title": "Imagination, Escape, and the Right Balance",
      "detail": "'Birches' is a poem about the human imagination and its function: the ability to transform scientific explanation into something more human, and the ability to use the imagination as a temporary escape from the burdens of adult reality.\n\nThe speaker's preference for the 'boy's been swinging' explanation over the ice-storm explanation is a deliberate imaginative choice: he would rather believe in the human explanation than accept the impersonal scientific truth. This is the imagination working to humanise the natural world, to make it meaningful by connecting it to human experience.\n\nThe art of swinging birches — learning 'not to launch out too soon,' to go to the top and ride the branches gently down — is both a physical skill and a moral image. It represents the right balance between aspiration (climbing as high as possible) and wisdom (not going so high that you fall or damage the tree). The birch-swinger must know when to let go, when to come down.\n\nThe poem's meditation on escape is characteristically Frostian: the desire to escape from earthly burdens is real and understandable, but the escape must always end in return. 'Earth's the right place for love. / I don't know where it's likely to go better.' The speaker does not want to escape permanently — he wants to go up, toward heaven, and come back. The birch is the perfect vehicle for this kind of temporary escape: it takes you to the top of its arc and brings you back to the earth."
    }
  ],
  "quotes": [
    {
      "text": "I'd like to get away from earth awhile / And then come back to it and begin over.",
      "sig": "The poem's central desire — not permanent escape but temporary transcendence, followed by return. The speaker wants to go 'toward heaven' and come back: to be renewed by the aspiration without abandoning the earth."
    },
    {
      "text": "Earth's the right place for love. / I don't know where it's likely to go better.",
      "sig": "The poem's affirmation of earthly life — despite the desire for escape, the speaker knows that the earth is where love is, where life is, where value is."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Birches'.",
    "Discuss the theme of imagination and escape in the poem.",
    "How does Frost use the birch trees as a symbol?",
    "What does the poem suggest about the relationship between aspiration and reality?"
  ],
  "rememberPoints": [
    "Published 1915; collected in Mountain Interval (1916).",
    "One of Frost's most beloved and most accessible poems.",
    "The bent birch trees — the starting point for a meditation on imagination, play, and escape.",
    "The boy who swings birches — the art of going to the limit without exceeding it.",
    "'Earth's the right place for love' — affirmation of earthly life despite the desire for escape.",
    "The aspiration is always toward return — not permanent escape but temporary transcendence."
  ]
});

addText({
  "id": "death-hired-man",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "The Death of the Hired Man",
  "author": "Robert Frost",
  "year": 1914,
  "summary": "'The Death of the Hired Man' is one of Robert Frost's narrative poems, published in 1914 in North of Boston. It takes the form of a conversation between Warren and Mary, a farm couple, as they discuss the return of Silas, an aging hired man who has worked for them irregularly and unreliably over the years.\n\nSilas has returned to the farm, ill and apparently dying. Warren is inclined to turn him away — Silas has often abandoned the farm at the busiest times to work for neighbours who pay more, and Warren sees no reason to care for a man who showed him no loyalty. Mary, by contrast, feels compassion for Silas and wants to keep him.\n\nThe poem's dialogue is rich with characterisation and with the human complexities of loyalty, obligation, and compassion. The couple's different responses reveal different moral frameworks: Warren's is transactional (loyalty and care are owed to those who have earned them), Mary's is humanistic (care is owed to those who are suffering, regardless of what they have earned).\n\nThe poem's most celebrated passage is the exchange about the definition of home. Mary says: 'Home is the place where, when you have to go there, / They have to take you in.' Warren responds: 'I should have called it / Something you somehow haven't to deserve.' These two definitions capture the poem's central tension: is home a place of obligation or a place of unearned grace?\n\nThe poem ends with Warren going to check on Silas and returning to Mary with the news: 'Dead... He's dead.' Silas has died while they were debating his fate.",
  "themes": [
    {
      "title": "Home, Obligation, and Human Compassion",
      "detail": "'The Death of the Hired Man' is fundamentally a poem about home — about what home means, what obligations it creates, and what kind of care it demands. The poem's most famous lines offer two definitions of home that represent two different moral frameworks.\n\nWarren's definition is contractual: home is where you have to be taken in, where the obligation is inescapable. You take someone in not because you want to but because you have to. Mary's definition is more radically generous: home is something you haven't to deserve — it is given freely, not earned.\n\nThe tension between these two definitions runs throughout the poem. Warren sees Silas as someone who has forfeited his claim on their care through his disloyalty. Mary sees Silas as a human being in need, which is sufficient claim. Neither is simply right or wrong: Warren's sense of betrayal is legitimate; Mary's compassion is also legitimate.\n\nSilas's death while they are still debating is the poem's central irony. He dies waiting for them to decide whether to take him in. In retrospect, the decision was always to take him in, because that is what home means — it is where you have to go, and where they have to take you in. The debate was about the terms; the fact was never really in question."
    }
  ],
  "quotes": [
    {
      "text": "Home is the place where, when you have to go there, / They have to take you in.",
      "sig": "Mary's definition of home — simple, slightly bleak, but humane. Home is the place of inescapable obligation: you have to go there when you have nowhere else to go, and they have to take you in."
    },
    {
      "text": "I should have called it / Something you somehow haven't to deserve.",
      "sig": "Warren's counter-definition — more generous and more idealistic. Home is something you don't have to earn or deserve; it is given freely. This definition implies unconditional belonging."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'The Death of the Hired Man'.",
    "Discuss the two definitions of 'home' in the poem. Which does Frost endorse?",
    "Analyse the characters of Warren and Mary. What do they represent?",
    "Discuss Frost's use of dialogue and dramatic situation in the poem.",
    "What is the significance of Silas's death at the poem's end?"
  ],
  "rememberPoints": [
    "Published 1914 in North of Boston.",
    "A dramatic narrative poem — the story told through dialogue between Warren and Mary.",
    "Silas — the aging, unreliable hired man who has returned to die.",
    "Two definitions of home: Mary's ('where you have to go') and Warren's ('something you haven't to deserve').",
    "Silas dies while Warren and Mary are still debating whether to take him in.",
    "The poem is about obligation, compassion, and the nature of human community.",
    "One of Frost's most emotionally complex and most celebrated narrative poems."
  ]
});

addText({
  "id": "acquainted-night",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Acquainted with the Night",
  "author": "Robert Frost",
  "year": 1928,
  "summary": "'Acquainted with the Night' was published in 1928 in West-Running Brook. It is one of Frost's most formally precise poems — a terza rima sonnet (fourteen lines in iambic pentameter, following an ABA rhyme scheme derived from Dante's Inferno) — and one of his darkest, most melancholic works.\n\nThe poem opens with the spare declarative statement: 'I have been one acquainted with the night.' The speaker has been walking out in rain, beyond the furthest city light, outwalked the furthest city light — gone beyond where ordinary people go. He passes the city watchman (and looks away, unwilling or unable to explain himself). He has stood still and stopped the sound of feet when far away there was an interrupted cry from another street — but it is not a call for him, not a call for help, not a call to say goodbye.\n\nThe speaker watches an unearthly height — the moon or a clock tower — that proclaims the time is neither wrong nor right — an indifferent pronouncement. The poem ends by returning to its beginning: 'I have been one acquainted with the night.' This circular structure suggests the speaker's inability to escape from the night he describes.",
  "themes": [
    {
      "title": "Isolation, Melancholy, and the Night Walk",
      "detail": "'Acquainted with the Night' is Frost's most direct exploration of depression and existential isolation. The night walk — going out alone into the city at night, beyond the city's lights — is both literal and metaphorical: it is the movement of a consciousness that has gone beyond ordinary human connections and meanings, into the darkness beyond.\n\nThe speaker's relationship with the city watchman is telling: he passes him and looks away, unwilling or unable to explain himself. This failure of communication — the inability to account for oneself, to make one's inner state comprehensible to another person — is characteristic of the isolation the poem describes.\n\nThe interrupted cry from another street, and the speaker's careful noting that it is not a call for him, is one of the most desolating moments in Frost's poetry. The cry suggests that human connection and distress are happening all around him — but none of it involves him. He is beyond the range of human call and response.\n\nThe proclamation that the time is 'neither wrong nor right' is the poem's most philosophically charged moment: it suggests a universe that is indifferent to human categories of right and wrong, good and bad. This is not the malevolent universe of Hardy's pessimism but the indifferent universe that is perhaps even more terrifying — a universe that simply does not care."
    }
  ],
  "quotes": [
    {
      "text": "I have been one acquainted with the night.",
      "sig": "The poem's opening and closing line — its circular structure enacts its subject: the inability to escape from the night, the night as a permanent condition. The past tense ('have been') suggests accumulated experience."
    },
    {
      "text": "I have passed by the watchman on his beat / And dropped my eyes, unwilling to explain.",
      "sig": "The failure of communication — the speaker cannot or will not explain himself to the watchman. Isolation as an inability to account for oneself, to make one's inner state comprehensible to another person."
    },
    {
      "text": "One luminary clock against the sky / Proclaimed the time was neither wrong nor right.",
      "sig": "The poem's most philosophically charged image — the clock (or moon) proclaims a time that is 'neither wrong nor right.' An indifferent universe, unconcerned with human categories of good and bad."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Acquainted with the Night'.",
    "Discuss the theme of isolation and melancholy in the poem.",
    "How does Frost use the terza rima sonnet form in the poem?",
    "What does the proclamation that the time is 'neither wrong nor right' suggest?"
  ],
  "rememberPoints": [
    "Published 1928 in West-Running Brook.",
    "Terza rima sonnet — fourteen lines in iambic pentameter, ABA rhyme scheme (from Dante's Inferno).",
    "'I have been one acquainted with the night' — past tense, circular structure; the night as a permanent condition.",
    "The city watchman — the speaker looks away, unable to explain himself; failure of communication.",
    "The interrupted cry from another street — not a call for the speaker; isolation from human call and response.",
    "'Neither wrong nor right' — the indifference of the universe to human categories.",
    "One of Frost's darkest and most melancholic poems."
  ]
});

addText({
  "id": "tree-at-window",
  "paper": "241109",
  "paperTitle": "American Poetry",
  "type": "Poem",
  "title": "Tree at My Window",
  "author": "Robert Frost",
  "year": 1928,
  "summary": "'Tree at My Window' was published in 1928 in West-Running Brook. It is one of Frost's most tender and most thoughtfully structured poems — a meditation on the relationship between the human interior life and the natural world, and on the differences and connections between them.\n\nThe poem describes a tree outside the speaker's window, whose top is almost touching the glass. The speaker has not closed his window against the tree because he is fond of it. He has watched it and because 'I thought of you / All winter long when you were too close by / To be a figure for the things that move / In the dark / Of the mind.'\n\nThe poem reflects on the different kinds of 'weather' that the tree and the speaker are subject to. The tree is subject to the weather of the outer world — 'outer weather'; the speaker is subject to the 'weather of your mind' — 'inner weather.' They are two different kinds of weather, two different kinds of turbulence. But they are connected: the speaker has watched the tree through winter, seeing in its struggle with the outer weather a reflection of his own struggle with the inner weather of his mind.\n\nThe poem ends with a statement of connection: Fate has put their heads together — 'Your head so much concerned with outer, / Mine with inner, weather.' The tree and the speaker share a fate — both are taken and tossed, both swept and almost lost — even though they are subject to different kinds of weather.",
  "themes": [
    {
      "title": "Inner Weather and Outer Weather — Human and Natural Worlds",
      "detail": "'Tree at My Window' is a meditation on the relationship between the human interior life ('inner weather') and the natural world ('outer weather') — and on the surprising connections between two apparently very different modes of experience.\n\nThe poem's central distinction — between the outer weather that buffets the tree and the inner weather of the speaker's mind — is also a connection. Both the tree and the speaker are subject to forces beyond their control; both are 'taken and tossed'; both are 'swept and all but lost.' The fact that they are subject to different kinds of weather does not prevent them from sharing a fate.\n\nThe poem's personification of Fate — 'That day she put our heads together' — gives the poem its characteristic Frostian whimsy. Fate, in Frost's vision, is not a grand cosmic force but an almost domestic one — she puts the tree and the speaker together with a kind of casual imagination, connecting them without their knowledge or consent.\n\nThe poem's tenderness — its affection for the tree, its sense that the tree has witnessed the speaker in his most vulnerable moments ('when I was taken and swept / And all but lost') — is characteristic of Frost's relationship with the natural world. Nature, for Frost, is not simply a backdrop or a symbol: it is a presence, a witness, a companion in the struggle with forces beyond one's control."
    }
  ],
  "quotes": [
    {
      "text": "That day she put our heads together, / Fate had her imagination about her, / Your head so much concerned with outer, / Mine with inner, weather.",
      "sig": "The poem's central conceit — Fate connecting the tree and the speaker. The distinction between 'outer weather' (the natural world) and 'inner weather' (the mind) is the poem's organising principle."
    }
  ],
  "importantQuestions": [
    "Write a critical appreciation of 'Tree at My Window'.",
    "Discuss the theme of the relationship between the human interior and the natural world.",
    "How does Frost use the distinction between 'outer weather' and 'inner weather' in the poem?",
    "Discuss Frost's use of personification in the poem."
  ],
  "rememberPoints": [
    "Published 1928 in West-Running Brook.",
    "A meditation on 'outer weather' (the natural world) and 'inner weather' (the human mind).",
    "The tree outside the window — a companion and witness to the speaker's inner struggles.",
    "'Fate had her imagination about her' — Fate personified as a domestic, casual force.",
    "One of Frost's most tender and most thoughtfully structured poems."
  ]
});

addText({
  "id": "young-goodman-brown",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Short Story",
  "title": "Young Goodman Brown",
  "author": "Nathaniel Hawthorne",
  "year": 1835,
  "summary": "'Young Goodman Brown' is a short story by Nathaniel Hawthorne, published in 1835. It is set in 17th-century Puritan New England — Salem, Massachusetts — and explores themes of sin, doubt, faith, and the nature of evil.\n\nGoodman Brown leaves his young wife Faith in Salem to make a journey into the forest at night. He meets a mysterious older man carrying a staff carved like a serpent — clearly a figure of the devil. Together they walk deeper into the forest. As they walk, Brown encounters various respected members of the Puritan community — the minister, Deacon Gookin, the old woman Goody Cloyse who taught him his catechism — all apparently making their way to the same forest gathering. He is horrified. He decides he cannot go further and hides behind a tree.\n\nThen he sees (or thinks he sees) Faith's pink ribbons falling from the sky, hears her voice among the Satanic worshippers, and concludes that she too has been corrupted. Brown rushes to the forest gathering — a black mass presided over by the devil — and sees all the people of Salem gathered, about to be inducted into the community of sin. At the moment when Brown and Faith are about to be baptised, Brown cries out to Faith to resist — and suddenly everything vanishes. He is alone in the forest.\n\nHawthorne deliberately leaves the central question unanswered: was the forest journey a real experience or a dream? Whether real or dream, the consequences are the same: Brown returns to Salem a changed man. He looks on his wife with suspicion; he shrinks from every religious ceremony; he dies a bitter, distrustful old man, 'his dying hour was gloom.'",
  "themes": [
    {
      "title": "Sin, Doubt, and the Destruction of Faith",
      "detail": "'Young Goodman Brown' is Hawthorne's most sustained exploration of the destructive consequences of doubt — specifically, of the discovery or imagination of universal sinfulness. The story's central question is whether human beings are fundamentally sinful, and what happens to a man when he becomes convinced they are.\n\nBrown's forest journey is an encounter with the possibility of universal corruption — the discovery (or imagination) that the entire Puritan community is secretly in league with the devil. Whether this is literal truth or the projection of Brown's own guilt and doubt is deliberately left ambiguous.\n\nThe destruction of Brown's faith is total and irreversible. Once he has seen (or imagined) the universal corruption of his community, he cannot un-see it. Every person he encounters becomes, for him, a potential hypocrite. His suspicion is all-consuming and unreasoning.\n\nHawthorne's argument is that this kind of all-encompassing suspicion — the belief in universal sinfulness — is itself a form of sin. Brown has abandoned the capacity for love, trust, and community that is the basis of genuine religious and social life. In his conviction of others' sinfulness, he has become isolated, bitter, and spiritually dead."
    },
    {
      "title": "Allegory, Ambiguity, and the Nature of Evil",
      "detail": "'Young Goodman Brown' is characteristic of Hawthorne's allegorical method: the characters are named for their moral qualities (Goodman Brown is a good man; Faith is his faith; the serpent-staff figure represents the devil), and the narrative moves between realistic and allegorical registers.\n\nThe story's central ambiguity — was the forest journey real or a dream? — is not simply a narrative trick but a philosophical point. The question of whether evil is in the world (objectively present) or in the mind (a projection of one's own guilt and paranoia) is the story's central question. Hawthorne does not answer it: both possibilities are equally available.\n\nThe allegorical names and settings connect the story to the Puritan tradition and to the specific history of Salem and the witch trials. Hawthorne was deeply aware of his own family's connection to the witch trials (his ancestor John Hathorne was one of the judges).\n\nThe pink ribbons of Faith — which Brown sees falling from the sky — are the story's most ambiguous symbol. They are literally Faith's hair ribbons; they are also, symbolically, the innocence and faith of his wife and of religious belief itself. When they fall, it seems that faith itself has fallen. But whether they fell or Brown imagined they fell is never answered."
    }
  ],
  "quotes": [
    {
      "text": "Had Goodman Brown fallen asleep in the forest and only dreamed a wild dream of a witch-meeting? Be it so, if you will. But, alas! it was a dream of evil omen for young Goodman Brown.",
      "sig": "Hawthorne's own intervention — the question of dream or reality posed and then left open. 'Be it so, if you will' transfers the question to the reader. The dream of evil has the same consequences as the reality of evil."
    }
  ],
  "importantQuestions": [
    "Discuss 'Young Goodman Brown' as an allegory.",
    "How does Hawthorne explore the theme of sin and doubt in the story?",
    "What is the significance of the central ambiguity — was the forest journey real or a dream?",
    "Discuss the character of Goodman Brown. Is he a sympathetic figure?",
    "Discuss the significance of Faith's name and of her pink ribbons."
  ],
  "rememberPoints": [
    "Published 1835; set in 17th-century Puritan New England (Salem, Massachusetts).",
    "The central ambiguity: was the forest journey real or a dream? Hawthorne deliberately leaves this open.",
    "Allegorical names: Goodman Brown (a good man), Faith (his faith and wife), the serpent-staff figure (the devil).",
    "The pink ribbons — Faith's ribbons falling from the sky; the loss of innocence and faith.",
    "Brown's discovery of universal sinfulness destroys his capacity for love, trust, and community.",
    "Hawthorne's ancestor John Hathorne was a judge at the Salem witch trials — the story is partly family guilt.",
    "Nathaniel Hawthorne (1804-1864) — author of The Scarlet Letter; a central figure in American Romanticism."
  ]
});

addText({
  "id": "hairy-ape",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Play",
  "title": "The Hairy Ape",
  "author": "Eugene O'Neill",
  "year": 1922,
  "summary": "The Hairy Ape is a play by Eugene O'Neill, first performed in 1922. It is an Expressionist drama about Yank, a stoker on an ocean liner who undergoes a crisis of identity after a chance encounter with the upper classes.\n\nYank is the ultimate working-class man — physically dominant and deeply satisfied with his identity as the man who shovels coal to power the ship. 'I'm steel and steam and smoke and the rest of it!' he declares. He belongs to the machine; the machine belongs to him. His identity is inseparable from his work and his body.\n\nThe play's crisis comes when Mildred Douglas, the wealthy daughter of a steel magnate, visits the stokers' quarters. She sees Yank and is revolted — 'Take me away! Oh, the filthy beast!' Her revulsion shocks Yank out of his secure self-understanding. He has been called a beast, an animal — like a hairy ape. And once the comparison is made, Yank cannot shake it.\n\nThe remainder of the play traces Yank's attempt to 'belong' — to find his place in the world after his identity has been destroyed. He goes to Fifth Avenue, where the wealthy socialites treat him as invisible. He joins the IWW (Industrial Workers of the World), but they reject him as a violent provocateur. He goes to the zoo and speaks to the gorilla — the only creature he can identify with — and is killed when he opens the gorilla's cage.\n\nThe play is a parable about alienation, class, and the dehumanising effects of industrial capitalism. Yank's tragedy is that he is too much a part of the machine to be accepted by the people above him, and too conscious (after Mildred's encounter) to be simply a mindless part of the machine.",
  "themes": [
    {
      "title": "Class, Identity, and the Crisis of Belonging",
      "detail": "The Hairy Ape is fundamentally a play about the crisis of identity that occurs when a working-class man is confronted with the contempt of the upper classes. Yank's identity before the encounter with Mildred is stable and powerful: he is the man who makes the ship go, the embodiment of industrial power.\n\nMildred's contempt — her cry of 'the filthy beast!' — destroys this self-understanding by suggesting that Yank is not a powerful human being but an animal, a hairy ape. The comparison is devastating because it cannot be simply rejected: Yank knows that from the perspective of the upper classes, he is seen as a beast.\n\nYank's subsequent attempts to find a place in the world — to 'belong' somewhere — are systematically frustrated. The wealthy socialites are indifferent to his existence; the labour union is frightened of his violence; the state throws him in jail. He is rejected by every social institution.\n\nO'Neill's argument is that industrial capitalism dehumanises the workers who power it — first by reducing them to physical function (stokers are simply coal-shovelling machines), and then by denying them any human status in the eyes of the class that benefits from their labour."
    },
    {
      "title": "Expressionism and the Staging of Alienation",
      "detail": "The Hairy Ape is an Expressionist play — it uses stylised staging, symbolic sets, and distorted language to represent psychological and social realities rather than realistic ones. O'Neill's Expressionism is influenced by the German Expressionist theatre of the 1910s and by the theatrical innovations of Strindberg and Wedekind.\n\nThe stokers' quarters in Scene I are designed to look like the interior of a cage — cramped, iron, oppressive. The stokers themselves are designed to look subhuman — massive, primitive, like cave men. This is Expressionist design: the set and the characters represent what they feel and what they are perceived as, not what they literally look like.\n\nFifth Avenue in Scene V is staged as a street of automatons — the wealthy socialites walking to church are puppet-like, identical, not quite human. This is O'Neill's satirical vision of the upper classes: they are no more human than the workers they despise — they are simply automatons of a different kind, programmed by convention and wealth.\n\nThe play's language is equally stylised. Yank speaks in a thick, ungrammatical working-class vernacular; the upper classes speak in a clipped, affected manner. These different registers of language embody different social positions and different relationships to power."
    }
  ],
  "quotes": [
    {
      "text": "I'm steel an' steam an' smoke an' de rest of it! It moves — speed — twenty-five knots a hour! Dat's me! I'm it!",
      "sig": "Yank's declaration of his identity before the crisis — he identifies completely with the ship's machinery, with speed and power and industrial might."
    },
    {
      "text": "Sure — animals! Dat's de right dope. What do dey tink I yam? Apes, dat's me!",
      "sig": "Yank's acceptance of the 'hairy ape' comparison after the crisis — he has internalised Mildred's contempt. His identity has been destroyed and he is trying to reconstruct it around the very label that was used to demean him."
    }
  ],
  "importantQuestions": [
    "Discuss The Hairy Ape as an Expressionist play.",
    "Analyse the theme of class and alienation in the play.",
    "Write a character sketch of Yank.",
    "How does Yank's identity change after his encounter with Mildred?",
    "What does the play suggest about the relationship between industrial capitalism and human dignity?",
    "Discuss the significance of the gorilla in the play."
  ],
  "rememberPoints": [
    "First performed 1922; one of O'Neill's early Expressionist plays.",
    "Expressionist drama — stylised staging, symbolic sets, distorted language.",
    "Yank — the stoker who identifies completely with the ship's machinery and industrial power.",
    "Mildred Douglas — the wealthy steel-owner's daughter whose contempt destroys Yank's self-understanding.",
    "'The filthy beast!' — Mildred's cry that begins Yank's crisis of identity.",
    "Fifth Avenue scene — the wealthy socialites as puppet-like automatons.",
    "The IWW — the radical labour union that rejects Yank as too violent.",
    "The gorilla — the only entity that 'accepts' Yank; Yank is killed when he opens its cage.",
    "Eugene O'Neill (1888-1953) — Nobel Prize for Literature 1936; the father of American drama."
  ]
});

addText({
  "id": "sun-also-rises",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Novel",
  "title": "The Sun Also Rises",
  "author": "Ernest Hemingway",
  "year": 1926,
  "summary": "The Sun Also Rises, published in 1926, was Ernest Hemingway's first major novel and the defining text of the Lost Generation. Set in the 1920s, it follows a group of American and British expatriates travelling from Paris to Pamplona, Spain, for the bullfighting festival.\n\nThe narrator is Jake Barnes, an American journalist living in Paris who was wounded in World War I in such a way as to leave him sexually impotent. He is in love with Lady Brett Ashley, a beautiful, promiscuous English woman who loves him in return but cannot commit to a relationship because of the nature of his injury. Jake's wound is both literal (the physical impotence) and metaphorical — it represents the damage done to a generation of men by the War.\n\nThe novel's characters include Robert Cohn (a Jewish-American writer in love with Brett), Bill Gorton (Jake's amiable friend), Michael Campbell (Brett's fiancé), and Pedro Romero (the young Spanish bullfighter with whom Brett has an affair during the Pamplona festival).\n\nThe novel's action culminates in Pamplona, where the fiesta atmosphere provides a backdrop for the emotional crises of the characters. Cohn fights with everyone because of his jealousy over Brett; Romero and Brett begin their affair; the group disintegrates. Jake, though damaged and unable to act as Brett's lover, remains the novel's moral centre — his knowledge of how to live well (fishing, good food, drink, watching bullfighting) provides the only positive values the novel offers.\n\nThe novel's epigraph — 'You are all a lost generation' (attributed to Gertrude Stein) — frames the story as a document of its time: the generation shaped by World War I, cut off from the traditional values that the War had destroyed, adrift in a world whose meaning they cannot reconstruct.",
  "themes": [
    {
      "title": "The Lost Generation — Post-War Disillusionment",
      "detail": "The Sun Also Rises is the defining novel of the Lost Generation — the generation of Americans who came of age during or just after World War I and who found that the War had destroyed the traditional values that had previously given life meaning.\n\nJake Barnes's wound is both literal and symbolic. His physical impotence represents the broader damage done to his generation by the War. He has been cut off from the possibility of a fully human life by the violence and arbitrariness of modern warfare. This wound is not a private tragedy but a representative one.\n\nThe characters' constant movement — Paris to Pamplona, Pamplona back to Paris — represents their inability to settle, to commit, to belong anywhere. They are expatriates in the most fundamental sense: exiled from a version of themselves and a set of values that no longer exist. Their drinking, their infidelities, their quarrels and reconciliations — all this is the behaviour of people who cannot find a stable framework of meaning.\n\nThe novel's title comes from Ecclesiastes: 'The sun also rises, and the sun goes down, and hastens to his place where he arose.' This biblical epigraph suggests the cyclical nature of experience — endless repetition without progress or meaning. The Lost Generation lives in this cycle: pleasure and pain, drinking and hangovers, love affairs that go nowhere."
    },
    {
      "title": "The Iceberg Theory — Style and Restraint",
      "detail": "The Sun Also Rises is the first full demonstration of what Hemingway called his 'iceberg theory' of fiction — the principle that the dignity of a story's movement comes from the writer's knowledge of what to leave out. If a writer knows what he is leaving out, the reader will feel the omitted material as strongly as if it had been stated.\n\nThe novel's surface — the dialogue, the descriptions of eating and drinking and travelling — is remarkably spare. Characters rarely describe their feelings directly; emotions are conveyed through action, through what is left unsaid, through the gaps in dialogue. Jake's love for Brett, his anguish at his inability to act on that love — none of this is stated explicitly. It is conveyed through what Jake notices, through the quality of his attention.\n\nThe bullfighting sequences are among the novel's most celebrated passages and the clearest demonstrations of the iceberg theory. Hemingway describes the bullfighting with precise technical knowledge — the movements of the matador, the quality of the bull — and through this precision conveys, without stating, the values that make bullfighting significant: courage, technical mastery, the willingness to confront danger and death with grace.\n\nThe iceberg theory means that the novel is also about what is not said: about the wound that is never explicitly described, about the love that is never consummated, about the values that are present by implication rather than by statement."
    }
  ],
  "quotes": [
    {
      "text": "Oh, Jake, we could have had such a damned good time together.",
      "sig": "Brett's final words to Jake — a statement of loss, of what might have been. The conditional tense ('could have had') acknowledges the impossibility."
    },
    {
      "text": "Isn't it pretty to think so?",
      "sig": "Jake's response to Brett — the novel's famous final line. 'Pretty' carries a double meaning: beautiful to imagine, but also naive and sentimental. Jake knows that the 'damned good time' they might have had is an illusion. Stoic, ironic, devastated."
    }
  ],
  "importantQuestions": [
    "Discuss The Sun Also Rises as a novel of the Lost Generation.",
    "Analyse the character of Jake Barnes.",
    "Discuss Hemingway's iceberg theory with reference to The Sun Also Rises.",
    "How does Hemingway present the theme of post-war disillusionment?",
    "Discuss the significance of the bullfighting sequences.",
    "Write a character sketch of Lady Brett Ashley."
  ],
  "rememberPoints": [
    "Published 1926 — Hemingway's first major novel.",
    "Set in 1920s Paris and Pamplona — the world of American expatriates in Europe.",
    "The Lost Generation — the epigraph attributed to Gertrude Stein.",
    "Jake Barnes — sexually impotent war veteran; narrator; in love with Brett but unable to act on it.",
    "Lady Brett Ashley — beautiful, promiscuous, independent; loves Jake but cannot commit to him.",
    "The iceberg theory — what is left out is felt as strongly as what is stated.",
    "The bullfighting — courage, technical mastery, confronting danger with grace; what the Lost Generation has lost.",
    "'Isn't it pretty to think so?' — the novel's famous final line; stoic, ironic, devastated.",
    "Ernest Hemingway (1899-1961) — Nobel Prize for Literature 1954."
  ]
});

addText({
  "id": "seize-the-day",
  "paper": "241111",
  "paperTitle": "American Literature: Fiction & Drama",
  "type": "Novel",
  "title": "Seize the Day",
  "author": "Saul Bellow",
  "year": 1956,
  "summary": "Seize the Day is a short novel by Saul Bellow, published in 1956. It takes place over a single day in the life of Tommy Wilhelm — a failed salesman in his forties living in a New York hotel — and is widely regarded as one of Bellow's finest achievements: a concentrated, psychologically intense exploration of failure, suffering, and the possibility of redemption.\n\nTommy Wilhelm is a man in crisis: he has separated from his wife; he has lost his job; he is financially desperate; his elderly father, Dr. Adler, lives in the same hotel but refuses to help him financially or emotionally.\n\nThe novel's central relationship is between Tommy and his father Dr. Adler. Dr. Adler is a retired physician — successful, self-controlled, respected by the other hotel residents. He is deeply embarrassed by Tommy's failure and by Tommy's emotional neediness. Their relationship is one of the most painful father-son relationships in American literature.\n\nThe novel's other central relationship is between Tommy and Dr. Tamkin — a mysterious, possibly fraudulent financial advisor who convinces Tommy to invest his last money in commodities trading. Tamkin is a charlatan, a talker, a manipulator — but he also speaks profound truths about the human psyche. His distinction between the 'real soul' and the 'pretender soul' — the authentic self and the false self constructed for social survival — is the novel's central philosophical claim.\n\nThe novel ends with Tommy losing all his money when the commodities trade collapses. Wandering the streets, he finds himself carried by the crowd into a funeral chapel, where he weeps uncontrollably at the coffin of a stranger — weeping for himself, for his failures, for the life he has wasted. The weeping is his catharsis — 'the waters of his heart and soul came loose.'",
  "themes": [
    {
      "title": "Failure, the American Dream, and the Real Soul",
      "detail": "Seize the Day is a devastating portrait of a particular kind of American failure — the man who has not succeeded in the way that American culture demands success, and who is therefore seen (by himself and by others) as a failure as a human being.\n\nTommy Wilhelm's failure is multiple: professional, financial, and familial. These failures are presented not as the result of moral weakness but as the product of bad luck, bad choices, and above all the gap between Tommy's authentic self and the persona he has tried to construct for the American marketplace.\n\nDr. Tamkin's distinction between the 'real soul' and the 'pretender soul' is the novel's central intellectual framework. The pretender soul is the false self that human beings construct for social survival — the persona that performs success and confidence for the benefit of others. The real soul is the authentic self beneath this performance — needier, more confused, more emotional, more genuinely human. Tommy's tragedy is that his pretender soul is inadequate; his real soul keeps breaking through.\n\nThe American Dream — the promise of success available to all Americans — is both the context and the antagonist of the novel. Tommy has tried to live by the Dream; he has failed; and his failure has been compounded by the Dream's implicit verdict: if you have not succeeded, it is your own fault."
    },
    {
      "title": "The Funeral Ending and Catharsis",
      "detail": "The novel's ending — Tommy weeping at a stranger's funeral — is one of the most remarkable endings in American fiction. Tommy has wandered into a funeral chapel by accident, carried by the crowd, and finds himself sobbing over the coffin of a man he has never met.\n\nThe weeping is cathartic — 'the waters of his heart and soul came loose.' Tommy weeps for himself, for his failures, for the gap between the life he has lived and the life he wanted. The stranger's death becomes the occasion for his own grief, his own recognition of mortality and waste.\n\nBellow presents this catharsis ambiguously. Tommy is weeping in a funeral chapel for a stranger, surrounded by mourners who do not know him. His grief is real and profound — it is the most genuine thing he has felt all day. But it is also slightly absurd: the occasion for his catharsis is entirely accidental, entirely unconnected to his actual situation.\n\nThe novel's final image — Tommy sinking into the funeral crowd, weeping uncontrollably, reaching 'the consummation of his heart's ultimate need' — is both a moment of genuine spiritual release and a deeply ironic one. Tommy has found something — a depth of feeling, a confrontation with mortality — in the most unlikely of places. Whether this catharsis will change anything is left open."
    }
  ],
  "quotes": [
    {
      "text": "He was assigned to the suffering side of the world.",
      "sig": "The narrator's characterisation of Tommy — the sense that some people are simply more vulnerable to suffering than others, that suffering is not simply the product of failure but of a certain kind of sensitive, permeable selfhood."
    },
    {
      "text": "You're a grown man, you're a matured individual... I haven't got the money to lend you. You have to carry on.",
      "sig": "Dr. Adler's refusal to help Tommy — delivered in the coldest possible terms, dressed as reason and practicality. This refusal is the emotional climax of the novel's father-son relationship."
    }
  ],
  "importantQuestions": [
    "Discuss Seize the Day as a novel about failure and the American Dream.",
    "Analyse the relationship between Tommy Wilhelm and his father Dr. Adler.",
    "Discuss the significance of Dr. Tamkin's distinction between the 'real soul' and the 'pretender soul'.",
    "Write a character sketch of Tommy Wilhelm.",
    "Discuss the significance of the novel's ending — Tommy weeping at a stranger's funeral.",
    "How does Bellow present the theme of suffering in the novel?"
  ],
  "rememberPoints": [
    "Published 1956 — Bellow's fifth novel; widely regarded as one of his finest achievements.",
    "Takes place over a single day — concentrated, psychologically intense.",
    "Tommy Wilhelm — failed salesman in his forties; separated, broke, emotionally desperate.",
    "Dr. Adler — Tommy's father; successful, self-controlled, deeply embarrassed by Tommy's failure.",
    "Dr. Tamkin — mysterious financial advisor; charlatan but also profound observer of the human psyche.",
    "The 'real soul' and 'pretender soul' — Tamkin's distinction; authentic self vs. social performance.",
    "The commodities trading loss — Tommy's last money gone.",
    "The funeral ending — Tommy weeping at a stranger's coffin; catharsis, grief, possible beginning.",
    "Saul Bellow (1915-2005) — Nobel Prize for Literature 1976."
  ]
});

addText({
  "id": "iliad",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Epic Poem",
  "title": "Iliad",
  "author": "Homer",
  "year": 762,
  "summary": "The Iliad is an ancient Greek epic poem attributed to Homer, believed to have been composed in the 8th century BCE. It tells the story of a few weeks near the end of the ten-year Trojan War — specifically the events surrounding the wrath of Achilles, the greatest Greek warrior.\n\nThe poem opens with the declaration of its theme: 'Sing, goddess, the anger of Achilles son of Peleus.' Achilles has quarrelled with Agamemnon (the commander of the Greek forces) over a captive woman. Agamemnon has appropriated Achilles's war prize (Briseis), and Achilles in fury withdraws from the fighting. His withdrawal allows the Trojans, led by Hector (King Priam's son), to push the Greeks back to their ships.\n\nThe poem follows the consequences of Achilles's absence: many Greeks are killed; Patroclus, Achilles's closest friend, begs to be allowed to fight wearing Achilles's armour. Achilles agrees, but Patroclus is killed by Hector. Patroclus's death brings Achilles back to the war — not for Greek victory but for vengeance. He reconciles with Agamemnon, receives divine armour made by Hephaestus (described in the famous 'Shield of Achilles' passage), and returns to battle.\n\nThe poem's climax is Achilles's killing of Hector in single combat outside the walls of Troy. Achilles then dishonours Hector's body by dragging it around Patroclus's funeral pyre. The poem ends with the remarkable scene of Priam visiting Achilles's tent in secret, begging for the return of his son's body. Achilles is moved by pity and grief — he sees in Priam's grief a reflection of his own father's grief — and returns Hector's body. The poem ends with Hector's funeral.",
  "themes": [
    {
      "title": "Wrath, Honor, and the Costs of War",
      "detail": "The Iliad is a poem about wrath — specifically the wrath of Achilles and its devastating consequences. But it is also, and more profoundly, a poem about the costs of war: the death of young men, the grief of parents, the destruction of communities, and the ultimate futility of military glory.\n\nAchilles's wrath begins as a matter of honour (his war prize has been taken) but becomes something more consuming after Patroclus's death: it becomes grief transformed into rage, the need to punish the world for the loss of the person he loved most.\n\nBut the Iliad does not simply celebrate heroic wrath. It also shows its consequences: the deaths of countless warriors on both sides; the grief of the women left behind. Hector — the Trojans' greatest defender, a man fighting for his city and his family — is presented with as much dignity and sympathy as Achilles. His farewell to his wife Andromache and their son Astyanax is one of the most emotionally devastating passages in ancient literature.\n\nThe poem's moral complexity is most visible in the final book, when Priam comes to Achilles to beg for his son's body. Achilles — the most terrifying warrior in the poem — weeps with Priam, recognising their shared grief. Beyond the war's categories of Greek and Trojan, winner and loser, there is a shared human experience of loss and love."
    },
    {
      "title": "The Gods, Fate, and the Heroic Code",
      "detail": "The Iliad presents a world in which the gods are actively involved in human affairs — taking sides, interfering in battles, protecting their favourites. But even the gods cannot override fate: Achilles will die young; Troy will fall; these are fixed. The gods can influence the details but not the destiny.\n\nThe heroic code of the Iliad centres on honour (timé) — the social recognition that a warrior's deeds deserve. This is not internal moral virtue but external social recognition: honour is what others give you. Achilles's fury begins when his honour is violated by Agamemnon.\n\nBut the poem also shows the limitations of this heroic code. Achilles achieves the greatest glory (killing Hector) but at the greatest cost (Patroclus's death, his own impending death). Hector, the more domestically rooted hero (he has a wife and child; he is fighting for his city rather than for personal glory), is presented as more humanly complete than Achilles — but he dies.\n\nThe poem's gods are both majestic and somewhat comic — they quarrel among themselves, they are moved by personal preference and family loyalty rather than by justice. Zeus, the king of the gods, is bound by fate even while he presides over it."
    }
  ],
  "quotes": [
    {
      "text": "Sing, goddess, the anger of Achilles son of Peleus, / that brought countless ills upon the Achaeans.",
      "sig": "The epic's invocation — the first line of Western literature. The theme is announced immediately: anger (menis), its cause, and its consequences."
    },
    {
      "text": "As is the generation of leaves, so is that of humanity. / The wind scatters the leaves on the ground, but the live timber / burgeons with leaves again in the season of spring returning. / So one generation of men will grow while another dies.",
      "sig": "Glaukos's speech to Diomedes — one of the Iliad's most celebrated passages. The comparison of human generations to leaves is one of the oldest and most resonant similes in world literature."
    },
    {
      "text": "I put my lips to the hands of the man who killed my son.",
      "sig": "Priam's words to Achilles — the poem's most emotionally devastating moment. The father who kisses the hands of his son's killer: an act of extraordinary humility and love."
    }
  ],
  "importantQuestions": [
    "Discuss the theme of wrath and its consequences in the Iliad.",
    "Analyse the character of Achilles — is he a hero or a tragic figure?",
    "Discuss the character of Hector as a foil to Achilles.",
    "How does Homer present the relationship between gods and humans in the Iliad?",
    "Discuss the significance of the final book of the Iliad — Priam's visit to Achilles.",
    "What is the heroic code in the Iliad and what are its limitations?"
  ],
  "rememberPoints": [
    "Attributed to Homer — 8th century BCE.",
    "The Iliad and the Odyssey are the foundational texts of Western literature.",
    "The poem covers a few weeks near the end of the ten-year Trojan War.",
    "The central theme is the wrath (menis) of Achilles — announced in the first line.",
    "Patroclus's death brings Achilles back to war — grief transformed into fury.",
    "Hector — the Trojans' greatest defender; killed by Achilles; presented with dignity and sympathy.",
    "The Shield of Achilles — a famous ecphrasis (description of a work of art within the poem).",
    "The final book — Priam begs for Hector's body; Achilles weeps with him; they share grief.",
    "Fate (moira) — even the gods cannot override fate."
  ]
});

addText({
  "id": "agamemnon",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "Agamemnon",
  "author": "Aeschylus",
  "year": 458,
  "summary": "Agamemnon is the first play of Aeschylus's trilogy the Oresteia, produced in Athens in 458 BCE. It is the earliest surviving complete Greek tragedy and one of the greatest works of world drama.\n\nThe play tells the story of the return of Agamemnon, King of Argos, from Troy — and his murder by his wife Clytemnestra and her lover Aegisthus. A Watchman on the palace roof waits for the signal fire announcing the fall of Troy. When he announces the fall, his opening speech hints at dark things in the house: 'an ox has stepped on my tongue' (he dare not say what he knows).\n\nThe Chorus of Argive elders reflects on the causes of the war and on the moral law of Zeus — 'he who acts must suffer,' the law of retribution. Clytemnestra welcomes Agamemnon home with elaborate ceremony, laying a purple carpet for him to walk on — a gesture both of honour and of hubris (purple carpets were for the gods, not for men). Agamemnon's acceptance of this honour signals his fatal pride.\n\nCassandra, the Trojan prophetess brought as Agamemnon's captive, has a vision of the murders that have taken place in the house and are about to occur. She prophesies her own death and Agamemnon's, but the Chorus does not understand her. She goes into the palace knowingly to meet her death.\n\nFrom inside the palace, the audience hears Agamemnon's cries as he is killed. Clytemnestra emerges to justify the murder: she killed Agamemnon in revenge for his sacrifice of their daughter Iphigenia before the Trojan War. Aegisthus also justifies the killing as revenge for his family's suffering. The Chorus threatens revolt; the new rulers silence them. The play ends with the prophecy that Orestes (Agamemnon's son) will return to avenge his father.",
  "themes": [
    {
      "title": "Justice, Revenge, and the Cycle of Violence",
      "detail": "Agamemnon is the first act of a drama about the cycle of violence — the way in which each act of revenge creates the conditions for the next. The play is the beginning of a chain: Agamemnon sacrificed Iphigenia; Clytemnestra killed Agamemnon; Orestes will kill Clytemnestra. Each killing is both a crime and a justice — and neither characterisation is adequate on its own.\n\nThe moral law that the Chorus identifies — 'he who acts must suffer' (pasei pathein) — is not simply the law of revenge but the law of consequence: actions have consequences, and the consequences fall on the agent. This law is both a moral law (justice demands that wrongdoers suffer) and a tragic law (suffering falls on the innocent as well as the guilty).\n\nClytemnestra's justification for killing Agamemnon is both comprehensible and horrifying. Agamemnon sacrificed their daughter Iphigenia — this was a real crime. But her method of revenge — adultery, deception, murder — is also a crime. The play does not allow a simple moral verdict.\n\nThe purple carpet scene is the play's central visual image of hubris — the pride that leads to destruction. Clytemnestra's cunning rhetoric persuades Agamemnon to walk on what belongs to the gods. His acceptance of the divine honour is both a symptom and a cause of his destruction."
    },
    {
      "title": "Clytemnestra — The Play's True Protagonist",
      "detail": "Although the play is named for Agamemnon, its true protagonist is Clytemnestra — one of the most powerful and most fully realised female figures in ancient drama. She is brilliant, ruthless, and self-justifying — a woman who has taken power in a man's world and who uses that power with terrifying effectiveness.\n\nClytemnestra's control of the play's language is remarkable. She greets Agamemnon with a speech of elaborate courtesy that is also a subtle act of domination — she makes him walk on the purple carpet against his better judgment. She addresses the Chorus with a cool rationality that constantly exceeds theirs.\n\nHer motives are genuinely complex: she has genuine grief for Iphigenia; she has genuine anger at Agamemnon's betrayal (bringing home Cassandra); she has political ambitions; she has love for Aegisthus. These are not simple, unmixed motivations but the complex mixture of love, grief, ambition, and resentment that constitutes a real human psychology.\n\nClytemnestra is one of ancient drama's great transgressor figures — a woman who has violated the social order by taking a lover, by assuming political power, and by killing her husband. The play presents her transgression with full dramatic force and without simple condemnation."
    }
  ],
  "quotes": [
    {
      "text": "He who acts must suffer — this is ancient wisdom.",
      "sig": "The Chorus's statement of the play's central moral law — pasei pathein. Every act has consequences; suffering falls on the one who acts. This law drives the cycle of revenge that spans the Oresteia."
    },
    {
      "text": "Zeus, whoever Zeus may be — if that name pleases him — by that name I call on him.",
      "sig": "The Chorus's uncertain prayer — even the god's name is uncertain. This theological uncertainty is characteristic of Aeschylean tragedy."
    }
  ],
  "importantQuestions": [
    "Discuss Agamemnon as the first play of the Oresteia trilogy.",
    "Analyse the theme of justice and revenge in Agamemnon.",
    "Discuss the character of Clytemnestra as the play's protagonist.",
    "What is the significance of the purple carpet scene?",
    "Discuss the role of the Chorus in Agamemnon.",
    "How does Aeschylus present the theme of hubris in the play?"
  ],
  "rememberPoints": [
    "Performed 458 BCE in Athens — the earliest surviving complete Greek tragedy.",
    "The first play of the Oresteia trilogy — followed by The Libation Bearers and The Eumenides.",
    "The purple carpet scene — Agamemnon's acceptance of divine honour; hubris leading to destruction.",
    "Clytemnestra — the play's true protagonist; brilliant, ruthless, complex.",
    "Cassandra — the prophetess who sees the future but is not believed; goes to her death with full knowledge.",
    "'He who acts must suffer' — pasei pathein; the law of consequence driving the cycle of revenge.",
    "Aeschylus (c. 525-456 BCE) — the father of tragedy; introduced the second actor, enabling dialogue.",
    "The Oresteia ends with the establishment of the Athenian jury system — justice replacing personal revenge."
  ]
});

addText({
  "id": "medea",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "Medea",
  "author": "Euripides",
  "year": 431,
  "summary": "Medea is a tragedy by Euripides, first performed in Athens in 431 BCE. It tells the story of Medea, a foreign princess and powerful sorceress who, having used her magic to help Jason win the Golden Fleece, is abandoned by him when he decides to make a politically advantageous marriage to the princess of Corinth.\n\nThe play opens with Medea in Corinth, weeping and refusing food after Jason's abandonment. Her nurse and the Chorus of Corinthian women fear what she might do — she is a formidable woman, capable of terrible things. Creon, the King of Corinth, arrives to banish Medea and her children from Corinth, fearing her power. Medea begs for one day's grace, which Creon reluctantly grants.\n\nIn that single day, Medea carries out her revenge. She sends gifts to the new bride — a robe and crown poisoned with magic — which kill both the princess and Creon when they touch them. Then, in the play's most shocking act, she kills her own children — the children she has borne Jason — to deny him the continuation of his bloodline and to inflict the deepest possible wound.\n\nThe play ends with Medea escaping in a chariot drawn by dragons (given to her by her grandfather Helios, the sun god), holding the bodies of her children, while Jason rages below. She will go to Athens, under the protection of King Aegeus.\n\nMedea is one of the most disturbing and most morally complex plays in the ancient canon. Its protagonist is simultaneously a victim of male betrayal and a perpetrator of infanticide — a woman with genuine grievances who uses those grievances to justify an act of monstrous violence.",
  "themes": [
    {
      "title": "Betrayal, Revenge, and the Question of Justice",
      "detail": "Medea is a play about the relationship between betrayal and revenge — and about how far revenge, even when justified by genuine betrayal, can legitimately go. Jason's betrayal of Medea is genuine and severe: she gave up everything for him (her homeland, her family, her social identity); she used her magic to help him achieve his goals; she bore him children. His abandonment for a more advantageous marriage is a profound breach of faith.\n\nMedea's first act of revenge — the poisoned gifts that kill the princess and Creon — is extreme but comprehensible within the framework of Greek ideas about justice. Her enemies have harmed her; she harms them in return.\n\nThe killing of her children is something else entirely. It is not a symmetrical revenge — Jason has not harmed the children. The infanticide is an act of monstrous excess. Medea knows this: she debates the act within herself, weeping, before she carries it out. The play shows her as fully conscious of the horror of what she is doing.\n\nEuripides's moral argument is complex. He does not simply condemn Medea — her grievances are real, and Jason is presented as cold and calculating. But he also does not endorse her revenge — the infanticide is presented as a transgression beyond any possible justification."
    },
    {
      "title": "Medea as Outsider — Gender, Race, and Social Exclusion",
      "detail": "Medea's situation at the beginning of the play is one of total social isolation. She is a foreigner (from Colchis, on the Black Sea) in a Greek city; she has no family or social network in Corinth; she has given up everything to follow Jason and is now being cast aside.\n\nHer foreignness is crucial to the play's social dynamics. She is a barbarian in a Greek city, dependent entirely on Jason's social standing for her own social existence. When Jason abandons her, she has literally nowhere to go — until Aegeus offers her refuge.\n\nThe Chorus of Corinthian women is somewhat sympathetic to Medea — they understand her grievance — but their sympathy has limits. They cannot endorse the infanticide; at that point, they cease to be her advocates.\n\nThe play can be read as a critique of the social position of women in ancient Greece — utterly dependent on their husbands, with no legal standing of their own, unable to protect themselves from exactly the kind of abandonment Jason inflicts. Medea's monstrousness is partly the product of her social situation: she has no legitimate means of redress, no legal recourse, no social support."
    }
  ],
  "quotes": [
    {
      "text": "Of all things which are living and can form a judgment / we women are the most unfortunate creatures.",
      "sig": "Medea's speech to the Chorus on the position of women in marriage — they must submit to a stranger (their husband), with no means of knowing whether they have chosen well. A feminist avant-la-lettre moment in ancient drama."
    },
    {
      "text": "Do not weep; do not try to stop me. / I know my children must die... This must be done.",
      "sig": "Medea's resolution to kill her children — she debates with herself, she weeps, she feels the full horror of what she is about to do. But she does it anyway."
    }
  ],
  "importantQuestions": [
    "Discuss Medea as a play about betrayal and revenge.",
    "Analyse the character of Medea — is she sympathetic, monstrous, or both?",
    "Discuss the significance of Medea's foreignness in the play.",
    "How does Euripides present the theme of justice in Medea?",
    "Discuss the role of the Chorus in Medea.",
    "Is Medea's infanticide understandable or simply monstrous? Discuss."
  ],
  "rememberPoints": [
    "First performed 431 BCE in Athens — Euripides's most celebrated and most controversial play.",
    "Medea is a foreign princess from Colchis — her outsider status is crucial to the play's social dynamics.",
    "Jason abandons Medea to marry the princess of Corinth — a politically advantageous match.",
    "The poisoned gifts — the robe and crown that kill the princess and Creon.",
    "The infanticide — Medea kills her own children to deny Jason his bloodline; the play's most shocking act.",
    "Medea escapes in a dragon chariot — she is not punished; justice is not served.",
    "The play can be read as a critique of women's social position in ancient Greece.",
    "Euripides (c. 480-406 BCE) — the most psychologically realistic of the three great Greek tragedians."
  ]
});

addText({
  "id": "the-frogs",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "The Frogs",
  "author": "Aristophanes",
  "year": 405,
  "summary": "The Frogs is a comedy by Aristophanes, performed in Athens in 405 BCE — just after the deaths of the two great tragic dramatists Sophocles and Euripides. It is one of the best-preserved and most celebrated of Aristophanes's eleven surviving comedies.\n\nThe premise: the god Dionysus (patron of theatre) is so distressed by the poor quality of the tragic poets still alive in Athens that he decides to go to the Underworld to bring back Euripides, his favourite tragic poet. He goes disguised as Hercules, accompanied by his slave Xanthias.\n\nThe comedy of the play's first half comes from Dionysus's cowardice and incompetence as he attempts to impersonate Hercules — he is alternately terrified and boastful, constantly swapping identities with his slave when the disguise becomes dangerous. The title refers to the chorus of frogs who sing 'Brekekekex koax koax' at the crossing of the Styx — one of the most famous comic choruses in ancient drama.\n\nIn the Underworld, Dionysus discovers that Euripides (recently arrived after his death) is challenging Aeschylus (who has held the seat of honour as the greatest tragedian) for the throne of tragedy. Dionysus must adjudicate the contest between them. The second half of the play is a literary critical debate — the Agon — in which Euripides and Aeschylus argue for the superiority of their respective dramatic styles.\n\nAeschylus argues that tragedy should be morally uplifting and should present noble heroes; Euripides argues that tragedy should be realistic and present ordinary people and their problems honestly. In the end, Dionysus decides to bring back Aeschylus rather than Euripides, because Athens needs the moral seriousness and civic commitment that Aeschylus represents.",
  "themes": [
    {
      "title": "Comedy, Criticism, and the Purpose of Art",
      "detail": "The Frogs is unique among ancient comedies in being a sustained meditation on the nature and purpose of tragic art. Aristophanes — himself a comic playwright — is making serious arguments about what art is for, using the comic frame of the Underworld contest.\n\nThe debate between Aeschylus and Euripides is both parody and genuine literary criticism. Aeschylus's style is parodied as grandiloquent and obscure. Euripides's style is parodied as trivialising and demoralising — he brings kings on stage dressed in rags, has nurses and old women speaking obscenely, and has corrupted Athenian morals with clever sophistry.\n\nBut behind the parody, Aristophanes is making genuine claims. His preference for Aeschylus is a preference for a particular vision of art's social function: art should make men better citizens, should inspire them with noble examples, should sustain the civic virtues that enable a city to survive. Euripides's realism, however dramatically sophisticated, is socially corrosive — it teaches clever rhetoric without moral substance.\n\nThe play is also a meditation on Athens's political crisis — written in 405 BCE, the year before Athens's final defeat in the Peloponnesian War. The question of which poet to bring back from the dead is a question about what kind of city Athens can be."
    }
  ],
  "quotes": [
    {
      "text": "Brekekekex koax koax.",
      "sig": "The chorus of frogs — the most famous comic chorus in ancient drama. The frogs' song at the crossing of the Styx is both comic and slightly unnerving — it is the sound of the underworld."
    },
    {
      "text": "A poet should conceal what is wicked and not bring it forward and not instruct in it, but teach what is noble.",
      "sig": "Aeschylus's argument for the moral purpose of art — the poet should be a teacher of civic virtue. This is Aristophanes's view of what art should do, expressed through the character of the older poet."
    }
  ],
  "importantQuestions": [
    "Discuss The Frogs as a comedy about the nature and purpose of art.",
    "Compare the positions of Aeschylus and Euripides in the Agon. Which does Aristophanes prefer?",
    "How does Aristophanes use comedy to make serious points about art and society?",
    "Discuss the character of Dionysus in The Frogs.",
    "What does The Frogs suggest about the relationship between art and civic life?"
  ],
  "rememberPoints": [
    "Performed 405 BCE in Athens — the year before Athens's final defeat in the Peloponnesian War.",
    "The only ancient comedy to win a second performance at the festival.",
    "Premise: Dionysus goes to the Underworld to bring back Euripides (recently dead).",
    "The chorus of frogs — 'Brekekekex koax koax' — one of the most famous comic choruses in ancient drama.",
    "The Agon: Euripides and Aeschylus debate the superiority of their dramatic styles.",
    "Dionysus chooses Aeschylus over Euripides — preferring moral seriousness over clever realism.",
    "Aristophanes (c. 446-386 BCE) — the greatest comic playwright of ancient Athens."
  ]
});

addText({
  "id": "hippolytus",
  "paper": "241113",
  "paperTitle": "Classics in Translation",
  "type": "Play",
  "title": "Hippolytus (Phaedra)",
  "author": "Seneca",
  "year": 54,
  "summary": "Seneca's Hippolytus (also known as Phaedra) is a tragedy written in the mid-first century CE. It retells the myth of Phaedra's fatal passion for her stepson Hippolytus — a myth also treated by Euripides in 428 BCE. Seneca's version is darker, more rhetorically intense, and more interested in the psychology of passion and guilt.\n\nPhaedra, wife of Theseus, has conceived an unnatural passion for Hippolytus, her stepson, who is devoted to the goddess Diana and to chastity. Phaedra's passion is presented as a curse inherited through her mother Pasiphae (who loved a bull) — a hereditary doom. In Seneca's version, Phaedra openly declares her passion to Hippolytus, who is horrified and rejects her with passionate rhetoric.\n\nPhaedra, in revenge for the rejection, accuses Hippolytus to Theseus (who has returned from the Underworld) of attempted rape. Theseus, believing the accusation, calls on Neptune (who has granted him three wishes) to punish Hippolytus. Neptune sends a bull from the sea that frightens Hippolytus's horses; Hippolytus is dragged to his death.\n\nWhen his dismembered body is brought back, Phaedra confesses the truth to Theseus and kills herself. Theseus is left with the knowledge that his curse has killed his innocent son.\n\nSeneca's play is distinguished from Euripides's version by its rhetorical intensity, its interest in Stoic philosophy (the dangers of passion and the importance of reason), and its graphic treatment of violence. Seneca's influence on Renaissance tragedy — especially on Elizabethan revenge tragedy — was enormous.",
  "themes": [
    {
      "title": "Passion, Reason, and Stoic Philosophy",
      "detail": "Seneca was a Stoic philosopher as well as a dramatist, and his tragedies are deeply shaped by Stoic ideas about the relationship between passion and reason. The central Stoic argument is that the passions — love, anger, fear, grief — are not simply emotions but cognitive errors, false judgments about what is truly good or bad. The wise man is governed by reason, not by passion.\n\nPhaedra embodies this Stoic diagnosis. She knows that her passion for Hippolytus is wrong — morally, legally, socially. She articulates this knowledge clearly: she struggles against the passion, she tries to resist it. But the passion is too strong. She is enslaved by it. In Stoic terms, she has allowed a false judgment to overwhelm the true one.\n\nHippolytus represents the opposite extreme — the man who has rejected passion entirely in favour of a life of chastity and rational virtue. But the play suggests that this rejection is also a form of imbalance. Hippolytus's absolute rejection of love makes him cold and somewhat inhuman; his priggish virtue provokes Phaedra's passion as much as it resists it.\n\nThe play's tragedy is that neither extreme — Phaedra's enslavement to passion, Hippolytus's rejection of it — leads to genuine human flourishing. Seneca's implicit Stoic argument is for the mean: the life governed by reason but not devoid of human feeling."
    },
    {
      "title": "Guilt, False Accusation, and the Consequences of Untruth",
      "detail": "One of the play's central moral themes is the catastrophic consequence of Phaedra's false accusation against Hippolytus. Her lie — that Hippolytus attempted to rape her — is both comprehensible and monstrous: comprehensible because she is acting from the wounded pride of rejection, monstrous because it leads directly to the death of an innocent person.\n\nTheseus's response to the accusation reveals the play's other great moral theme: the danger of acting in passionate anger without seeking the truth. Theseus does not investigate; he does not hear Hippolytus's defence; he acts instantly and violently. His passion (rage at his son's apparent betrayal) mirrors Phaedra's passion (love transformed into revenge). Both passions lead to disaster.\n\nThe play's ending — Phaedra's confession and suicide, Theseus's grief and guilt — stages the belated recognition that characterises Greek and Roman tragedy. The truth arrives too late. Hippolytus is already dead.\n\nSeneca's treatment is characteristically intense and rhetorical. The great speeches of accusation, lamentation, and confession are among the most elaborate and passionate in Roman drama. Seneca's influence on Renaissance tragedy — on Elizabethan revenge drama — was enormous: his rhetoric of passion, his graphic violence, and his intense psychological focus all became models for later dramatists."
    }
  ],
  "quotes": [
    {
      "text": "What madness is this? What fury drives me on? / Even in sin I know the face of virtue.",
      "sig": "Phaedra's statement of her own self-knowledge — she knows her passion is wrong, but she cannot resist it. This is the Stoic diagnosis of passion as cognitive error: she sees the truth but cannot act on it."
    },
    {
      "text": "Theseus, you are the innocent cause of your son's death.",
      "sig": "Phaedra's confession — she reveals to Theseus that he has killed his innocent son on the basis of her lie. The recognition arrives too late."
    }
  ],
  "importantQuestions": [
    "Discuss Seneca's Hippolytus as a Stoic tragedy.",
    "Analyse the theme of passion versus reason in the play.",
    "How does Seneca's treatment of the Phaedra myth differ from Euripides's?",
    "Discuss the theme of false accusation and its consequences in the play.",
    "Write a character sketch of Phaedra.",
    "Discuss Seneca's influence on Renaissance and Elizabethan tragedy."
  ],
  "rememberPoints": [
    "Written c. 50-54 CE — Seneca was a Roman Stoic philosopher and dramatist.",
    "Retells the myth also treated by Euripides in his Hippolytus (428 BCE).",
    "Phaedra's passion for Hippolytus — a hereditary curse through her mother Pasiphae.",
    "Hippolytus devoted to Diana and chastity — rejects Phaedra's declaration of love.",
    "Phaedra falsely accuses Hippolytus to Theseus — Theseus invokes Neptune's curse.",
    "Hippolytus dragged to death by his horses — bull from the sea sent by Neptune.",
    "Phaedra confesses and kills herself — Theseus left with knowledge of his role in his son's death.",
    "Seneca's Stoic philosophy: passion as cognitive error; reason as the proper guide of life.",
    "Seneca's influence on Renaissance tragedy — Elizabethan revenge drama drew heavily on his models.",
    "Seneca (c. 4 BCE - 65 CE) — Roman philosopher, dramatist, statesman; tutor to Nero."
  ]
});

addText({
  "id": "culture-and-imperialism",
  "paper": "241115",
  "paperTitle": "Literary Criticism",
  "type": "Critical Work",
  "title": "Culture and Imperialism",
  "author": "Edward Said",
  "year": 1993,
  "summary": "Culture and Imperialism (1993) is Edward Said's most sustained work of postcolonial literary and cultural criticism, following his earlier and more famous Orientalism (1978). Where Orientalism focused on how Western scholarship constructed the Middle East as an object of knowledge and domination, Culture and Imperialism extends this analysis to the relationship between Western literature — specifically the novel — and the history of European empire.\n\nSaid's central argument is that the great texts of 19th and early 20th century European literature — Jane Austen's Mansfield Park, Dickens's novels, Conrad's Heart of Darkness, Kipling's Kim — are not merely cultural products that happened to exist during the age of empire; they are works structurally shaped by imperial assumptions that, in turn, helped shape the cultural attitudes that made empire possible.\n\nSaid reads Jane Austen's Mansfield Park with particular attention. The Bertram family's wealth and social position depend on their plantation in Antigua — but this plantation is mentioned only in passing, never examined, never questioned. This silence is structural: the novel's entire social world is sustained by a colonial economy that the novel refuses to look at directly.\n\nSaid also develops his concept of 'contrapuntal reading' — a method of reading Western texts against the grain, attending not only to what they say but to what they silence, exclude, or marginalise. A contrapuntal reading of Mansfield Park hears both the dominant theme (the English country house, the social comedy) and the suppressed theme (the colonial economy that makes the country house possible).\n\nThe book's second major argument concerns the relationship between culture and resistance. Colonised peoples did not simply absorb Western cultural values passively — they engaged with them, contested them, and used the tools of Western culture (the novel, the epic, the lyric poem) to assert their own identities and claim their own histories.",
  "themes": [
    {
      "title": "Culture and Empire — The Novel as Colonial Document",
      "detail": "Said's most radical claim in Culture and Imperialism is that the great novels of the 19th century are works structurally shaped by imperial assumptions. They do not simply reflect empire passively; they actively participate in constructing the cultural attitudes that made empire possible.\n\nThe argument is not that the great novelists were conscious propagandists for empire. Jane Austen was not writing a defence of the slave trade when she wrote Mansfield Park. But she was writing within a cultural framework in which the colonial economy was simply assumed — taken for granted, built into the social world she described without being noticed or questioned. The Antigua plantation is the foundation of the Bertrams' social world; but it is not part of the novel's moral or social analysis.\n\nSaid's point is that this silence is not accidental or innocent. It reflects the degree to which empire had been normalised in early 19th-century British culture — so thoroughly absorbed into the social fabric that it required no justification, no attention, no moral examination.\n\nConrad's Heart of Darkness is another of Said's key texts. He acknowledges the novel's anti-colonial intent — Marlow's story is clearly a critique of Belgian colonial brutality. But he also argues, following Chinua Achebe, that Conrad's narrative reproduces colonial attitudes in its treatment of Africa and Africans. The anti-colonial critique is conducted from within a colonial epistemological framework."
    },
    {
      "title": "Contrapuntal Reading and the Recovery of Silenced Voices",
      "detail": "Said's methodological contribution in Culture and Imperialism is the concept of 'contrapuntal reading' — a way of reading Western texts that attends not only to their dominant themes but to what they exclude, silence, or marginalise. The metaphor is musical: a counterpoint is a melody that runs beneath and against the main melody, sometimes harmonising with it, sometimes contradicting it.\n\nA contrapuntal reading of Mansfield Park, for example, would hear not only the dominant melody (the social comedy of the English country house, the moral education of Fanny Price) but the suppressed counterpoint (the Antigua plantation, the colonial economy, the enslaved labour that makes the English social world possible). These two themes are in the novel simultaneously: the dominant one is what the novel is about, the suppressed one is what makes the novel possible.\n\nContrapuntal reading is also a method for reading colonial literature together with anti-colonial responses. Said argues that Kipling's Kim should be read alongside Indian nationalist writing that was happening simultaneously; that Conrad's Heart of Darkness should be read alongside Chinua Achebe's Things Fall Apart. Reading these texts together produces a richer and more honest account of the cultural history of empire.\n\nThe concept of contrapuntal reading has been enormously influential in postcolonial studies, providing a methodological framework for the recovery of silenced voices and suppressed histories from within the archive of Western cultural production."
    }
  ],
  "quotes": [
    {
      "text": "Contrapuntal reading... means reading a text with an understanding of what is involved when an author shows, for instance, that a colonial sugar plantation is seen as important to the process of maintaining a particular style of life in England.",
      "sig": "Said's definition of contrapuntal reading — attending to what is present in a text and to what is absent, to the dominant theme and to the suppressed counterpoint. Applied to Mansfield Park, it means hearing the Antigua plantation beneath the English country house."
    }
  ],
  "importantQuestions": [
    "Explain Said's concept of 'contrapuntal reading' with examples.",
    "Discuss Said's reading of Jane Austen's Mansfield Park in Culture and Imperialism.",
    "How does Said argue that Western literature is complicit in imperial ideology?",
    "Discuss Said's argument about culture and resistance in anti-colonial writing.",
    "Compare Said's approach with Arnold's or Eliot's — what are the major differences?",
    "Write a short note on Edward Said as a literary critic."
  ],
  "rememberPoints": [
    "Published 1993 — Said's most sustained work of postcolonial literary criticism.",
    "Follows Orientalism (1978) — extends its analysis from scholarship to literature.",
    "Central argument: the great European novels are structurally shaped by imperial assumptions.",
    "Key texts discussed: Mansfield Park (Austen), Heart of Darkness (Conrad), Kim (Kipling).",
    "'Contrapuntal reading' — attending to the dominant theme and the suppressed counterpoint simultaneously.",
    "The Antigua plantation in Mansfield Park — the colonial economy that the novel refuses to examine.",
    "Anti-colonial writers discussed: C.L.R. James, Chinua Achebe, Frantz Fanon, Aimé Césaire.",
    "Edward Said (1935-2003) — Palestinian-American scholar; the founding figure of postcolonial studies."
  ]
});

addText({
  "id": "rise-of-english",
  "paper": "241115",
  "paperTitle": "Literary Criticism",
  "type": "Critical Work",
  "title": "The Rise of English (from Literary Theory: An Introduction)",
  "author": "Terry Eagleton",
  "year": 1983,
  "summary": "'The Rise of English' is the opening chapter of Terry Eagleton's Literary Theory: An Introduction (1983), one of the most widely read works of literary theory in the English-speaking world. Eagleton is a Marxist literary critic, and in this chapter he offers a historical and ideological account of how 'English literature' as an academic discipline came to be established — and, crucially, what social and ideological functions it served.\n\nEagleton's central argument is that the study of English literature was not simply a natural academic development — an inevitable recognition of the cultural value of great literary texts. It was, rather, a deliberate ideological project, developed in response to specific historical circumstances: the decline of religion as a source of social cohesion and moral authority, and the rise of industrial capitalism with its associated social tensions and class conflicts.\n\nThe argument proceeds historically. In the mid-19th century, the Church of England was losing its hold on the working class. Religion had served as a powerful instrument of social control — teaching the poor to accept their lot, inculcating values of humility and deference. As religious authority declined, something else was needed to fill the ideological gap. Matthew Arnold provided the theoretical framework: he argued that culture — and specifically literature — could replace religion as a source of moral and spiritual values.\n\nEagleton traces how English literature was established as a university discipline in the late 19th and early 20th centuries, largely through the efforts of critics like F.R. Leavis and the Cambridge English school. He argues that the study of English literature served specific ideological functions: it created a sense of national cultural identity; it provided a common cultural heritage that could bridge class divisions; it inculcated liberal humanist values that were presented as universal but were actually the values of a specific class at a specific historical moment.\n\nThe chapter's conclusion is that literary criticism — and the study of literature in general — is never ideologically neutral. It always serves specific social interests, promotes specific values, and marginalises others. Eagleton's project is not to abandon literary criticism but to make its ideological dimensions visible.",
  "themes": [
    {
      "title": "Literature as Ideology — The Social Function of English Studies",
      "detail": "Eagleton's most provocative claim in 'The Rise of English' is that the academic study of literature is not a neutral intellectual activity but an ideological practice — one that serves specific social interests and promotes specific values.\n\nThe historical argument is precise. In Victorian Britain, as industrialisation transformed social relations and religion lost its hold on the working class, the ruling class needed new mechanisms of social cohesion and moral control. Matthew Arnold provided the theoretical justification: culture could perform the social function that religion had previously performed.\n\nEnglish literature as a discipline was particularly well-suited to this ideological function. Unlike the natural sciences or philosophy, literature could be presented as a vehicle for universally accessible moral and spiritual values. 'The best that has been thought and said' could be presented as the cultural heritage of all English people, regardless of class — a common patrimony that transcended class divisions even as it reinforced the cultural authority of those who defined what counted as 'the best.'\n\nEagleton also notes that English literature was first established as a serious academic subject not at Oxford or Cambridge but in the new mechanics' institutes and working-men's colleges that educated the working class. English literature was, from the beginning, an education for those who did not have access to the classical education of the ruling class. This origin shapes the discipline's ideological character: it was designed to civilise the working class, to give them a stake in the national culture."
    },
    {
      "title": "Eagleton's Marxist Critique and the Future of Literary Theory",
      "detail": "Eagleton's chapter is written from a Marxist perspective — one that sees cultural institutions not as neutral or universal but as part of the superstructure through which dominant classes maintain their ideological hegemony. This Marxist analysis does not simply dismiss literature or literary criticism as worthless; rather, it insists that literary criticism must become conscious of its own social position and ideological commitments.\n\nThe critique of liberal humanism — the ideology that underlies most academic literary criticism — is central to Eagleton's argument. Liberal humanism presents the values of great literature (sensitivity, individuality, moral complexity, the appreciation of beauty) as universal human values — available to all, transcending class and history. Eagleton argues that these are not universal human values but the particular values of a specific historical class (the bourgeoisie) — values presented as universal in order to naturalise and legitimate bourgeois hegemony.\n\nThe chapter's conclusion is not a call to abandon literary criticism but to transform it — to develop a literary criticism that is aware of its own ideological position, that reads texts not only for their aesthetic values but for their ideological content and their social functions.\n\nEagleton's position connects literary criticism to politics in a direct and explicit way that many literary critics find uncomfortable. His argument is that there is no politically neutral literary criticism — every critical practice, whether it knows it or not, serves specific social interests. The choice is not between political and non-political criticism but between criticism that is conscious of its politics and criticism that is not."
    }
  ],
  "quotes": [
    {
      "text": "Literature was the new religion, the spiritual complement to the order of industrial capitalism.",
      "sig": "Eagleton's characterisation of the ideological function of English literature in the 19th century — it replaced religion as a source of moral authority and social cohesion."
    },
    {
      "text": "The study of English was an ideology — a set of beliefs and practices that served the ruling class's need for social cohesion and cultural authority.",
      "sig": "Eagleton's central claim — the academic study of English literature is not a neutral intellectual practice but an ideological one, serving specific social interests."
    }
  ],
  "importantQuestions": [
    "Explain Eagleton's argument about the ideological function of English literature in 'The Rise of English'.",
    "How does Eagleton connect the rise of English studies to the decline of religion?",
    "Discuss Eagleton's critique of liberal humanism in literary criticism.",
    "Compare Eagleton's approach to literary criticism with Arnold's.",
    "What does Eagleton mean when he says that literary criticism is always ideological?",
    "Write a short note on Terry Eagleton as a literary critic."
  ],
  "rememberPoints": [
    "Published 1983 as the opening chapter of Literary Theory: An Introduction.",
    "Terry Eagleton — Marxist literary critic; one of the most influential critics of the 20th century.",
    "Central argument: English literature as an academic discipline serves an ideological function.",
    "Historical argument: literature replaced religion as a source of social cohesion in Victorian Britain.",
    "Arnold's role: he provided the theoretical justification for literature as a substitute for religion.",
    "English literature was first established in mechanics' institutes and working-men's colleges — education for the working class.",
    "Liberal humanism — the dominant ideology of academic literary criticism — presents bourgeois values as universal.",
    "Eagleton's Marxist critique: there is no politically neutral literary criticism.",
    "Literary Theory: An Introduction remains one of the most widely read works of literary theory in English."
  ]
});

addText({
  "id": "the-outsider",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Novel",
  "title": "The Outsider (The Stranger)",
  "author": "Albert Camus",
  "year": 1942,
  "summary": "The Outsider (L'Etranger in French; also translated as The Stranger) was published in 1942 by Albert Camus. It is one of the defining texts of 20th-century existentialism and absurdist philosophy.\n\nThe novel is narrated by Meursault, a French Algerian office worker living in Algiers. It is divided into two parts. The first part begins with the novel's famous opening: 'Mother died today. Or maybe yesterday; I can't be sure.' Meursault attends his mother's funeral, shows no visible grief, returns to Algiers, and immediately resumes his ordinary life — going to the beach, meeting his girlfriend Marie, watching a comedy film. His emotional detachment from everything is the novel's central characteristic.\n\nMeursault becomes involved with Raymond Sintès, a neighbour with a violent streak. Later, at the beach with Raymond and others, Meursault encounters an Arab man in an altercation. Later that day, alone on the beach, he encounters the Arab again. In an apparently motiveless act — 'because of the sun,' he will later say — Meursault shoots the Arab, then shoots him four more times.\n\nThe second part covers Meursault's trial. The prosecution builds its case not primarily around the crime itself but around Meursault's character — his failure to grieve at his mother's funeral, his attendance at a comedy film the next day, his apparent indifference to everything. He is convicted and sentenced to death, not because he is clearly guilty of premeditated murder but because he is morally alien to the values of the society judging him.\n\nIn his cell, Meursault is visited by a chaplain who tries to convince him to accept God and find consolation in religion. Meursault's fierce refusal is the novel's philosophical climax. He ends by opening himself to the 'gentle indifference of the world' — accepting the absurd with clarity and even with a kind of joy.",
  "themes": [
    {
      "title": "The Absurd and the Indifferent Universe",
      "detail": "The Outsider is the fictional embodiment of Camus's philosophy of the absurd, which he developed simultaneously in his essay The Myth of Sisyphus (1942). The absurd arises from the collision between the human desire for meaning and the universe's fundamental silence and indifference.\n\nMeursault is a man who has come to terms with the absurd by accepting the world on its own terms — as meaningless, purposeless, and indifferent. He does not mourn his mother because he accepts death as a natural fact, not as a tragedy requiring grief. He does not pretend to believe in God because he accepts the silence of the universe.\n\nThis acceptance of the absurd makes Meursault authentic but also makes him terrifying to the society around him. The society that puts him on trial is organised around shared fictions — the fiction that death is tragic, that grief is mandatory, that God gives life meaning. Meursault's refusal to participate in these fictions marks him as an outsider — an alien, a stranger.\n\nThe novel's title captures this quality: Meursault is l'étranger (also 'stranger,' 'foreigner,' 'alien') — not because he is a criminal but because he cannot perform the emotional and social conventions that society requires. His authenticity — his refusal to pretend — is precisely what makes him intolerable to a society built on pretending."
    },
    {
      "title": "Society, Judgment, and the Performance of Morality",
      "detail": "The novel's second part — the trial — is a brilliant and disturbing critique of the way in which social institutions judge individuals not on the specific acts they have committed but on their conformity to social and moral conventions.\n\nMeursault's trial is ostensibly about the murder of the Arab. But the prosecution's case turns almost entirely on Meursault's moral character — his failure to grieve at his mother's funeral, his resumption of a normal life afterward. The implicit argument is that a man who could behave this way at his mother's funeral is capable of cold-blooded murder.\n\nThis is a profound insight into how social judgment actually works. We do not judge people simply on the basis of specific acts — we judge them on the basis of whether they conform to the social and emotional norms that define a 'good person' in our culture. Meursault violates these norms so thoroughly that the court cannot see him as anything other than a monster.\n\nCamus is also making a point about the relationship between the judicial system and social ideology. The court presents itself as an instrument of objective justice. But what it actually judges is conformity to a particular set of social and moral norms. The 'justice' it dispenses is not universal but culturally specific — the justice of a particular society at a particular moment, dressed up as universal law.\n\nThe Arab who is killed remains nameless throughout the novel — 'the Arab' is how he is identified. This deliberate anonymisation has been criticised as reflecting the colonial blindness of the novel's narrative perspective."
    }
  ],
  "quotes": [
    {
      "text": "Mother died today. Or maybe yesterday; I can't be sure.",
      "sig": "The novel's famous opening — Meursault's emotional detachment established from the first sentence. His uncertainty about the date of his mother's death is not callousness but a form of radical honesty: he is not performing the conventional grief response."
    },
    {
      "text": "It was as if that great rush of anger had washed me clean, emptied me of hope; and, gazing up at the dark sky spangled with its signs and stars, for the first time, the first, I laid my heart open to the gentle indifference of the world.",
      "sig": "Meursault's final epiphany — his acceptance of the absurd and the universe's indifference. The 'gentle indifference' is not tragic but liberating: he is free from the illusions of meaning and the burden of hope."
    },
    {
      "text": "I had only a little time left and I didn't want to waste it on God.",
      "sig": "Meursault's refusal of the chaplain's consolation — a fierce, authentic rejection of the religious fiction."
    }
  ],
  "importantQuestions": [
    "Discuss The Outsider as an expression of Camus's philosophy of the absurd.",
    "Analyse the character of Meursault — is he a sympathetic figure?",
    "Discuss the significance of Meursault's trial in the novel.",
    "How does Camus present the theme of social conformity and judgment?",
    "Discuss The Outsider as a colonial novel — what is the significance of the Arab's anonymity?",
    "What does Meursault mean by 'the gentle indifference of the world'?"
  ],
  "rememberPoints": [
    "Published 1942 in French: L'Etranger — also translated as 'The Stranger.'",
    "The famous opening: 'Mother died today. Or maybe yesterday; I can't be sure.'",
    "Meursault — French Algerian office worker; emotionally detached, authentic, absurd hero.",
    "The murder of the Arab — apparently motiveless; 'because of the sun,' Meursault says.",
    "The trial — Meursault judged on his failure to grieve, not on the specific act of murder.",
    "The chaplain — refused by Meursault; he will not accept the consolation of God.",
    "'The gentle indifference of the world' — Meursault's acceptance of the absurd; his final liberation.",
    "The Arab remains nameless throughout — a significant colonial silence in the narrative.",
    "Camus published The Myth of Sisyphus (1942) simultaneously — the philosophical companion to the novel.",
    "Albert Camus (1913-1960) — Algerian-French writer; Nobel Prize for Literature 1957."
  ]
});

addText({
  "id": "mother-courage",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Play",
  "title": "Mother Courage and Her Children",
  "author": "Bertolt Brecht",
  "year": 1939,
  "summary": "Mother Courage and Her Children (Mutter Courage und ihre Kinder) was written by Bertolt Brecht in 1939 and first performed in Zurich in 1941. It is set during the Thirty Years' War (1618-1648) and follows Anna Fierling, known as Mother Courage, a canteen woman who travels with the armies selling provisions to soldiers.\n\nMother Courage is one of the most ambivalent protagonists in modern drama. She is a survivor — tough, practical, resourceful, and entirely committed to sustaining herself and her children through the war by selling provisions. She has three children: Eilif (by a Hungarian), Swiss Cheese (by a Swiss), and Kattrin (by a German, who left Kattrin mute after an assault). All three children will die in the course of the play.\n\nThe play is structured as a series of episodic scenes spanning twelve years of the war. Brecht uses the play's structure to make his Marxist argument: the war is not a moral catastrophe for which no one is responsible, but an economic system from which certain people profit. Mother Courage profits from the war — not greatly, but enough to survive. And her very profiting from the war contributes to its continuation.\n\nEach of Mother Courage's children dies because of the war and, implicitly, because of her inability to protect them from it. Kattrin is shot while beating a drum to warn a sleeping town of an impending attack — the play's most moving scene, the only genuinely selfless act in the play.\n\nAfter Kattrin's death, Mother Courage is left entirely alone. She harnesses herself to her wagon and drags it after the armies. The play ends with her walking alone, pursuing the war that has destroyed her family — unable or unwilling to learn the lesson that the play has staged for its audience.",
  "themes": [
    {
      "title": "The Alienation Effect (Verfremdungseffekt) and Epic Theatre",
      "detail": "Mother Courage and Her Children is Brecht's most celebrated application of his theory of 'epic theatre' — a form of drama fundamentally different from the Aristotelian tradition of emotional identification and catharsis.\n\nBrecht's epic theatre is designed not to produce emotional identification (where the audience loses itself in the characters' feelings) but critical distance (where the audience retains its ability to think rationally about what it is seeing). The central technique is the Alienation Effect (Verfremdungseffekt) — the deliberate making-strange of theatrical convention to prevent the audience from accepting what it sees as natural or inevitable.\n\nIn Mother Courage, the alienation effect operates through several techniques. The play is presented as a series of episodes with title cards announcing what will happen before it happens — so the audience can think about how it happens rather than simply wondering what will happen. Songs interrupt the action, creating distance and reflection. Mother Courage herself is designed to be simultaneously sympathetic (she is a mother trying to protect her children) and alienating (her commercial exploitation of the war makes her complicit in it).\n\nThe most powerful alienation technique is the play's ending. Mother Courage does not learn from her children's deaths. She harnesses herself to her wagon and follows the armies. This is not a tragic resolution (where the protagonist learns from suffering) but an anti-tragic one: the protagonist is incapable of learning, and the situation that destroyed her children will continue to destroy others."
    },
    {
      "title": "War, Commerce, and the Critique of Capitalism",
      "detail": "Mother Courage is Brecht's most sustained critique of the relationship between war and commerce — the way in which war is not simply a political or military phenomenon but an economic one, and the way in which individuals who profit from war are complicit in its continuation.\n\nMother Courage's wagon is the play's central symbol: it is both her home and her business. She sells provisions to soldiers, earns money from the war, and uses that money to keep herself and her children alive. The wagon is her livelihood and her trap: she cannot abandon the war because she depends on it economically.\n\nThis is Brecht's Marxist argument: individuals in a capitalist system are not simply free agents who can choose whether to participate in unjust economic arrangements. They are embedded in those arrangements, dependent on them for survival, shaped by them in their values. Mother Courage is not a bad person — she is a person who has internalised the logic of a system in which survival requires commercial participation in war.\n\nThe children's deaths all have economic dimensions. Swiss Cheese dies because he refuses to surrender the regimental cash box — his fidelity to his duty costs him his life. Eilif dies because a wartime virtue (military aggression) is a peacetime vice (murder). Kattrin dies warning the town of attack — the only selfless act in the play, by the only character without commercial interests."
    }
  ],
  "quotes": [
    {
      "text": "Whenever there are great virtues, it's a sure sign something's wrong.",
      "sig": "The Cook's ironic observation — in a world organised around war and commerce, the virtues (courage, loyalty, honesty) that people celebrate are the very qualities that get people killed. Brecht's dark joke about the relationship between morality and survival."
    },
    {
      "text": "I won't let you spoil my war for me. Destroys the weak, does it? Well, what does peace do for them, huh? War feeds its people better.",
      "sig": "Mother Courage's defence of the war — she needs the war to survive, and she has convinced herself that it is necessary. This is the play's central irony: the woman whose children are destroyed by the war cannot see the war as the cause of her destruction."
    },
    {
      "text": "Don't tell me peace has broken out when I've just gone and bought all these supplies.",
      "sig": "Mother Courage's comic horror at the news of peace — peace is an economic catastrophe for her. Captures the play's central argument with brutal clarity."
    }
  ],
  "importantQuestions": [
    "Discuss Mother Courage as an example of Brecht's epic theatre.",
    "Explain the Alienation Effect (Verfremdungseffekt) with reference to Mother Courage.",
    "Analyse the character of Mother Courage. Is she sympathetic or complicit?",
    "Discuss the theme of war and commerce in the play.",
    "What does the play suggest about the relationship between individual survival and systemic evil?",
    "Discuss the significance of the play's ending — Mother Courage harnessing herself to the wagon."
  ],
  "rememberPoints": [
    "Written 1939; first performed Zurich 1941; major production Berlin 1949 with Brecht's Berliner Ensemble.",
    "Set during the Thirty Years' War (1618-1648) — but clearly a commentary on World War II and war generally.",
    "Epic theatre — Brecht's alternative to Aristotelian tragedy; designed to produce critical distance, not emotional identification.",
    "The Alienation Effect (Verfremdungseffekt) — making-strange theatrical convention to prevent uncritical acceptance.",
    "Title cards, songs, episodic structure — all techniques of the alienation effect.",
    "Kattrin's death — the play's most moving scene; the only selfless act by the only character without commercial interests.",
    "The wagon — symbol of both survival and complicity; Mother Courage's home and her trap.",
    "The ending — Mother Courage harnesses herself to the wagon and follows the armies; she has not learned.",
    "Bertolt Brecht (1898-1956) — German playwright and poet; the most influential dramatist of the 20th century."
  ]
});

addText({
  "id": "crime-and-punishment",
  "paper": "241117",
  "paperTitle": "Continental Literature",
  "type": "Novel",
  "title": "Crime and Punishment",
  "author": "Fyodor Dostoyevsky",
  "year": 1866,
  "summary": "Crime and Punishment (Prestupleniye i nakazaniye) was published in 1866 in serial form in the Russian literary journal The Russian Messenger. It is Dostoyevsky's first great psychological novel — a profound exploration of guilt, suffering, and redemption through the story of Rodion Raskolnikov, a young student in St. Petersburg who murders a pawnbroker woman and her half-sister.\n\nRaskolnikov is a brilliant, impoverished former student who has developed a theory: that certain 'extraordinary' people — Napoleon, for example — have the right to transgress moral law for the greater good of humanity. He decides to test this theory by murdering Alyona Ivanovna, an old pawnbroker whom he regards as a louse — a parasitic, harmful presence who oppresses the poor people who bring their valuables to her.\n\nThe murder is committed in the novel's opening section. Raskolnikov kills the pawnbroker with an axe, and also kills her half-sister Lizaveta — a gentle, simple woman who arrives at the wrong moment. Raskolnikov escapes but is immediately plunged into a state of physical and psychological crisis — fever, delirium, guilt, and a progressive inability to sustain his theory.\n\nThe novel's main action covers the weeks following the murder. Raskolnikov is pursued not primarily by the police detective Porfiry Petrovich (who suspects him but cannot yet prove his guilt) but by his own conscience and his own contradiction: he has proved, by his inability to remain calm after the murder, that he is not an extraordinary individual but an ordinary one.\n\nThe central relationship is with Sonya Marmeladova — the daughter of a drunken official, who has become a prostitute to support her family. Sonya represents Christian humility, compassion, and suffering accepted as part of the human condition. She reads to Raskolnikov from the Gospel of John — the story of the raising of Lazarus — which becomes the novel's central symbolic moment.\n\nThe novel ends with Raskolnikov's confession and his departure for Siberia. Sonya follows him. The final pages describe the beginning of Raskolnikov's genuine conversion — the breaking open of his proud, isolated consciousness into genuine humility and the beginning of love.",
  "themes": [
    {
      "title": "Guilt, Consciousness, and the Failure of Rationalism",
      "detail": "Crime and Punishment is fundamentally a novel about the impossibility of purely rational ethics — about the failure of Raskolnikov's attempt to construct a moral theory that licenses murder, and about the overwhelming power of conscience and guilt that his theory cannot accommodate.\n\nRaskolnikov's theory — that extraordinary individuals have the right to transgress conventional morality — is a product of the 19th century's infatuation with great men and with utilitarian ethics. He has convinced himself that the murder of one 'louse' (the pawnbroker) is justified by the good that could be done with the money.\n\nBut from the moment of the murder, the theory fails. Raskolnikov expected to feel like an extraordinary individual — calm, superior, above ordinary human reactions. Instead he is overwhelmed by guilt, fever, and psychological collapse. He cannot maintain the rational detachment his theory requires. The murder has revealed not that he is extraordinary but that he is intensely, inescapably human.\n\nDostoyevsky's argument against rationalism is made not through philosophical argument but through psychological realism. He shows, from the inside, what happens to a consciousness that tries to act on a purely rational ethical theory. The result is not a purified, superior consciousness but a shattered one."
    },
    {
      "title": "Redemption, Suffering, and the Christian Vision",
      "detail": "Crime and Punishment is also a profoundly Christian novel — specifically a novel about the possibility of redemption through suffering. Dostoyevsky was a deeply Russian Orthodox Christian, and his vision of spiritual life was shaped by a tradition that valued suffering not as something to be avoided but as a vehicle for spiritual growth and purification.\n\nSonya Marmeladova is the novel's central embodiment of Christian virtue. She has accepted terrible degradation — prostitution — out of love for her family, and she bears this degradation with a humility and compassion that are the novel's moral counterweight to Raskolnikov's intellectual pride. Where Raskolnikov has tried to rise above ordinary humanity through his theory, Sonya has descended into the depths of human suffering and found love there.\n\nThe scene in which Sonya reads to Raskolnikov from the Gospel of John — the story of the raising of Lazarus — is one of the novel's most significant symbolic moments. Lazarus died and was raised from the dead by Christ; Raskolnikov, who is spiritually dead, must similarly be raised. The parallel is explicit: Sonya reads the story to Raskolnikov because she believes he is in the same condition as Lazarus, dead in his sins and capable of resurrection.\n\nThe novel's ending — Raskolnikov's confession, his imprisonment in Siberia, the beginning of his genuine conversion — is a narrative of spiritual resurrection. Raskolnikov's suffering in prison breaks through the proud, isolated consciousness that his theory had constructed and opens him to genuine human love."
    },
    {
      "title": "Porfiry Petrovich and the Dialectic of Detection",
      "detail": "Porfiry Petrovich — the detective who investigates the murder — is one of the great figures of Russian fiction and one of the most psychologically sophisticated investigators in all of literary crime fiction. His relationship with Raskolnikov is the novel's central intellectual drama.\n\nPorfiry suspects Raskolnikov from early on — he is too clever, too interested in the case, and his published article about 'extraordinary individuals' is essentially a confession of his worldview. But suspicion is not proof, and Porfiry's method is not conventional detective work but psychological cat-and-mouse.\n\nThe great conversations between Porfiry and Raskolnikov are masterpieces of intellectual sparring. Porfiry understands Raskolnikov's theory and engages with it seriously — not dismissing it but examining it, probing its weaknesses. He knows that Raskolnikov will eventually confess — not because he will be caught but because his own conscience will force it.\n\nPorfiry's final speech — in which he urges Raskolnikov to confess and accept his suffering — is not a conventional police appeal but something closer to pastoral care. He tells Raskolnikov that suffering will regenerate him, that the acceptance of punishment is the beginning of genuine life. This speech is both a detective's gambit and a genuine expression of Dostoyevsky's Christian philosophy."
    }
  ],
  "quotes": [
    {
      "text": "I didn't kill a human being, I killed a principle!",
      "sig": "Raskolnikov's attempt to maintain his theory after the murder — he killed not a person but a 'principle' (the principle of parasitic exploitation). But this rationalisation increasingly fails him."
    },
    {
      "text": "She reads to me about the raising of Lazarus.",
      "sig": "Raskolnikov's account of Sonya reading to him — the central symbolic passage of the novel. The raising of Lazarus is the novel's master metaphor: Raskolnikov is spiritually dead and must be raised through suffering and love."
    },
    {
      "text": "Life has taken the place of dialectics.",
      "sig": "The novel's near-final line — Raskolnikov's conversion is expressed in a rejection of the intellectual system (dialectics) that drove the murder. Life — felt, embodied, relational — has replaced abstract reasoning."
    }
  ],
  "importantQuestions": [
    "Discuss Crime and Punishment as a novel about guilt and the failure of rationalism.",
    "Analyse the character of Raskolnikov — what is his theory and why does it fail?",
    "Discuss the role of Sonya Marmeladova in the novel.",
    "How does Dostoyevsky present the theme of redemption through suffering?",
    "Discuss the significance of the Lazarus passage in the novel.",
    "Write a character sketch of Porfiry Petrovich.",
    "Discuss Crime and Punishment as a Christian novel."
  ],
  "rememberPoints": [
    "Published 1866 in serial form in The Russian Messenger.",
    "Raskolnikov's theory: extraordinary individuals have the right to transgress conventional morality.",
    "The murder: Alyona Ivanovna (the pawnbroker) and Lizaveta (her half-sister, an accidental victim).",
    "The theory fails: Raskolnikov's guilt and psychological collapse prove he is not 'extraordinary.'",
    "Sonya Marmeladova — a prostitute who supports her family; embodies Christian humility and love.",
    "The Lazarus passage — Sonya reads from the Gospel of John; the raising of the dead as the novel's master metaphor.",
    "Porfiry Petrovich — the detective who pursues Raskolnikov through psychological cat-and-mouse.",
    "The novel ends with Raskolnikov's confession, imprisonment in Siberia, and the beginning of conversion.",
    "'Life has taken the place of dialectics' — Dostoyevsky's rejection of rationalism in favour of lived experience.",
    "Fyodor Dostoyevsky (1821-1881) — one of the greatest novelists in world literature; deeply Russian Orthodox."
  ]
});

