// First five names are the featured cards. The rest are searchable support picks.
// Colors describe typical builds, including common splashes.
const decks = [
  {
    name: "Aristocrats", colors: "WBR", art: "Blood Artist", focus: 35,
    summary: "Sacrifice creatures for damage and life drain.",
    tags: "sacrifice sac outlets aristocrats rakdos mardu orzhov fodder death triggers tokens combo rally recursion",
    tips: [
      "Take a free sacrifice outlet early. Feed it tokens or creatures that come back from the graveyard.",
      "With Blood Artist in play, sacrifice your team, cast Rally the Ancestors, then sacrifice them all again."
    ],
    cards: "Blood Artist|Goblin Bombardment|Carrion Feeder|Zulaport Cutthroat|Rally the Ancestors|Cruel Celebrant|The Meathook Massacre|Jadar, Ghoulcaller of Nephalia|Mayhem Devil|Bloodsoaked Champion|Bloodghast|Nether Traitor|Viscera Seer|Gravecrawler|Darklight Phoenix|Voldaren Bloodcaster|Skullclamp|Priest of Forgotten Gods|Greater Gargadon|Hidden Stockpile|Lingering Souls|Marionette Apprentice|Juri, Master of the Revue|Pitiless Plunderer|Warren Soultrader|Phyrexian Tower|Shambling Ghast|Nested Shambler|Accursed Marauder|Diabolic Intent|Lethal Scheme|Bone Shards|Flare of Malice|Anax, Hardened in the Forge|Mons's Goblin Waiters|Umbral Collar Zealot|Blasting Station|Bridge from Below|Cabal Therapy|Spawning Pit|Midnight Reaper|Tidehollow Sculler|Mesmeric Fiend|Chandra, Acolyte of Flame|Bitterbloom Bearer"
  },
  {
    name: "Artifact Aggro", colors: "WU", art: "Arcbound Ravager", focus: 21,
    summary: "Build a swarm of cheap artifact creatures.",
    tags: "affinity robots equipment modular counters beatdown azorius white weenie steel metalcraft colorless constructs",
    tips: [
      "Start with free bodies and one-drops. Steel Overseer rewards a wide board, while Cranial Plating makes one flier lethal.",
      "Keep an artifact creature unblocked. Sacrifice Arcbound Ravager to itself to move its counters onto that attacker."
    ],
    cards: "Arcbound Ravager|Steel Overseer|Cranial Plating|Ornithopter|Nettlecyst|Mishra's Workshop|Memnite|Esper Sentinel|Ingenious Smith|Stoneforge Mystic|Gingerbrute|Vault Skirge|Ethersworn Canonist|Losheel, Clockwork Scholar|Michiko's Reign of Truth|Digsite Engineer|Master of Etherium|Thought Monitor|Metallic Mimic|Thieving Skydiver|Hangarback Walker|Marketback Walker|Stonecoil Serpent|Walking Ballista|Hope of Ghirapur|Signal Pest|Zabaz, the Glimmerwasp|Patchwork Automaton|Phyrexian Revoker|Porcelain Legionnaire|Scrapheap Scrounger|Scrapyard Recombiner|Lodestone Golem|Mox Opal|Springleaf Drum|Smuggler's Copter|Skullclamp|Grafted Wargear|Lion Sash|Luminarch Aspirant|Thalia, Guardian of Thraben|Giver of Runes|Thopter Foundry|Galvanic Blast|Retrofitter Foundry|Blade Splicer|Tolarian Academy|Tinker|Mox Pearl|Mox Sapphire"
  },
  {
    name: "Artifact Combo", colors: "UR", art: "Goblin Welder",
    summary: "Loop artifacts for mana and repeatable effects.",
    tags: "kci ironworks eggs welder recursion sacrifice combo izzet colorless trawler tinker infinite graveyard mana",
    tips: [
      "Pair Krark-Clan Ironworks with cheap artifacts that replace themselves. Tinker can find the missing engine piece.",
      "Sacrifice Junk Diver and Myr Retriever in turn to recover each other. Add Scrap Trawler to pick up cheaper artifacts along the way."
    ],
    cards: "Krark-Clan Ironworks|Scrap Trawler|Myr Retriever|Goblin Welder|Tinker|Goblin Engineer|Junk Diver|Workshop Assistant|Emry, Lurker of the Loch|Urza, Lord High Artificer|Walking Ballista|Scrapyard Recombiner|Chromatic Star|Ichor Wellspring|Conjurer's Bauble|Mox Opal|Lotus Bloom|Mishra's Workshop|Tolarian Academy|Black Lotus|Paradoxical Outcome|Ashnod's Altar|Aether Spellbomb|Pyrite Spellbomb|Oswald Fiddlebender|Aetherflux Reservoir|Monoskelion|Arcbound Ravager|Experimental Synthesizer|Teshar, Ancestor's Apostle|Spellskite|Mana Crypt|Mana Vault|Sol Ring|Paradise Mantle|Ornithopter of Paradise|Scrapwork Mutt|Thopter Foundry|Engineered Explosives|Ratchet Bomb|Lion's Eye Diamond|Lotus Petal"
  },
  {
    name: "Blink", colors: "WU", art: "Soulherder",
    summary: "Reuse enter-the-battlefield abilities.",
    tags: "flicker etb bounce value control tempo azorius evoke flash enters the battlefield removal",
    tips: [
      "Draft creatures that draw cards or remove threats on entry. Soulherder lets you reuse the best one each end step.",
      "Evoke Solitude, then cast Ephemerate with the sacrifice trigger on the stack. You keep Solitude and get a second exile."
    ],
    cards: "Ephemerate|Soulherder|Solitude|Phelia, Exuberant Shepherd|Wall of Omens|Skyclave Apparition|Loran of the Third Path|Reflector Mage|Kor Skyfisher|Thraben Inspector|Watcher for Tomorrow|Spirited Companion|Blade Splicer|Spellseeker|Spell Queller|Spellstutter Sprite|Stonecloaker|Recruiter of the Guard|Whitemane Lion|Baleful Strix|Ranger-Captain of Eos|Eternal Witness|Coiling Oracle|Ice-Fang Coatl|Oust|Path to Exile|Portable Hole|Swords to Plowshares|Prismatic Ending|Mana Tithe|March of Otherworldly Light|Faerie Seer|Aether Vial|Scheming Fence|Brazen Borrower|Vendilion Clique|Time Walk|Mana Drain|Snapcaster Mage|Damn|Counterspell|Force of Will|Force of Negation|Mana Leak|Ancestral Recall"
  },
  {
    name: "Devoted Druid", colors: "GW", art: "Devoted Druid",
    summary: "Untap a mana creature as often as you like.",
    tags: "infinite green mana selesnya creature combo counters ramp",
    tips: [
      "Pair Devoted Druid with Vizier of Remedies. The Druid untaps without gaining a −1/−1 counter, so you can make unlimited green mana.",
      "Draft a way to spend it. Walking Ballista converts mana into damage, and Finale of Devastation turns a small board into a lethal attack."
    ],
    cards: "Devoted Druid|Vizier of Remedies|Swift Reconfiguration|Walking Ballista|Finale of Devastation|Green Sun's Zenith|Recruiter of the Guard|Collected Company|Fauna Shaman|Formidable Speaker|Ranger-Captain of Eos|Agatha's Soul Cauldron|Survival of the Fittest|Craterhoof Behemoth|Giver of Runes|Mirror Entity|Avacyn's Pilgrim|Birds of Paradise"
  },
  {
    name: "Discard & Madness", colors: "BRG", art: "Vengevine",
    summary: "Turn discarded cards into threats.",
    tags: "madness self discard loot rummage graveyard jund rakdos gruul aggro hollow one rootwalla dredgevine survival phoenix",
    tips: [
      "Secure repeatable discard outlets, then take Rootwallas and creatures that return from the graveyard.",
      "Discard Vengevine first. Cast a Rootwalla for its madness cost and another cheap creature before combat so Vengevine can attack this turn."
    ],
    cards: "Bazaar of Baghdad|Vengevine|Faithless Looting|Blazing Rootwalla|Survival of the Fittest|Basking Rootwalla|Putrid Imp|Oona's Prowler|Anje's Ravager|Anger|Bloodghast|The Underworld Cookbook|Squee, Goblin Nabob|Ox of Agonas|Cathartic Reunion|Detective's Phoenix|Darklight Phoenix|Raven's Crime|Collective Brutality|Conflagrate|Burning Inquiry|Zombie Infestation|Inti, Seneschal of the Sun|Asmoranomardicadaistinaculdacar|Fauna Shaman|Formidable Speaker|Marauding Mako|Containment Construct|Deep Analysis|Master of Death|Gau, Feral Youth|Sneaky Snacker|Conspiracy Theorist|Bitter Reunion|Smuggler's Copter|Currency Converter|Blast from the Past|Ancient Grudge|Poxwalkers|Bitter Triumph|Bone Shards|Diamond Lion|Lion's Eye Diamond|Mox Diamond|Hogaak, Arisen Necropolis|Rielle, the Everwise|Glint-Horn Buccaneer|Rotting Rats"
  },
  {
    name: "Elves", colors: "G", art: "Elvish Archdruid",
    summary: "Make big mana with a board full of Elves.",
    tags: "elfball elf tribal typal ramp creature combo green aggro beatdown tokens dorks go wide",
    tips: [
      "Take one-mana Elves in volume. Heritage Druid can tap Elves you just played to keep the chain going.",
      "Pair Wirewood Symbiote with Elvish Visionary for extra draws. Finish with Craterhoof Behemoth or a huge Finale of Devastation."
    ],
    cards: "Heritage Druid|Wirewood Symbiote|Elvish Visionary|Priest of Titania|Craterhoof Behemoth|Elvish Archdruid|Llanowar Elves|Elvish Mystic|Nettle Sentinel|Birchlore Rangers|Glimpse of Nature|Elvish Warmaster|Allosaurus Shepherd|Arbor Elf|Boreal Druid|Elves of Deep Shadow|Fyndhorn Elves|Joraga Treespeaker|Quirion Ranger|Leaf-Crowned Visionary|Masked Vandal|Rofellos, Llanowar Emissary|Circle of Dreams Druid|Llanowar Visionary|Reclamation Sage|Finale of Devastation|Green Sun's Zenith|Collected Company|Gaea's Cradle|Mirror Entity|Metallic Mimic|Skullclamp|Ineffable Blessing|Earthcraft|Scryb Ranger|Devoted Druid|Mox Emerald|Intruder Alarm|Aluren"
  },
  {
    name: "Enduring Renewal", colors: "WR", art: "Enduring Renewal",
    summary: "Recast a free creature every time it dies.",
    tags: "eggs artifact zero combo sacrifice loop infinite death triggers boros storm",
    tips: [
      "Find Enduring Renewal and a creature that costs zero. Keep the creature in hand before resolving Renewal, which replaces your creature draws.",
      "Sacrifice Memnite to Goblin Bombardment, return it to hand and replay it for free. Repeat for lethal damage."
    ],
    cards: "Enduring Renewal|Memnite|Goblin Bombardment|Ornithopter|Blasting Station|Enlightened Tutor|Walking Ballista|Hangarback Walker|Marketback Walker|Stonecoil Serpent|Altar of Dementia|Blood Artist|Molten Gatekeeper|Ranger-Captain of Eos|Ashnod's Altar|Arcbound Ravager|Aetherflux Reservoir|Aluren"
  },
  {
    name: "Food & Sacrifice", colors: "WBG", art: "Cauldron Familiar",
    summary: "Recycle Food and a very persistent Cat.",
    tags: "cat oven food tokens artifacts drain sac aristocrats combo infinite abzan golgari witch cookbook",
    tips: [
      "Sacrifice Cauldron Familiar to Witch’s Oven after blocking. Use the Food to bring the Cat back and drain another life.",
      "With Samwise in play, each Cat entry replaces the Food you spent. Add a free sacrifice outlet to loop it."
    ],
    cards: "Cauldron Familiar|Witch's Oven|Samwise Gamgee|Viscera Seer|The Underworld Cookbook|Carrion Feeder|Ravenous Squirrel|Gilded Goose|Asmoranomardicadaistinaculdacar|Marionette Apprentice|Mayhem Devil|Warren Soultrader|Chatterfang, Squirrel General|Insidious Roots|Lonis, Cryptozoologist|Blood Artist|Lurrus of the Dream-Den|Oni-Cult Anvil"
  },
  {
    name: "Glimpse Combo", colors: "GU", art: "Glimpse of Nature",
    summary: "Chain creature spells to draw your deck.",
    tags: "aluren storm creature chain elves elfball bounce earthcraft infinite simic draw engine combo",
    tips: [
      "Fill up on one-drops so Glimpse keeps finding another castable creature. Earthcraft needs basic lands to untap.",
      "With Aluren and Glimpse, cast Shrieking Drake for free and return it to your hand repeatedly. Stop drawing in time to cast your finisher."
    ],
    cards: "Glimpse of Nature|Aluren|Shrieking Drake|Earthcraft|Aetherflux Reservoir|Rite of Harmony|Whitemane Lion|Wirewood Symbiote|Elvish Visionary|Heritage Druid|Intruder Alarm|Nettle Sentinel|Quirion Ranger|Ineffable Blessing|Thassa's Oracle|Brain Freeze|Chatterstorm|Birchlore Rangers|Coiling Oracle|Shardless Agent|Birds of Paradise|Gaea's Cradle|Paradoxical Outcome|Green Sun's Zenith|Finale of Devastation|Molten Gatekeeper|Stonecloaker"
  },
  {
    name: "High Tide", colors: "U", art: "High Tide",
    summary: "Untap Islands for a burst of blue mana.",
    tags: "mono blue storm spiral combo mill cantrips control time spiral spells draw",
    tips: [
      "Prioritize Islands, including duals with the Island type. After High Tide, tap them for mana before resolving an untap spell.",
      "Float mana into Time Spiral for a fresh hand. Count your spells before committing to Brain Freeze."
    ],
    cards: "High Tide|Turnabout|Time Spiral|Frantic Search|Brain Freeze|Snap|Mind's Desire|Mystical Tutor|Preordain|Ponder|Brainstorm|Ancestral Recall|Time Walk|Impulse|Remand|Dig Through Time|Force of Will|Spellseeker|Thassa's Oracle|Echo of Eons|Timetwister|Counterspell|Gush|Mana Drain|Memory Lapse|Consider|Opt|Serum Visions"
  },
  {
    name: "Intruder Alarm", colors: "UG", art: "Intruder Alarm",
    summary: "Untap your team with every creature.",
    tags: "simic infinite combo elves dorks artifact mana tap abilities untap welder",
    tips: [
      "Draft mana creatures and repeatable ways to put creatures into play. Alarm also stops normal untaps, so keep a way to restart.",
      "Use Emry to cast Hangarback Walker for zero from the graveyard. It enters, untaps Emry and dies. Repeat with a payoff in play."
    ],
    cards: "Intruder Alarm|Emry, Lurker of the Loch|Hangarback Walker|Sai, Master Thopterist|Birds of Paradise|Shrieking Drake|Aluren|Earthcraft|Goblin Welder|Urza, Lord High Artificer|Walking Ballista|Stonecoil Serpent|Marketback Walker|Paradise Mantle|Priest of Titania|Llanowar Elves|Aetherflux Reservoir|Molten Gatekeeper|Elvish Mystic|Noble Hierarch"
  },
  {
    name: "Jeskai Ascendancy", colors: "URW", art: "Jeskai Ascendancy",
    summary: "Untap and grow creatures with cheap spells.",
    tags: "cantrip prowess combo storm spellslinger artifacts infinite loot discard tokens noncreature jeskai",
    tips: [
      "Draft cheap cantrips and mana creatures. Discard Fatestitcher to Ascendancy, then unearth it to untap lands as you cast spells.",
      "With Ascendancy out, use Emry to recast Lotus Petal. Sacrifice it and repeat to make mana and grow your team."
    ],
    cards: "Jeskai Ascendancy|Fatestitcher|Emry, Lurker of the Loch|Lotus Petal|Preordain|Black Lotus|Mishra's Bauble|Urza's Bauble|Saheeli, Sublime Artificer|Ponder|Brainstorm|Anger|Young Pyromancer|Birds of Paradise|Noble Hierarch|Manamorphose|Gitaxian Probe|Mox Opal|Empty the Warrens|Hard Evidence|Gush|Paradise Mantle|Urza, Lord High Artificer|Opt|Consider"
  },
  {
    name: "Lands", colors: "BRG", art: "The Gitrog Monster",
    summary: "Replay fetch lands for value every turn.",
    tags: "landfall land destruction loam strip lock jund gruul golgari dredge sacrifice combo extra land drops fetchlands",
    tips: [
      "Take extra land drops and a way to replay lands. Each fetch land gives two landfall triggers and a target for Life from the Loam.",
      "Loop Strip Mine to cut off a color, or turn spare lands into damage with Molten Vortex. Play more lands than the primer suggests."
    ],
    cards: "Life from the Loam|Fastbond|Ramunap Excavator|Strip Mine|The Gitrog Monster|Crucible of Worlds|Zuran Orb|Squandered Resources|Living Twister|Slogurk, the Overslime|Boseiju, Who Endures|Field of the Dead|Wasteland|Prismatic Vista|Valakut Exploration|Molten Vortex|Exploration|Raven's Crime|Crop Rotation|Augur of Autumn|Baloth Prime|Wight of the Reliquary|Knight of the Reliquary|Sylvan Safekeeper|Elvish Reclaimer|Mox Diamond|Magmatic Insight|Grove of the Burnwillows|Punishing Fire|Aftermath Analyst|Satyr Wayfinder|Deathrite Shaman|Nissa, Resurgent Animist|Arboreal Grazer|Six|Korvold, Fae-Cursed King|Mayhem Devil|Greater Gargadon|Veteran Explorer|Vibrance|Wooded Foothills|Windswept Heath|Verdant Catacombs|Scalding Tarn|Arid Mesa|Misty Rainforest|Marsh Flats|Polluted Delta|Flooded Strand|Bloodstained Mire|Second Sunrise|Faith's Reward|Brought Back|Bloodghast|Conflagrate|Sevinne's Reclamation"
  },
  {
    name: "Lurrus Midrange", colors: "WB", art: "Lurrus of the Dream-Den",
    summary: "Trade resources and replay cheap permanents.",
    tags: "companion grind recursion control value hand disruption discard orzhov removal graveyard",
    tips: [
      "For Lurrus as companion, keep every permanent in your starting deck at mana value two or less. Instants and sorceries can cost more.",
      "Trade one-for-one with discard and removal. Save a Bauble in the graveyard for a free cast the turn Lurrus lands."
    ],
    cards: "Lurrus of the Dream-Den|Mishra's Bauble|Thoughtseize|Portable Hole|Dark Confidant|Urza's Bauble|Black Lotus|Lotus Petal|Deep-Cavern Bat|Thraben Inspector|Esper Sentinel|Tidehollow Sculler|Dread Fugue|Dreams of Steel and Oil|Duress|Inquisition of Kozilek|Fatal Push|Snuff Out|Damn|Swords to Plowshares|Skullclamp|Aether Spellbomb|Engineered Explosives|Cabal Therapy|Lingering Souls|Collective Brutality|Accursed Marauder|Stoneforge Mystic|Mesmeric Fiend|Lion Sash|Prismatic Ending|Dismember|Sevinne's Reclamation|Giver of Runes|Bitterbloom Bearer"
  },
  {
    name: "Ninjas", colors: "UB", art: "Yuriko, the Tiger's Shadow",
    summary: "Sneak in attackers and draw extra cards.",
    tags: "ninjutsu dimir evasive tempo unblockable flash flyers flying counterspells disruption tribal",
    tips: [
      "Prioritize one-mana evasive creatures. Once blockers are declared, swap an unblocked attacker for a Ninja with ninjutsu.",
      "Replay Faerie Seer to set up Yuriko’s next reveal. Use discard or cheap counters to keep a path clear."
    ],
    cards: "Yuriko, the Tiger's Shadow|Ingenious Infiltrator|Moon-Circuit Hacker|Changeling Outcast|Ninja of the Deep Hours|Thousand-Faced Shadow|Kaito Shizuki|Faerie Seer|Ornithopter|Baleful Strix|Deep-Cavern Bat|Spellstutter Sprite|Daze|Spell Pierce|Force of Will|Snuff Out|Fatal Push|Duress|Inquisition of Kozilek|Dread Fugue|Dreams of Steel and Oil|Thoughtseize|Brainstorm|Gitaxian Probe|Chart a Course|Bitterbloom Bearer|Hope of Ghirapur|Gingerbrute|Spell Snare|Stern Scolding|Memory Lapse|Brazen Borrower|Ancestral Recall|Time Walk|Flare of Denial|Force of Negation|Vendilion Clique|Ponder|Dismember"
  },
  {
    name: "Paradoxical Outcome", colors: "U", art: "Paradoxical Outcome",
    summary: "Bounce free artifacts to draw a fresh hand.",
    tags: "blue artifact storm combo colorless power fast mana bounce draw engine academy moxen",
    tips: [
      "Load up on zero-cost artifacts and tap your Moxen before returning them with Paradoxical Outcome. Replay them to make more mana.",
      "Take Aetherflux Reservoir or Brain Freeze to turn all those casts into a win. Sai offers a backup plan with flying tokens."
    ],
    cards: "Paradoxical Outcome|Tolarian Academy|Mox Opal|Aetherflux Reservoir|Brain Freeze|Sai, Master Thopterist|Black Lotus|Mox Pearl|Mox Sapphire|Mox Jet|Mox Ruby|Mox Emerald|Chrome Mox|Mox Diamond|Sol Ring|Mana Crypt|Mana Vault|Mishra's Bauble|Urza's Bauble|Memnite|Ornithopter|Time Spiral|Sensei's Divining Top|Thought Monitor|Tinker|Urza, Lord High Artificer|Mind's Desire|Mystical Tutor|Ancestral Recall|Time Walk|Timetwister|Repeal"
  },
  {
    name: "Persist Combo", colors: "WBG", art: "Kitchen Finks",
    summary: "Cancel −1/−1 counters to loop creatures.",
    tags: "infinite sacrifice abzan selesnya counters lifegain mill drain sac outlet druid vizier",
    tips: [
      "Find a persist creature, a free sacrifice outlet and a way to prevent or cancel its −1/−1 counter.",
      "With Vizier out, sacrifice Kitchen Finks to Altar of Dementia. Finks returns without a counter, so you can mill the opponent out."
    ],
    cards: "Kitchen Finks|Vizier of Remedies|Altar of Dementia|Safehold Elite|Metallic Mimic|Putrid Goblin|Murderous Redcap|Anafenza, Kin-Tree Spirit|Arwen, Weaver of Hope|Blasting Station|Goblin Bombardment|Viscera Seer|Carrion Feeder|Warren Soultrader|Blood Artist|Zulaport Cutthroat|Phyrexian Altar|Devoted Druid|Swift Reconfiguration|Walking Ballista|Agatha's Soul Cauldron|Collected Company|Recruiter of the Guard|Fiend Artisan|Green Sun's Zenith|Fauna Shaman|Finale of Devastation|Avacyn's Pilgrim|Birds of Paradise|Ignoble Hierarch|Imperial Recruiter"
  },
  {
    name: "Red Storm", colors: "R", art: "Bonus Round",
    summary: "Copy rituals, then copy your burn spells.",
    tags: "mono red bonus round spellslinger spell copy fork rituals combo burn flashback",
    tips: [
      "Save a ritual for after Bonus Round. A copied Seething Song pays for card draw and a big finish.",
      "Flash back your burn with Past in Flames, or spend the extra mana on Banefire. Bonus Round copies opponents’ spells too."
    ],
    cards: "Bonus Round|Seething Song|Increasing Vengeance|Past in Flames|Banefire|Desperate Ritual|Rite of Flame|Dualcaster Mage|Birgi, God of Storytelling|Flare of Duplication|Krark, the Thumbless|Lightning Bolt|Chain Lightning|Finale of Promise|Wheel of Fortune|Gamble|Empty the Warrens|Faithless Looting|Expansion // Explosion|Pinnacle Monk|Lava Dart|Manamorphose|Black Lotus|Lotus Petal|Firebolt|Burst Lightning|Fiery Confluence|Cathartic Reunion|Demand Answers|Sea Gate Stormcaller|Lion's Eye Diamond"
  },
  {
    name: "Second Sunrise", colors: "WU", art: "Second Sunrise",
    summary: "Sacrifice a board of artifacts and lands, then rebuild.",
    tags: "eggs sunrise storm sacrifice artifacts lands fetchlands recursion combo tinker",
    tips: [
      "Collect fetch lands and artifacts that sacrifice for mana or cards. Crack them all in one turn, leaving enough white mana for Second Sunrise.",
      "Bring everything back and do it again. Use Conjurer’s Bauble to put Sunrise back into a nearly empty library."
    ],
    cards: "Second Sunrise|Faith's Reward|Chromatic Star|Lotus Bloom|Conjurer's Bauble|Brought Back|Black Lotus|Chromatic Sphere|Wizard's Rockets|Tinker|Lotus Petal|Zuran Orb|Krark-Clan Ironworks|Squandered Resources|Pyrite Spellbomb|Aether Spellbomb|Mishra's Bauble|Urza's Bauble|Mox Diamond|Eternal Witness|Greater Gargadon|Sylvan Safekeeper|Valakut Exploration|Brain Freeze|Tolarian Academy|Oswald Fiddlebender|Lion's Eye Diamond|Flooded Strand|Prismatic Vista|Windswept Heath|Marsh Flats|Arid Mesa|Scalding Tarn|Misty Rainforest|Polluted Delta"
  },
  {
    name: "Self-Mill", colors: "BG", art: "Hogaak, Arisen Necropolis",
    summary: "Fill the graveyard and cast threats from it.",
    tags: "dredge hogaak convoke delve graveyard recursion reanimator golgari aggro survival bridgevine",
    tips: [
      "Mill yourself with Stitcher’s Supplier. Sacrifice it to stock the graveyard twice and look for creatures that come back.",
      "Keep two black or green creatures to convoke Hogaak’s colored cost. Delve away spare cards, saving your recursive threats."
    ],
    cards: "Hogaak, Arisen Necropolis|Stitcher's Supplier|Altar of Dementia|Bridge from Below|Satyr Wayfinder|Vengevine|Gravecrawler|Carrion Feeder|Fiend Artisan|Survival of the Fittest|Scourge of Nel Toth|Undead Butler|Six|Darkblast|Poxwalkers|Bloodghast|Life from the Loam|Aftermath Analyst|Bazaar of Baghdad|Fauna Shaman|Deathrite Shaman|Abrupt Decay|Endurance|Insidious Roots|Wight of the Reliquary|Cabal Therapy|Thought Scour|Master of Death|Rotting Rats|Basking Rootwalla|Putrid Imp|Gau, Feral Youth|Nether Traitor|Zombie Infestation"
  },
  {
    name: "Spellslinger", colors: "UR", art: "Young Pyromancer",
    summary: "Turn cantrips and burn into pressure.",
    tags: "spells matter prowess tempo aggro izzet tokens flashback delver burn instants sorceries control",
    tips: [
      "Take threats that reward casting spells, then fill out the deck with one-mana cantrips and removal.",
      "Use Lightning Bolt to clear a blocker. Attack with Dreadhorde Arcanist to cast it again from the graveyard."
    ],
    cards: "Young Pyromancer|Dreadhorde Arcanist|Lightning Bolt|Ponder|Thing in the Ice|Saheeli, Sublime Artificer|Preordain|Brainstorm|Opt|Consider|Treasure Cruise|Ledger Shredder|Dragon's Rage Channeler|Expressive Iteration|Prismari Command|Izzet Charm|Unholy Heat|Burst Lightning|Firebolt|Lava Dart|Grim Lavamancer|Chain Lightning|Incinerate|Abrade|Gitaxian Probe|Ancestral Recall|Thought Scour|Time Walk|Sea Gate Stormcaller|Snapcaster Mage|Hard Evidence|Spell Pierce|Daze|Mana Leak|Remand|Force of Will|Fiery Confluence|Chart a Course|Pinnacle Monk|Bomat Courier|Serum Visions|Finale of Promise|Faithless Looting|Mishra's Bauble|Repeal|Spell Snare|Jace, Vryn's Prodigy|Stern Scolding|Flare of Denial"
  },
  {
    name: "Storm", colors: "UBR", art: "Tendrils of Agony",
    summary: "Chain rituals and card draw into one lethal spell.",
    tags: "dark ritual grixis storm combo spells tutor discard mill yawg will led fast mana",
    tips: [
      "Balance rituals with tutors and draw spells. Cast Yawgmoth’s Will after spending your cheap mana sources so you can use them twice.",
      "Count spells from both players. Nine earlier spells make Tendrils of Agony drain 20 life including the original."
    ],
    cards: "Dark Ritual|Lion's Eye Diamond|Yawgmoth's Will|Tendrils of Agony|Brain Freeze|Black Lotus|Lotus Petal|Cabal Ritual|Demonic Tutor|Vampiric Tutor|Wishclaw Talisman|Duress|Thoughtseize|Time Spiral|Past in Flames|Mind's Desire|Echo of Eons|Wheel of Fortune|Timetwister|Ponder|Brainstorm|Gitaxian Probe|Ancestral Recall|Mystical Tutor|Spellseeker|Gamble|Gush|Frantic Search|Night's Whisper|Aetherflux Reservoir|Empty the Warrens|Paradoxical Outcome|Manamorphose|Rite of Flame|Birgi, God of Storytelling|Chrome Mox|Mox Diamond|Mana Crypt|Mana Vault|Sol Ring|Mox Jet|Mox Sapphire|Mox Ruby|Tolarian Academy|Mox Opal|Sensei's Divining Top|High Tide|Faithless Looting|Desperate Ritual|Seething Song|Time Walk|Deep Analysis|Preordain"
  },
  {
    name: "Thopter Foundry", colors: "WUB", art: "Thopter Foundry",
    summary: "Build an army of flying artifact tokens.",
    tags: "sword artifact combo control esper thopters tokens sacrifice infinite lifegain",
    tips: [
      "Find Thopter Foundry and Sword of the Meek with tutors. Pay one to sacrifice the Sword and make a 1/1 that brings it back.",
      "Add Urza to tap each new Thopter for the next activation. Repeat for as many tokens and life as you need."
    ],
    cards: "Thopter Foundry|Sword of the Meek|Urza, Lord High Artificer|Enlightened Tutor|Sai, Master Thopterist|Tinker|Oswald Fiddlebender|Goblin Engineer|Stoneforge Mystic|Emry, Lurker of the Loch|Krark-Clan Ironworks|Scrap Trawler|Tolarian Academy|Mox Opal|Baleful Strix|Refurbished Familiar|Skullclamp|Marionette Apprentice|Ashnod's Altar|Oni-Cult Anvil|Arcum's Astrolabe|Ichor Wellspring|Retrofitter Foundry|Demonic Tutor|Mana Drain|Thought Monitor|Thoughtseize|Fatal Push|Swords to Plowshares|Vampiric Tutor"
  },
  {
    name: "Token Storm", colors: "BRG", art: "Chatterfang, Squirrel General",
    summary: "Convert a burst of tokens into mana or damage.",
    tags: "tokens go wide squirrels sacrifice combo jund aristocrats green storm goblins treasure",
    tips: [
      "Cast cheap spells before Chatterstorm or Empty the Warrens. With Phyrexian Altar, each token can pay for another spell.",
      "Use Fecundity to refill as you sacrifice creatures, then finish with Blood Artist triggers or Goblin Bombardment."
    ],
    cards: "Chatterstorm|Empty the Warrens|Chatterfang, Squirrel General|Phyrexian Altar|Fecundity|Goblin Bombardment|Blood Artist|Pitiless Plunderer|Zulaport Cutthroat|Skullclamp|Ashnod's Altar|Molten Gatekeeper|Genesis Chamber|Torens, Fist of the Angels|Pest Infestation|Staff of the Storyteller|Gaea's Cradle|Lingering Souls|Rite of Harmony|Glimpse of Nature|Young Pyromancer|Dark Ritual|Earthcraft|Birgi, God of Storytelling|Greater Gargadon|Mayhem Devil|Warren Soultrader|Spawning Pit|Mons's Goblin Waiters|Past in Flames|Manamorphose"
  },
  {
    name: "Welder Sacrifice", colors: "BR", art: "Mayhem Devil",
    summary: "Trade disposable artifacts for damage and cards.",
    tags: "rakdos artifacts anvil sacrifice goblin recursion welder graveyard value tokens",
    tips: [
      "Pair a Welder or Engineer with artifacts you want in the graveyard. Trading away Ichor Wellspring draws another card.",
      "Feed spare artifacts to Oni-Cult Anvil on your turn to replace the first one with a Construct. Mayhem Devil rewards every sacrifice."
    ],
    cards: "Goblin Welder|Oni-Cult Anvil|Ichor Wellspring|Mayhem Devil|Goblin Engineer|Marionette Apprentice|Juri, Master of the Revue|Experimental Synthesizer|Refurbished Familiar|Makeshift Munitions|Perilous Myr|Scrapwork Mutt|Kolaghan's Command|Galvanic Blast|Arcbound Ravager|Chromatic Star|Scrap Trawler|Myr Retriever|Shambling Ghast|Witch's Oven|Cauldron Familiar|Pyrite Spellbomb|Junk Diver|Skullclamp|Black Lotus|Retrofitter Foundry|Hangarback Walker|Krark-Clan Ironworks|Scrapheap Scrounger|Greater Gargadon|Ravenous Squirrel|Bomat Courier|Currency Converter"
  },
  {
    name: "Wheels", colors: "UR", art: "Rielle, the Everwise",
    summary: "Discard your hand for damage and a fresh seven.",
    tags: "draw seven discard payoff madness looting rummage izzet draw cards combo",
    tips: [
      "Draft repeatable discard payoffs before committing to wheels. Glint-Horn Buccaneer deals damage for each card you discard.",
      "Use cheap looting spells to trigger Rielle on both turns. Save an instant-speed discard effect for your opponent’s turn."
    ],
    cards: "Wheel of Fortune|Glint-Horn Buccaneer|Rielle, the Everwise|Monument to Endurance|Faithless Looting|Burning Inquiry|Marauding Mako|Frantic Search|Jace, Vryn's Prodigy|Izzet Charm|Occult Epiphany|Prismari Command|Demand Answers|Jeskai Ascendancy|Bazaar of Baghdad|Ledger Shredder|Cathartic Reunion|Anje's Ravager|Ox of Agonas|Containment Construct|Currency Converter|Conspiracy Theorist|Inti, Seneschal of the Sun|Magmatic Insight|Conflagrate|Sneaky Snacker|Squee, Goblin Nabob|Chart a Course|Bitter Reunion"
  },
  {
    name: "Zombies", colors: "B", art: "Gravecrawler",
    summary: "Recast Zombies and profit from every death.",
    tags: "tribal typal black graveyard undead sacrifice recursion combo infinite drain aristocrats",
    tips: [
      "Keep a second Zombie in play so you can recast Gravecrawler. Carrion Feeder fills that role and sacrifices it for free.",
      "With Phyrexian Altar, sacrifice Gravecrawler for black mana and recast it. Add a death payoff like Blood Artist to win."
    ],
    cards: "Gravecrawler|Carrion Feeder|Cryptbreaker|Undead Augur|Phyrexian Altar|Headless Rider|Relentless Dead|Poxwalkers|Warren Soultrader|Undead Butler|Liliana's Standard Bearer|Stitcher's Supplier|Putrid Goblin|Rotting Rats|Scourge of Nel Toth|Bridge from Below|Zombie Infestation|Jadar, Ghoulcaller of Nephalia|Changeling Outcast|Metallic Mimic|Blood Artist|Zulaport Cutthroat|Skullclamp|Master of Death|Midnight Reaper|Cabal Therapy|Diabolic Intent|Dark Ritual|Phyrexian Tower|Altar of Dementia|Mox Jet"
  }
];
