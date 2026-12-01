// data-astartes-1.js : 《熊學派的阿斯塔特》 glossaire complet (marathon 35 blocs + scan v2 + correctifs canon + correctif contextuel v2.17, 19/11/2026), part 1/3 chargee sequentiellement par loadRoman (fichier: [...]).
// Genere par genere-v217.py depuis les parts v2.16 + final-v216.csv + ops-contexte-v217.json (correctif contextuel : 15 notes reecrites d'apres le contexte, 3 tr corriges, verdicts et comptes inchanges).
window.ROMANS_DATA = window.ROMANS_DATA || {};
window.ROMANS_DATA["astartes"] = {
  "identification": {
    "titre": "《熊學派的阿斯塔特》",
    "lignes": [
      "Titre : 《熊學派的阿斯塔特》 (Astartes of the Bear School). Héros : 蓝恩 (Lann), sorceleur de l'École de l'Ours greffé de gènes Astartes.",
      "Texte de référence : EPUB fusionné v2.2 du dépôt (sources/), 2753 chapitres (2615 marqueurs, 138 trous attendus), 9 944 335 caractères, ch. 1-201 en français puis ch. 202-2753 en chinois traditionnel.",
      "Glossaire : export CSV de l'appli, 7017 entrées (1846 character + 5171 term) après le nettoyage v2.16 des titres ; marathon du 16/11/2026 en 35 blocs + audit v2.13 + scan v2 (231 fiches des chapitres français) ; correctif v2.15 (canon complet) ; nettoyage v2.16 : 62 fiches titre+nom redondantes supprimées, 33 titres déplacés en Termes (catégorie title) ; correctif v2.17 : 15 fiches renotées après relecture du contexte d'apparition. ; réparation post-marathon du CSV (20 corrections, 6 ajouts) + 2 entrées Felicia Kelly (traduction du trou 182-183) : fichier v1.7, v1.8, v1.9, porté à 7025 entrées ; les fiches de la vitrine restent celles du marathon (7017)",
      "CSV final : csv-astartes-corrige.csv v1.16 (740063 octets, md5 5d278b935088099b8b083b61643adfe8, 7027 entrées), canon revu jusqu'au 26/11 (fiche Diluc, potions Tonnerre et Blizzard, audit canon des termes entre crochets, alignement section 3 : Astartes, Style Mushin, Apothicaire, Chapitre, Art Secret · Éclair du Dragon, année de Terra) ; téléchargeable ci-dessus, importable tel quel dans l'appli. Historique complet des versions du fichier (v1.0 à v1.16) : registre VERSIONS.md à la racine du dépôt.",
      "Canon par franchise : The Witcher (Wiki Officiel du Sorceleur), Warhammer 40K (Lexicanum FR), Tolkien (trad. Francis Ledoux), Game of Thrones, Elden Ring, Dark Souls, Sekiro, Bloodborne, Monster Hunter.",
      "Le héros traverse les mondes : Velen (Witcher) reste le port d'attache, avec des arcs complets en Terre du Milieu, à Westeros et dans l'Entreterre."
    ]
  },
  "chapters": [
    {
      "id": "bloc0",
      "corrige": true,
      "title": "Bloc 0 · Fiches de base (chapitres non localisés, 16 fiches)",
      "capture": "16 fiches (10 terms + 6 personnages). Verdicts : 1 corriger / 15 garder.",
      "observations": [
        "notes-bloc-00-99.py  -  tables notes/tr pour blocs vol 0 (prologue) + définitifs (16/11/2026)"
      ],
      "terms": [
        {
          "raw": "Velen",
          "tr": "Velen",
          "note": "Région marécageuse du Nord, fief du Baron-Sanglier (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Temeria",
          "tr": "Témérie",
          "note": "Royaume du Nord régi par Foltest, patrie de Geralt (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "École de l'Ours",
          "tr": "École de l'Ours",
          "note": "Ordre de sorceleurs robustes, formant Lann et Poldon (The Witcher).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "Aen Seidhe",
          "tr": "Aen Seidhe",
          "note": "Peuple elfique du Continent, en déclin face aux humains (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Sorceleur",
          "tr": "Sorceleur",
          "note": "Chasseur de monstres mutant, armé de deux épées (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Sorceleurs",
          "tr": "Sorceleurs",
          "note": "Chasseurs de monstres mutants, organisés en écoles (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Elfes",
          "tr": "Elfes",
          "note": "Peuple ancien du Continent, Aen Seidhe en langue elfe (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Signe",
          "tr": "Signe",
          "note": "Magie simple du sorceleur : Aard, Igni, Quen, Axii (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Quen",
          "tr": "Quen",
          "note": "Signe de protection : bouclier magique temporaire (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Signe Quen",
          "tr": "Signe Quen",
          "note": "Signe de protection du sorceleur, barrière magique (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        }
      ],
      "characters": [
        {
          "raw": "费克湖",
          "tr": "Lac Vélen",
          "note": "Plan d'eau de la région de Velen (The Witcher, hors texte).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Lann",
          "tr": "Lann",
          "note": "Protagoniste : Astartes adopté par l'École de l'Ours (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Poldon",
          "tr": "Poldon",
          "note": "Sorceleur de l'École de l'Ours, mentor de Lann (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "L'Ours",
          "tr": "L'Ours",
          "note": "Forme courte : l'École de l'Ours, ordre sorceleur (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "mutant",
          "tr": "mutant",
          "note": "Être muté par les essais de l'Épreuve des Herbes (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "monstre",
          "tr": "monstre",
          "note": "Créature du bestiaire, cible des contrats sorceleurs (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        }
      ]
    },
    {
      "id": "bloc1",
      "corrige": true,
      "title": "Bloc 1 · Vol 1 : Witcher, ouverture : Velen, l'École de l'Ours et le Gene-seed",
      "capture": "292 fiches (209 terms + 83 personnages). Verdicts : 41 corriger / 251 garder.",
      "observations": [
        "notes-bloc-01.py  -  vol 1 Witcher ouverture, partie FR (16/11/2026)"
      ],
      "terms": [
        {
          "raw": "猎人",
          "tr": "chasseur",
          "note": "Chasseur professionnel du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "猎魔人",
          "tr": "sorceleur",
          "note": "Chasseur de monstres mutant (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "【猫】魔药",
          "tr": "Élixir du Chat",
          "note": "Potion de vision nocturne du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "食人者部落",
          "tr": "tribu cannibale",
          "note": "Communauté anthropophage de Duneham (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "异星求生",
          "tr": "Survie Exoplanétaire",
          "note": "Compétence de survie hors du monde natal (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "曼德维尔点",
          "tr": "Point de Mandeville",
          "note": "Point de saut warp aux confins d'un système (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "盖勒立场",
          "tr": "Champ de Geller",
          "note": "Bouclier warp protégeant le vaisseau en vol (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "琥珀竖瞳",
          "tr": "Pupille verticale ambrée",
          "note": "Yeux mutants ambrés du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "斩钢",
          "tr": "Tranche-acier",
          "note": "Sabre de Lann réputé pour trancher l'acier (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猫魔药",
          "tr": "Élixir du Chat",
          "note": "Potion de vision nocturne du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "食人者",
          "tr": "Cannibale",
          "note": "Tueur anthropophage de Duneham, coupable désigné (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "火之剑",
          "tr": "Épée de feu",
          "note": "Épée enchantée de flammes, forge de Velen (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "康代尔兵站",
          "tr": "Poste militaire de Condaire",
          "note": "Garnison-relais de la route de Condaire (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "食人教派",
          "tr": "Culte cannibale",
          "note": "Secte anthropophage démantelée par Lann (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "天气牌",
          "tr": "carte de météo",
          "note": "Carte Gwent déclenchant la météo (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "折价狩猎",
          "tr": "Chasse à prix réduit",
          "note": "Contrat de sorceleur à tarif bradé (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎魔人神圣传统",
          "tr": "Tradition sacrée des Sorceleurs",
          "note": "Rite initiatique des écoles sorceleures (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "咆哮熊头",
          "tr": "Tête d'ours rugissant",
          "note": "Emblème de l'École de l'Ours, l'ours criant (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "快乐之歌",
          "tr": "Chant de joie",
          "note": "Chant traditionnel des sorceleurs en banquet (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "炼金袋",
          "tr": "Bourse Alchimique",
          "note": "Sac d'alchimiste pour potions et ingrédients (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狩猎匕首",
          "tr": "Dague de chasse",
          "note": "Dague d'appoint du sorceleur en mission (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "法师",
          "tr": "Mage",
          "note": "Praticien des Art du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "气",
          "tr": "Qi",
          "note": "Énergie vitale en alchimie chinoise (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "死亡",
          "tr": "La mort",
          "note": "Personnification de la mort, concept religieux (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "法师塔",
          "tr": "Tour de mage",
          "note": "Tour d'étude des mages du Continent (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "骑士精神",
          "tr": "Vertus chevaleresques",
          "note": "Idéal de conduite du chevalier errant (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "诅咒",
          "tr": "Malédiction",
          "note": "Sortilège néfaste lancé sur une victime (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "宫廷",
          "tr": "Cour royale",
          "note": "Assemblée des vassaux autour du souverain (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "咆哮熊头项链",
          "tr": "médaillon de sorcier de l'École de l'Ours",
          "note": "Médaillon à tête d'ours, réagit à la magie (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "海恩卡威赫",
          "tr": "Haern Caduch",
          "note": "Forteresse de l'École de l'Ours, dans les monts Amell (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "混沌",
          "tr": "Chaos",
          "note": "Énergie primordiale, source de la magie (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猫眼",
          "tr": "Yeux félins de sorceleur",
          "note": "Yeux noirs à pupille verticale, signe mutant (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "突变",
          "tr": "Mutation",
          "note": "Altération génétique des sorceleurs (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狩魔猎人",
          "tr": "Sorceleur",
          "note": "Chasseur de monstres mutant (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法",
          "tr": "magie",
          "note": "Pratique de manipulation des forces du Chaos (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "学徒",
          "tr": "Apprenti",
          "note": "Jeune novice en formation auprès d'un maître (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔力",
          "tr": "puissance magique",
          "note": "Énergie arcane mobilisée par les mages (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熊学派",
          "tr": "École de l'Ours",
          "note": "Ordre sorceleur du nord, spécialisé en force (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "天球交汇",
          "tr": "Conjonction des Sphères",
          "note": "Cataclysme qui croisa les mondes, arrivée des hommes (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "混沌魔力",
          "tr": "magie du chaos",
          "note": "Magie brute canalisée depuis le Chaos (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "甲胄",
          "tr": "Armure",
          "note": "Protection métallique portée au combat (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "Gene-seed",
          "tr": "Gene-seed",
          "note": "Semence génétique d'un Space Marine (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "Yeux de Sorceleur",
          "tr": "Yeux de Sorceleur",
          "note": "Yeux noirs à pupille féline, signe mutant (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "獵魔人",
          "tr": "Sorceleur",
          "note": "Chasseur de monstres mutant (The Witcher).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "Chaos",
          "tr": "Chaos",
          "note": "Énergie magique primordiale, source des sorts (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "Wizards",
          "tr": "Sorciers",
          "note": "Praticiens de la magie du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Cerveau bio-informatique",
          "tr": "Cerveau bio-informatique",
          "note": "Organe de calcul biologique implanté (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Orens",
          "tr": "Orens",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Aard",
          "tr": "Aard",
          "note": "Signe de télékinésie : onde de choc (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Aretuza",
          "tr": "Aretuza",
          "note": "Académie de magie sur l'île de Thanedd (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Dimeritium",
          "tr": "Diméritium",
          "note": "Métal anti-magie des fourreaux et cages (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Aretuza Academy",
          "tr": "Académie d'Aretuza",
          "note": "Académie de magie d'Aretuza (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "dimeritium",
          "tr": "diméritium",
          "note": "Métal anti-magie, diméritium (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Signe d'Aard",
          "tr": "Signe d'Aard",
          "note": "Signe de télékinésie : onde de choc (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Cintra",
          "tr": "Cintra",
          "note": "Royaume de Calanthe, vaincu par Nilfgaard (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Witcher",
          "tr": "Sorceleur",
          "note": "Chasseur de monstres mutant au regard d'or (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Magie",
          "tr": "Magie",
          "note": "Manipulation du Chaos en sorts (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Loi de la Surprise",
          "tr": "Loi de la Surprise",
          "note": "Coutume du sauvetage : demander ce qu'on ignore (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Médaillon de Sorceleur  -  École de l'Ours",
          "tr": "Médaillon de Sorceleur  -  École de l'Ours",
          "note": "Médaillon à tête d'ours, détecte la magie (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "griffon",
          "tr": "griffon",
          "note": "Monstre hybride aquilin post-Conjonction (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Cockatrice",
          "tr": "Cockatrice",
          "note": "Monstre reptile ailé, cousin du griffon (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Royaumes du Nord",
          "tr": "Royaumes du Nord",
          "note": "Royaumes libres du Nord, face à Nilfgaard (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Iai",
          "tr": "Iai",
          "note": "Art du dégainé tranchant japonais (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Space Marine",
          "tr": "Space Marine",
          "note": "Surhumain génétiquement augmenté de l'Imperium (Warhammer 40K).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Académie d'Aretuza",
          "tr": "Académie d'Aretuza",
          "note": "Académie de magie d'Aretuza (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Vizima",
          "tr": "Vizima",
          "note": "Capitale de la Témérie, ville de Foltest (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "sorceleurs",
          "tr": "sorceleurs",
          "note": "Chasseurs de monstres mutants (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Kaedwen",
          "tr": "Kaedwen",
          "note": "Royaume du Nord voisin de la Témérie (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "熊學派",
          "tr": "École de l'Ours",
          "note": "Ordre sorceleur du nord, spécialisé en force (The Witcher).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "sorceleur",
          "tr": "sorceleur",
          "note": "Chasseur de monstres mutant (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Épreuve des Herbes",
          "tr": "Épreuve des Herbes",
          "note": "Rite de sélection des enfants sorceleurs (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Maître Sorceleur",
          "tr": "Maître Sorceleur",
          "note": "Rang supérieur d'une école sorceleure (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "orens",
          "tr": "orens",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "sacoche d'alchimie",
          "tr": "sacoche d'alchimie",
          "note": "Sac d'alchimiste pour potions et ingrédients (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "咆哮熊頭項鏈",
          "tr": "Collier de Tête d'Ours Rugissant",
          "note": "Collier à tête d'ours rugissant de l'École (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "突變",
          "tr": "Mutation",
          "note": "Altération génétique des sorceleurs (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "威倫",
          "tr": "Velen",
          "note": "Région marécageuse du Nord, fief du Baron (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "學徒",
          "tr": "Apprenti",
          "note": "Jeune novice en formation auprès d'un maître (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "天球交匯",
          "tr": "Conjonction des Sphères",
          "note": "Cataclysme qui croisa les mondes (The Witcher).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "非人種族",
          "tr": "non-humains",
          "note": "Races non-humaines du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "詛咒",
          "tr": "Malédiction",
          "note": "Sortilège néfaste lancé sur une victime (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "貓",
          "tr": "Élixir du Chat",
          "note": "Potion de vision nocturne du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "Mutation",
          "tr": "Mutation",
          "note": "Altération génétique des sorceleurs (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Oreton",
          "tr": "Oreton",
          "note": "Village de Velen connu pour ses courses (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Signe d'Axii",
          "tr": "Signe d'Axii",
          "note": "Signe de persuasion et de charme (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Armure de l'École de l'Ours",
          "tr": "Armure de l'École de l'Ours",
          "note": "Armure lourde des sorceleurs de l'Ours (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "épée en acier de l'École de l'Ours",
          "tr": "épée en acier de l'École de l'Ours",
          "note": "Lame d'acier pour humains du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "épée en argent de l'École de l'Ours",
          "tr": "épée en argent de l'École de l'Ours",
          "note": "Lame d'argent contre les monstres (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Nekkers",
          "tr": "Nekkers",
          "note": "Petits nécrophages des marais de Velen (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "nécrophages",
          "tr": "nécrophages",
          "note": "Mangeurs de cadavres des berges (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Armure d'École de Sorceleur",
          "tr": "Armure d'école de sorceleur",
          "note": "Armure d'école de sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Longue épée de Velen",
          "tr": "Longue épée de Velen",
          "note": "Épée longue d'arme forgée à Velen (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Foglet",
          "tr": "Foglet",
          "note": "Spectre des brumes, nécrophage (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Épée en argent de l'École de l'Ours",
          "tr": "Épée en argent de l'École de l'Ours",
          "note": "Lame d'argent contre les monstres (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Goules",
          "tr": "Goules",
          "note": "Nécrophages des cimetières (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Temple",
          "tr": "Temple",
          "note": "Édifice cultuel du village de Bois-Brûlé (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Nid de Corbeau",
          "tr": "Nid de Corbeau",
          "note": "Fief du Baron-Sanglier, Perchefranc (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Duneham",
          "tr": "Duneham",
          "note": "Village de Velen, théâtre du cannibalisme (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Déesse Mellitele",
          "tr": "Déesse Mellitele",
          "note": "Déesse de la fertilité et de la guérison (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Yeux félins",
          "tr": "Yeux félins",
          "note": "Yeux noirs à pupille verticale, signe mutant (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Midcops",
          "tr": "Midcopse",
          "note": "Village de Velen, terre du Baron-Sanglier (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "Armure de Temeria",
          "tr": "Armure de Temeria",
          "note": "Armure des soldats temeriens (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Grand Maître",
          "tr": "Grand Maître",
          "note": "Rang supérieur d'une école sorceleure (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "oren",
          "tr": "oren",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "drowner",
          "tr": "Noyeur",
          "note": "Nécrophage amphibie des berges (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "sorcière des marais",
          "tr": "sorcière des marais",
          "note": "Créature amphibie des marais de Velen (The Witcher, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "goules",
          "tr": "goules",
          "note": "Nécrophages des cimetières (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Feu Éternel",
          "tr": "Feu Éternel",
          "note": "Culte novigradien du feu sacré (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Mahakam",
          "tr": "Mahakam",
          "note": "Massif montagneux des nains (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Gors Velen",
          "tr": "Gors Velen",
          "note": "Port de Velen, place de Gors Velen (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Vranns",
          "tr": "Vranns",
          "note": "Peuple reptilien ancien de Mahakam (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Werebbubbs",
          "tr": "Werebbubbs",
          "note": "Peuple velu ancien, les werebbubbs (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Silver Heron",
          "tr": "Héron Argenté",
          "note": "Auberge du Héron argenté de Gors Velen (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Fonction d'assistance aux signes",
          "tr": "Fonction d'assistance aux signes",
          "note": "Module d'aide à l'incantation des signes (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "Noyeurs",
          "tr": "Noyeurs",
          "note": "Nécrophages amphibies des berges (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "bio-ordinateur",
          "tr": "bio-ordinateur",
          "note": "Organe de calcul biologique implanté (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Détection de traces",
          "tr": "Détection de traces",
          "note": "Compétence de pistage des sorceleurs (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Signe de Quen",
          "tr": "Signe de Quen",
          "note": "Signe de protection du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Lac Velen",
          "tr": "Lac Velen",
          "note": "Plan d'eau de la région de Velen (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "marais vert",
          "tr": "marais vert",
          "note": "Marécage de Velen, terrain de chasse (The Witcher, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Melitele",
          "tr": "Melitele",
          "note": "Déesse de la fertilité et de la guérison (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "Culte cannibale",
          "tr": "Culte cannibale",
          "note": "Secte anthropophage démantelée par Lann (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Witchers",
          "tr": "Sorceleurs",
          "note": "Chasseurs de monstres mutants (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Kanabō",
          "tr": "Kanabō",
          "note": "Massue japonaise en bois de chêne (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Sorceleur Signs",
          "tr": "Signes de Sorceleur",
          "note": "Magies simples du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Épée en Acier de l'École de l'Ours",
          "tr": "Épée en Acier de l'École de l'Ours",
          "note": "Lame d'acier des sorceleurs de l'Ours (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "cerveau bio-informatique",
          "tr": "cerveau bio-informatique",
          "note": "Organe de calcul biologique implanté (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Union Humaine",
          "tr": "Union Humaine",
          "note": "Fédération humaine du monde d'origine de Lann (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Alchemy Bag",
          "tr": "Sac d'alchimie",
          "note": "Sac d'alchimiste pour potions et ingrédients (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "élixir 【Chat】",
          "tr": "élixir 【Chat】",
          "note": "Potion de vision nocturne du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Drowners",
          "tr": "Noyeurs",
          "note": "Nécrophages amphibies des berges (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "Signes",
          "tr": "Signes",
          "note": "Magies simples du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Témérie",
          "tr": "Témérie",
          "note": "Royaume du Nord régi par Foltest (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Emblème du Lys Blanc de Témérie",
          "tr": "Emblème du Lys Blanc de Témérie",
          "note": "Emblème royal de la Témérie (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Guiterne",
          "tr": "Guiterne",
          "note": "Instrument à cordes pincées du ménestrel (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Chirurgie",
          "tr": "Chirurgie",
          "note": "Art médical de campagne appris par Lann (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Novigrad",
          "tr": "Novigrad",
          "note": "Cité libre du Nord, port marchand (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Village de Lindenvale",
          "tr": "Village de Lindenvale",
          "note": "Village de Velen, près de Gors Velen (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Village de Bois-Brûlé",
          "tr": "Village de Bois-Brûlé",
          "note": "Village de Velen nommé Bois-Brûlé (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Guérisseur",
          "tr": "Guérisseur",
          "note": "Soigneur de village, guérisseur traditionnel (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "QUEN",
          "tr": "Quen",
          "note": "Signe de protection du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "AARD",
          "tr": "Aard",
          "note": "Signe de télékinésie : onde de choc (The Witcher).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "Igni",
          "tr": "Igni",
          "note": "Signe de feu : jet de flammes du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "élixir",
          "tr": "élixir",
          "note": "Potion magique du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Tranche-acier",
          "tr": "Tranche-acier",
          "note": "Technique de lame de Lann, tranche-acier (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Frappe plongeante de rage",
          "tr": "Frappe plongeante de rage",
          "note": "Technique de plongeon en furie de Lann (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "clan Udvik",
          "tr": "clan Udvik",
          "note": "Clan de dresseurs de loups de Skellige (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Îles de Skellige",
          "tr": "Îles de Skellige",
          "note": "Archipel nordique de guerriers (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Continent",
          "tr": "Continent",
          "note": "Le monde principal des sorceleurs (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Le Fouet et le Coursier Ardent",
          "tr": "Le Fouet et le Coursier Ardent",
          "note": "Auberge citée au récit, lieu de rencontre (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "élixir Blizzard",
          "tr": "élixir Blizzard",
          "note": "Potion tempétueuse du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Palais de Loxia",
          "tr": "Palais de Loxia",
          "note": "Demeure seigneuriale de Loxia, palace cité (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Succube",
          "tr": "Succube",
          "note": "Démone séductrice qui vole la vie (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Swallow",
          "tr": "Hirondelle",
          "note": "Potion de soin rapide du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Pure White Raffard's Decoction",
          "tr": "Décocté de Raffard le Blanc",
          "note": "Décocté de guérison de Raffard le Blanc (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Hydromel Blanc Fortifié",
          "tr": "Hydromel Blanc Fortifié",
          "note": "Boisson fortifiante du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Recouvreur de dettes",
          "tr": "Recouvreur de dettes",
          "note": "Métier : percevoir les dettes pour le compte (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Academy of Aretuza",
          "tr": "Académie d'Aretuza",
          "note": "Académie de magie d'Aretuza (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Head-Eater",
          "tr": "Mangeur de têtes",
          "note": "Monstre anthropophage collectionnant les têtes (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "White Wolf",
          "tr": "Loup Blanc",
          "note": "Épithète de Geralt, Gwynbleidd (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Rectress",
          "tr": "Rectrice",
          "note": "Titre de la directrice d'Aretuza (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Academy Hunter",
          "tr": "Chasseur d'académie",
          "note": "Chasseur au service de l'académie d'Aretuza (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Bio-computer",
          "tr": "Bio-ordinateur",
          "note": "Organe de calcul biologique implanté (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Palace of Loxia",
          "tr": "Palais de Loxia",
          "note": "Demeure seigneuriale de Loxia, palace cité (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "bourse alchimique",
          "tr": "bourse alchimique",
          "note": "Sac d'alchimiste pour potions et ingrédients (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Téméria",
          "tr": "Téméria",
          "note": "Royaume du Nord régi par Foltest (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "oréns",
          "tr": "oréns",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Specter",
          "tr": "Spectre",
          "note": "Revenant du bestiaire sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Épée en Acier de l'École de l'Ours",
          "tr": "Épée en acier de l'École de l'Ours",
          "note": "Lame d'acier des sorceleurs de l'Ours (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Silver Sword",
          "tr": "Épée d'argent",
          "note": "Lame d'argent contre les monstres (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Griffon",
          "tr": "Griffon",
          "note": "Monstre hybride aquilin post-Conjonction (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Grand Maître de l'École de l'Ours",
          "tr": "Grand Maître de l'École de l'Ours",
          "note": "Chef supérieur de l'École de l'Ours (The Witcher).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "AXI Sign",
          "tr": "Signe d'Axii",
          "note": "Signe de persuasion et de charme (The Witcher).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "Sorceleur Medallion  -  Bear School",
          "tr": "Médaillon de Sorceleur : École de l'Ours",
          "note": "Médaillon à tête d'ours de l'École (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Conjonction des Sphères",
          "tr": "Conjonction des Sphères",
          "note": "Cataclysme qui croisa les mondes (The Witcher).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "nekkers",
          "tr": "nekkers",
          "note": "Petits nécrophages des marais de Velen (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Mutants",
          "tr": "Mutants",
          "note": "Êtres mutés par les essais (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Cercle d'incantation",
          "tr": "Cercle d'incantation",
          "note": "Cercle rituel de téléportation (The Witcher).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Skellige",
          "tr": "Skellige",
          "note": "Archipel nordique de guerriers (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Winterfell",
          "tr": "Winterfell",
          "note": "Fief des Stark dans le Nord (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "portail",
          "tr": "portail",
          "note": "Passage magique entre deux lieux (The Witcher).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Graine génétique",
          "tr": "Graine génétique",
          "note": "Semence génétique d'un Space Marine (Warhammer 40K).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Sorceress",
          "tr": "Sorcière",
          "note": "Magicienne praticienne des Art (The Witcher).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "Lys blanc de Temeria",
          "tr": "Lys blanc de Temeria",
          "note": "Emblème royal de la Témérie (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Trial of the Herbs",
          "tr": "Épreuve des Herbes",
          "note": "Rite de sélection des enfants sorceleurs (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Retinal projection",
          "tr": "Projection rétinienne",
          "note": "Affichage direct dans la rétine (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "White Raffard Decoction",
          "tr": "Décocté de Raffard le Blanc",
          "note": "Décocté de guérison de Raffard le Blanc (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Thunder and Snowstorm",
          "tr": "Tonnerre et Blizzard",
          "note": "Potion tempétueuse du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Fortified White Mead",
          "tr": "Hydromel Blanc Fortifié",
          "note": "Boisson fortifiante du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Mother's Tears",
          "tr": "Larmes de la Mère",
          "note": "Potion larmoyante du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Port-Réal",
          "tr": "Port-Réal",
          "note": "Capitale des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Armor",
          "tr": "Armure",
          "note": "Protection métallique portée au combat (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Westeros",
          "tr": "Westeros",
          "note": "Continent des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Nekker",
          "tr": "Nekker",
          "note": "Petit nécrophage des marais de Velen (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Drowner",
          "tr": "Noyeur",
          "note": "Nécrophage amphibie des berges (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "Interdimensional Crossing",
          "tr": "Traversée Interdimensionnelle",
          "note": "Passage entre les mondes du multivers (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Witcher Eyes",
          "tr": "Yeux de Sorceleur",
          "note": "Yeux noirs à pupille féline, signe mutant (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Tonnerre",
          "tr": "Tonnerre",
          "note": "Potion orageuse du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Blizzard",
          "tr": "Blizzard",
          "note": "Potion tempétueuse du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Signe d'Axii",
          "tr": "Signe d'Axii",
          "note": "Signe de persuasion et de charme (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "École du Griffon",
          "tr": "École du Griffon",
          "note": "École sorceleur fondée par Erland de Larvik (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "races anciennes",
          "tr": "races anciennes",
          "note": "Vestiges laissés par les Anciens, mystère du récit (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Sang Noir",
          "tr": "Sang Noir",
          "note": "Potion qui empoisonne le sang du prédateur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Main",
          "tr": "Main",
          "note": "Mot isolé capté par l'appli hors contexte (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Gwent",
          "tr": "Gwent",
          "note": "Jeu de cartes populaire du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Anciens Dieux",
          "tr": "Anciens Dieux",
          "note": "Vieux Dieux de Westeros, culte des Stark (Game of Thrones).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Duc du Nord",
          "tr": "Duc du Nord",
          "note": "Titre nobiliaire du nord du Continent (The Witcher, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Alchimie",
          "tr": "Alchimie",
          "note": "Art de préparation des potions (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "sac magique",
          "tr": "sac magique",
          "note": "Besace enchantée aux capacités accrues (roman).",
          "verdict": "garder",
          "cat": "item"
        }
      ],
      "characters": [
        {
          "raw": "哈姆",
          "tr": "Ham",
          "note": "Hameau de Velen, village de pêche (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "赫伯特爵士",
          "tr": "Sir Herbert",
          "note": "Entrée générée : notable dans un souvenir des Emperor's Children (Warhammer 40K, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "萨芬",
          "tr": "Saphin",
          "note": "Villageois craint, figure d'autorité locale (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "老汉森",
          "tr": "Vieux Hansen",
          "note": "Doyen du village de Bois-Brûlé, assuré d'un enfant (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "内肯",
          "tr": "Neken",
          "note": "Villageois de Bois-Brûlé, témoin du charnier (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "康代尔",
          "tr": "Condaire",
          "note": "Village de l'est de Velen, camp fortifié voisin (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "唐纳夫人",
          "tr": "Mme Donner",
          "note": "Couturière experte du village de Bois-Brûlé (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "斯特伦格",
          "tr": "Strenger",
          "note": "Philippe Strenger, le Baron-Sanglier (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "米德考普斯",
          "tr": "Midcopse",
          "note": "Village de Velen, terre du Baron-Sanglier (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "杜恩罕",
          "tr": "Duneham",
          "note": "Village de Velen, théâtre du cannibalisme (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "约克",
          "tr": "York",
          "note": "Villageois cité dans l'enquête cannibale (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "菲利普·斯特伦格",
          "tr": "Philippe Strenger",
          "note": "Baron-Sanglier de Perchefranc, père de Tamara (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "泰沙",
          "tr": "Tessa",
          "note": "Enfant du village, fille encore petite (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "伊凡",
          "tr": "Ivan",
          "note": "Villageois de Bois-Brûlé, proche du doyen (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "希波娜",
          "tr": "Hippona",
          "note": "Jeune villageoise timide de Bois-Brûlé (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "小特纳",
          "tr": "Petit Turner",
          "note": "Petit garçon du village, figurant du récit (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "辛特拉的波尔东",
          "tr": "Bordone de Cintra",
          "note": "Sorceleur de l'Ours renégat de Cintra, criminel (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "贾维斯",
          "tr": "Jarvis",
          "note": "Référence à l'IA de Stark, pour le bio-cerveau (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "威伦",
          "tr": "Velen",
          "note": "Région marécageuse du Nord, fief du Baron-Sanglier (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "波尔东",
          "tr": "Poldon",
          "note": "Sorceleur de l'École de l'Ours, mentor de Lann (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "奥瑞登",
          "tr": "Oreton",
          "note": "Village de Velen connu pour ses courses (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "蓝恩",
          "tr": "Lann",
          "note": "Protagoniste : Astartes adopté par l'École de l'Ours (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "藍恩",
          "tr": "Lann",
          "note": "Protagoniste : Astartes adopté par l'École de l'Ours (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Bernie",
          "tr": "Bernie",
          "note": "Nocher d'Oreton, passeur en barque (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Arya",
          "tr": "Arya",
          "note": "Enfant de Westeros douée pour la magie, à Aretuza (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Mentos",
          "tr": "Mentos",
          "note": "Surnom du bio-cerveau installé chez Lann (Warhammer 40K, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Loup",
          "tr": "Loup",
          "note": "Canidé du bestiaire sorceleur (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Popeye",
          "tr": "Popeye",
          "note": "Poney de Lann, monture patiente au poil roux (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Loup Blanc",
          "tr": "Loup Blanc",
          "note": "Épithète de Geralt, Gwynbleidd le Loup Blanc (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Foltest",
          "tr": "Foltest",
          "note": "Roi de Témérie, père de l'héritière Adda (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Lann de Cintra",
          "tr": "Lann de Cintra",
          "note": "Nom complet de Lann, lié à Cintra (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Margarita",
          "tr": "Margarita",
          "note": "Margarita Laux-Antille, rectrice d'Aretuza (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Tissaya",
          "tr": "Tissaia",
          "note": "Tissaia de Vries, grande mage de Thanedd (The Witcher).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "波爾東",
          "tr": "Poldon",
          "note": "Sorceleur de l'École de l'Ours, mentor de Lann (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "秀",
          "tr": "Xiu",
          "note": "Entrée de l'appli, capture hors contexte (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Visserlad",
          "tr": "Velerad",
          "note": "Seigneur de Velen et prévôt de Vizima, Velerad (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Philippe",
          "tr": "Philippe",
          "note": "Philippe Strenger, forme courte (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "York",
          "tr": "York",
          "note": "Villageois cité dans l'enquête cannibale (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Mellitele",
          "tr": "Melitele",
          "note": "Déesse de la fertilité et de la guérison (The Witcher).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "Allen",
          "tr": "Allen",
          "note": "Villageois secondaire du hameau de pêche (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Yoana",
          "tr": "Yoana",
          "note": "Forgeronne de Perchefranc, experte en armures (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Fergus",
          "tr": "Fergus",
          "note": "Apprenti en chef de Maître Tull Butcher (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Tull Butcher",
          "tr": "Tull Butcher",
          "note": "Maître forgeron de la forge visitée par Lann (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Butcher",
          "tr": "Butcher",
          "note": "Tull Butcher, maître forgeron, forme courte (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Madame Donner",
          "tr": "Mme Donner",
          "note": "Couturière experte du village de Bois-Brûlé (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Donner",
          "tr": "Donner",
          "note": "Madame Donner, couturière du village (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Ivan",
          "tr": "Ivan",
          "note": "Villageois de Bois-Brûlé, proche du doyen (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Roach",
          "tr": "Roach",
          "note": "Jument de Geralt, fidèle monture (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Willis",
          "tr": "Willis",
          "note": "Jeune homme du village, confronté à Lann (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Mangeur de têtes",
          "tr": "Mangeur de têtes",
          "note": "Monstre anthropophage collectionnant les têtes (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Philippe Strenger",
          "tr": "Philippe Strenger",
          "note": "Baron-Sanglier de Perchefranc (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Veserad",
          "tr": "Velerad",
          "note": "Prévôt de Vizima, même personne que Velerad (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "White",
          "tr": "White",
          "note": "Jeune garçon du village, voisin de Lann (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Petit White",
          "tr": "Petit White",
          "note": "Le petit White, garçon du village (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Donna",
          "tr": "Donna",
          "note": "Madame Donner, couturière du village (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Hansen",
          "tr": "Hansen",
          "note": "Doyen du village de Bois-Brûlé, autorité locale (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Ubank",
          "tr": "Ubank",
          "note": "Guerrier du clan Udvik, à Skellige (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Udvik",
          "tr": "Udvik",
          "note": "Clan de dresseurs de loups de Skellige (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Safra",
          "tr": "Safra",
          "note": "Villageois respecté et craint du hameau (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Cannibale",
          "tr": "Cannibale",
          "note": "Tueur anthropophage de Duneham, traqué par Lann (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Rita",
          "tr": "Rita",
          "note": "Villageoise secondaire du récit de Velen (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Mr. Lann",
          "tr": "M. Lann",
          "note": "Lann, vouvoiement poli par les villageois (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Boucher de je-ne-sais-où",
          "tr": "Boucher de Blaviken",
          "note": "Surnom du sorceleur Geralt de Rivia (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Philippa",
          "tr": "Philippa",
          "note": "Philippa Eilhart, mage aux yeux d'or (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Triss",
          "tr": "Triss",
          "note": "Triss Merigold, magicienne amie de Geralt (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Keira",
          "tr": "Keira",
          "note": "Keira Metz, magicienne de la Loge (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "monstre de mutant",
          "tr": "monstre mutant",
          "note": "Créature mutée du bestiaire (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "le mutant",
          "tr": "le mutant",
          "note": "Le mutant : être altéré par les essais (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Old Allen",
          "tr": "Vieux Allen",
          "note": "Vieux Allen, villageois du hameau (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Mme. Donner",
          "tr": "Mme Donner",
          "note": "Couturière experte du village de Bois-Brûlé (roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "Nymphe",
          "tr": "Nymphe",
          "note": "Esprit féminin des eaux du bestiaire (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Triss Merigold",
          "tr": "Triss Merigold",
          "note": "Triss Merigold, magicienne amie de Geralt (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Mme Donner",
          "tr": "Mme Donner",
          "note": "Madame Donner, couturière du village (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Stark",
          "tr": "Stark",
          "note": "Famille royale de Winterfell, lignée d'Arya (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Keira Metz",
          "tr": "Keira Metz",
          "note": "Keira Metz, magicienne de la Loge (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Merigold",
          "tr": "Merigold",
          "note": "Triss Merigold, forme courte du nom (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Raffard le Blanc",
          "tr": "Raffard le Blanc",
          "note": "Raffard le Blanc, guérisseur légendaire (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "La Dame",
          "tr": "La Dame",
          "note": "Dame notable citée au récit, aristocrate (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Arya Stark",
          "tr": "Arya Stark",
          "note": "Enfant de Westeros douée pour la magie, à Aretuza (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Sang de Loup courant",
          "tr": "Sang de Loup courant",
          "note": "Tempérament sauvage des Stark, hérité par Arya (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "gamin",
          "tr": "gamin",
          "note": "Enfant du village, figurant du récit (roman).",
          "verdict": "garder",
          "gender": "Male"
        }
      ]
    },
    {
      "id": "bloc2",
      "corrige": true,
      "title": "Bloc 2 · Vol 2 : Witcher : la chasse au commanditaire et le culte de Dagon",
      "capture": "104 fiches (65 terms + 39 personnages). Verdicts : 12 corriger / 92 garder.",
      "observations": [
        "notes-bloc-02-03.py  -  vol 2 Witcher Dagon + vol 3 Westeros/GoT (16/11/2026)"
      ],
      "terms": [
        {
          "raw": "Aerondight",
          "tr": "Aerondight",
          "note": "Épée de la Dame du Lac, lame fée (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Épée de la Dame du Lac",
          "tr": "Épée de la Dame du Lac",
          "note": "Lame offerte par la Dame du Lac (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "École du Loup",
          "tr": "École du Loup",
          "note": "École sorceleur de Kaer Morhen (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "médaillon d'argent",
          "tr": "médaillon d'argent",
          "note": "Médaillon d'argent de l'École du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Kaer Morhen",
          "tr": "Kaer Morhen",
          "note": "Vieille forteresse des sorceleurs du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Magie du Chaos",
          "tr": "Magie du Chaos",
          "note": "Magie brute tirée du Chaos (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Brugge",
          "tr": "Brugge",
          "note": "Royaume du Nord voisins de Témérie (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Traversée Interdimensionnelle",
          "tr": "Traversée Interdimensionnelle",
          "note": "Passage entre les mondes du multivers (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Second Heart",
          "tr": "Second Cœur",
          "note": "Implant Space Marine : le cœur de secours (Warhammer 40K).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Empire de Nilfgaard",
          "tr": "Empire de Nilfgaard",
          "note": "Empire du Sud, puissance conquérante (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Rivia",
          "tr": "Rivia",
          "note": "Patrie d'adoption de Geralt, cité du Sud (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Village des Eaux Sombres",
          "tr": "Village des Eaux Sombres",
          "note": "Village du culte de Dagon, aux eaux sombres (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Butcher of Blaviken",
          "tr": "Boucher de Blaviken",
          "note": "Épithète de Geralt, boucher de Blaviken (The Witcher).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "Archmage",
          "tr": "Archimage",
          "note": "Plus haut rang des mages du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Reine Mère de l'Ouest",
          "tr": "Reine Mère de l'Ouest",
          "note": "Déesse chinoise Xiwangmu, reine-mère de l'Ouest (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "île de l'Hirondelle Noire",
          "tr": "Île de la Sterne Noire",
          "note": "Forme fautive du traducteur ; île du culte de Dagon, repaire maritime (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "lac Vizima",
          "tr": "Lac Vizima",
          "note": "Plan d'eau proche de la capitale temerienne (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "Emperor's Children",
          "tr": "Enfants de l'Empereur",
          "note": "Légion traitresse de Fulgrim, IIIe légion (Warhammer 40K).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Gang des Crocs de Serpent",
          "tr": "Gang des Crocs de Serpent",
          "note": "Bandits de la région de Brugge, crocs de serpent (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Maison de la Nuit",
          "tr": "Maison de la Nuit",
          "note": "Repaire du gang des Crocs de Serpent (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "scolopendromorphes",
          "tr": "scolopendromorphes",
          "note": "Myriapodes géants du bestiaire du récit (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Culte de Dagon",
          "tr": "Culte de Dagon",
          "note": "Secte maritime démantelée par Lann (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Culte du Soleil",
          "tr": "Culte du Soleil",
          "note": "Secte solaire du récit, adepte du feu (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Skelligeois",
          "tr": "Skelligérien",
          "note": "Habitant de l'archipel de Skellige (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Université d'Oxenfurt",
          "tr": "Université d'Oxenfurt",
          "note": "Haute école de savoir de Oxenfurt (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Signe de Sorceleur",
          "tr": "Signe de Sorceleur",
          "note": "Magie simple du sorceleur : signe mineur (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Freya",
          "tr": "Freya",
          "note": "Déesse mère de Skellige, épouses et moissons (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Sword Master",
          "tr": "Maître d'Escrime",
          "note": "Maître ès escrime, titre d'armes (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "garde d'élite",
          "tr": "garde d'élite",
          "note": "Escorte armée de haut rang du récit (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "chevaliers nobles",
          "tr": "chevaliers nobles",
          "note": "Chevaliers de haute naissance, caste guerrière (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "chevaliers errants",
          "tr": "chevaliers errants",
          "note": "Chevaliers sans seigneur du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "garde de Skellige",
          "tr": "garde de Skellige",
          "note": "Guerriers d'escorte de Skellige (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "culte de Dagon",
          "tr": "culte de Dagon",
          "note": "Secte maritime démantelée par Lann (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "graine génétique",
          "tr": "graine génétique",
          "note": "Semence génétique d'un Space Marine (Warhammer 40K).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "noyadeurs",
          "tr": "Noyeurs",
          "note": "Nécrophages amphibies des berges (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "Limiers",
          "tr": "Limiers",
          "note": "Meute de chiens de chasse du récit (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "point de téléportation",
          "tr": "point de téléportation",
          "note": "Nœud de téléportation du réseau (The Witcher, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "algorithme d'interception",
          "tr": "algorithme d'interception",
          "note": "Module de calcul anti-projectile (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "nécromancie",
          "tr": "nécromancie",
          "note": "Magie interdite qui lève les morts (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "runes de téléportation",
          "tr": "runes de téléportation",
          "note": "Pierres de voyage instantanée (The Witcher, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "pro-nilfgaardiennes",
          "tr": "pro-nilfgaardiennes",
          "note": "Factions favorables à Nilfgaard (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Kaedwen Stout",
          "tr": "Stout de Kaedwen",
          "note": "Bière brune forte brassée à Kaedwen (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Five Chivalric Virtues",
          "tr": "Cinq Vertus Chevaleresques",
          "note": "Idéal chevaleresque de la Dame du Lac (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Silver Sword of the Higher Bear School",
          "tr": "Épée d'argent supérieure de l'École de l'Ours",
          "note": "Lame d'argent supérieure de l'École de l'Ours (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Sword of Chivalric Virtues: Aerondight",
          "tr": "Épée des Vertus Chevaleresques : Aerondight",
          "note": "Épée de la Dame du Lac, l'Aerondight (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Poison de Pendu",
          "tr": "Poison de Pendu",
          "note": "Toxine distillée d'un pendu, poison lent (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Murky Waters",
          "tr": "Eaux Troubles",
          "note": "Village des Eaux Sombres, eaux troubles (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Salamandra",
          "tr": "Salamandre",
          "note": "Secte de magiciens criminels de Vizima (The Witcher).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "Bombe Étoile Dansante",
          "tr": "Bombe Étoile Dansante",
          "note": "Bombe incendiaire du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Décoction de foglet",
          "tr": "Décoction de foglet",
          "note": "Décoction de sorceleur à base de foglet (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Relict Oil",
          "tr": "Huile contre les vestiges",
          "note": "Huile de sorceleur contre les reliques (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Val",
          "tr": "Val",
          "note": "Lieu-dit du récit, val de montagne (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "île de l'Anguille Noire",
          "tr": "île de l'Anguille Noire",
          "note": "Île du culte de Dagon, l'anguille noire (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "cotton armor",
          "tr": "armure de coton",
          "note": "Armure de coton, protection légère (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Vodyanoï Corrompus",
          "tr": "Vodyanoï Corrompus",
          "note": "Amphibiens corrompus par le culte (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Foi des Sept",
          "tr": "Foi des Sept",
          "note": "Religion des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Gemme de Sang",
          "tr": "Gemme de Sang",
          "note": "Gemme rituelle du culte de Dagon (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Autel de Dagon",
          "tr": "Autel de Dagon",
          "note": "Autel sacrificiel du culte de Dagon (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Protocole de Défense Mentale",
          "tr": "Protocole de Défense Mentale",
          "note": "Module anti-intrusion du bio-cerveau (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Forêt de Maribor",
          "tr": "Forêt de Maribor",
          "note": "Bois de Maribor, forêt temerienne (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "succube",
          "tr": "succube",
          "note": "Démone séductrice qui vole la vie (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Space Marines",
          "tr": "Space Marines",
          "note": "Surhumains génétiquement augmentés de l'Imperium (Warhammer 40K).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Cinq Vertus Chevaleresques",
          "tr": "Cinq Vertus Chevaleresques",
          "note": "Idéal chevaleresque de la Dame du Lac (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Gene-Sealed Memory",
          "tr": "Mémoire Scellée par les Gènes",
          "note": "Souvenirs scellés au gene-seed de Lann (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Cone Crystal",
          "tr": "Cristal Conique",
          "note": "Cristal conique, artefact du récit (roman).",
          "verdict": "garder",
          "cat": "item"
        }
      ],
      "characters": [
        {
          "raw": "摩根",
          "tr": "Morgan",
          "note": "Savant de l'escorte, analyste des sorceleurs (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "赛莲娜",
          "tr": "Serena",
          "note": "Fille du chef du Village des Eaux Sombres (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "荣格",
          "tr": "Jung",
          "note": "Chef de la bande des Crocs de Serpent (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "德克兰",
          "tr": "Declan",
          "note": "Entrée générée : apothicaire dans un souvenir des Emperor's Children (Warhammer 40K, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Geralt",
          "tr": "Geralt",
          "note": "Sorceleur blanc-cheveux de l'École du Loup (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Geralt de Rivia",
          "tr": "Geralt de Rivia",
          "note": "Sorceleur légendaire, le Loup Blanc de Rivia (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Bruxa",
          "tr": "Bruxa",
          "note": "Vampire-femelle hurleuse du bestiaire (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Vesemir",
          "tr": "Vesemir",
          "note": "Vieux maître de l'École du Loup à Kaer Morhen (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Dame du Lac",
          "tr": "Dame du Lac",
          "note": "Fée souveraine du lac, dispensatrice de dons (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Stygga",
          "tr": "Stygga",
          "note": "Fief du commanditaire, comté de Stygga (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Tissaia",
          "tr": "Tissaia",
          "note": "Tissaia de Vries, grande mage de Thanedd (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Gaunter O'Dimm",
          "tr": "Gaunter O'Dimm",
          "note": "Marchand de miroirs aux vœux à prix d'âme (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Geralt de Riv",
          "tr": "Geralt de Rivia",
          "note": "Sorceleur légendaire, le Loup Blanc de Rivia (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Berengar",
          "tr": "Berengar",
          "note": "Sorceleur de l'École du Loup, déserteur (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "ourson",
          "tr": "ourson",
          "note": "Ourson, jeune ours recueilli par Lann (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Dame du lac",
          "tr": "Dame du lac",
          "note": "Fée souveraine du lac, la Dame du Lac (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "le fossile vivant",
          "tr": "le fossile vivant",
          "note": "Surnom moqueur d'un ancien du récit (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "布拉維坎的屠屠夫",
          "tr": "Boucher de Blaviken",
          "note": "Épithète de Geralt, boucher de Blaviken (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "la Dame",
          "tr": "la Dame",
          "note": "La Dame du Lac, souveraine des eaux (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "La Reine Mère de l'Ouest",
          "tr": "La Reine Mère de l'Ouest",
          "note": "Déesse chinoise Xiwangmu, reine-mère de l'Ouest (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Dagon",
          "tr": "Dagon",
          "note": "Divinité maritime du culte des vodyanoï (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Jung",
          "tr": "Jung",
          "note": "Chef de la bande des Crocs de Serpent (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Alzure",
          "tr": "Alzur",
          "note": "Alzur, mage légendaire du Continent (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Stessa",
          "tr": "Stessa",
          "note": "Comte de l'administration royale, commanditaire (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Maître Miroir",
          "tr": "Maître Miroir",
          "note": "Gaunter O'Dimm, le Maître Miroir (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Gamin de verre",
          "tr": "Gamin de verre",
          "note": "Surnom de Gaunter O'Dimm avec Maître Miroir (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Morgan",
          "tr": "Morgan",
          "note": "Savant de l'escorte, analyste des sorceleurs (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Adda",
          "tr": "Adda",
          "note": "Princesse de Témérie, la striga Adda guérie (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Prinzlav Stessa",
          "tr": "Prinzislav Stessa",
          "note": "Comte de Stygga, commanditaire de l'affaire (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Prinzlav Stessa, Comte Stygga",
          "tr": "Prinzislav Stessa, comte de Stygga",
          "note": "Comte de Stygga, commanditaire de l'affaire (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Roche",
          "tr": "Roche",
          "note": "Entrée de l'appli, capture hors contexte (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "La Nymphe",
          "tr": "La Nymphe",
          "note": "Servante du culte de Dagon, nymphe des eaux (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Joffrey",
          "tr": "Joffrey",
          "note": "Prince héritier cruel de la couronne de fer (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Dame du Lake",
          "tr": "Dame du Lac",
          "note": "Fée souveraine du lac, la Dame du Lac (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Tissaia de Vries",
          "tr": "Tissaia de Vries",
          "note": "Tissaia de Vries, grande mage de Thanedd (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Serena",
          "tr": "Serena",
          "note": "Fille du chef du Village des Eaux Sombres (roman).",
          "verdict": "garder",
          "gender": "Female"
        }
      ]
    },
    {
      "id": "bloc3",
      "corrige": true,
      "title": "Bloc 3 · Vol 3 : Westeros : la conspiration Jon Arryn (Game of Thrones)",
      "capture": "239 fiches (134 terms + 105 personnages). Verdicts : 35 corriger / 204 garder.",
      "observations": [
        "notes-bloc-02-03.py  -  vol 2 Witcher Dagon + vol 3 Westeros/GoT (16/11/2026)"
      ],
      "terms": [
        {
          "raw": "皇后",
          "tr": "impératrice",
          "note": "Titre de l'épouse de l'empereur de Chine (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "夫人",
          "tr": "madame",
          "note": "Titre d'adresse pour une dame noble (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "破甲匕首",
          "tr": "Dague brise-armure",
          "note": "Dague conçue pour percer les armures (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔力炼金术",
          "tr": "Alchimie magique",
          "note": "Alchimie mêlant magie et matière (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "国王之手",
          "tr": "Main du Roi",
          "note": "Plus haut office des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "亚克西",
          "tr": "Axii",
          "note": "Signe de persuasion et de charme (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "金龙",
          "tr": "Dragon d'or",
          "note": "Monnaie d'or de Westeros (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙骨",
          "tr": "Os de dragon",
          "note": "Matériau léger des os de dragon (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "御龙者",
          "tr": "Chevaucheur de dragons",
          "note": "Chevaucheur targaryen des dragons (Game of Thrones).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "维斯特洛",
          "tr": "Westeros",
          "note": "Continent des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "冰原狼家徽",
          "tr": "Emblème du loup-garou",
          "note": "Héraldique des Stark : le loup géant (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "君临",
          "tr": "Port-Réal",
          "note": "Capitale des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "法印辅助功能",
          "tr": "Fonction d'assistance aux signes",
          "note": "Module d'aide à l'incantation des signes (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "翼手龙",
          "tr": "Ptérodactyle",
          "note": "Créature volante reptilienne du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "链甲",
          "tr": "Cotte de Mailles",
          "note": "Armure d'anneaux de métal entrelacés (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "冰原狼",
          "tr": "Loup géant",
          "note": "Loup géant des Stark, direwolf (Game of Thrones).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "格挡",
          "tr": "parade",
          "note": "Technique défensive : parer avec l'arme (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "指头",
          "tr": "doigts",
          "note": "Terme d'estoc : les doigts de la lame (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "体力",
          "tr": "Énergie physique du corps, vigueur (roman).",
          "note": "Énergie physique du corps, vigueur (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "封地",
          "tr": "Fief",
          "note": "Terre tenue d'un seigneur vassal (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "精灵",
          "tr": "Elves (Aen Seidhe)",
          "note": "Peuple ancien, les Aen Seidhe (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "板甲",
          "tr": "Armure de plaques",
          "note": "Armure de plaques d'acier (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "星际战士",
          "tr": "Space Marine",
          "note": "Surhumain génétiquement augmenté de l'Imperium (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "长枪",
          "tr": "Lance longue",
          "note": "Arme d'hast japonaise à longue hampe (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "铠甲",
          "tr": "Armure",
          "note": "Protection métallique du guerrier (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "刃",
          "tr": "Lame",
          "note": "Terme d'escrime : le fil de la lame (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "骑士团",
          "tr": "ordre chevaleresque",
          "note": "Ordre de chevalerie du Continent (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "叉尾龙",
          "tr": "Fourche-queue",
          "note": "Monstre dragon à queue fourchue (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "锁",
          "tr": "Verrouillage",
          "note": "Mécanisme de fermeture, la serrure du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "剑术",
          "tr": "Escrime",
          "note": "Art du maniement de l'épée, escrime (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "落叶",
          "tr": "Feuille qui tombe",
          "note": "Forme de chute de la feuille, esquive (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "噩梦",
          "tr": "Cauchemar",
          "note": "Songe effrayant du dormeur, cauchemar (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "帝皇之子",
          "tr": "Emperor's Children",
          "note": "Légion des Enfants de l'Empereur (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "高温",
          "tr": "Haute température",
          "note": "Chaleur extrême, contrainte de forge (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "法印",
          "tr": "signes",
          "note": "Magies simples du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "北境",
          "tr": "le Nord",
          "note": "Région septentrionale de Westeros, fief Stark (Game of Thrones).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "钉头锤",
          "tr": "Masse à pointes",
          "note": "Masse d'armes à pointes (Game of Thrones).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "奥伦币",
          "tr": "Pièce d'Oren",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "奥伦",
          "tr": "Orens",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "瓦雷利亚钢",
          "tr": "acier valyrien",
          "note": "Métal léger forgé par la magie (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "天球交汇裂隙",
          "tr": "Faille de la Conjonction des Sphères",
          "note": "Faille née de la Conjonction des Sphères (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "基因种子",
          "tr": "Gene-seed",
          "note": "Semence génétique d'un Space Marine (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "亚克西法印",
          "tr": "Signe d'Axii",
          "note": "Signe de persuasion et de charme (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "Clan Hirata",
          "tr": "Clan Hirata",
          "note": "Clan japonais du Domaine Hirata (Sekiro).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Domaine Hirata",
          "tr": "Domaine Hirata",
          "note": "Domaine du clan Hirata au Japon (Sekiro).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Naifu",
          "tr": "Ministre de l'Intérieur",
          "note": "Ministre de l'Intérieur d'Ashina (Sekiro).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "Castle Town",
          "tr": "Ville-Château",
          "note": "Ville-château du clan Ashina, forteresse (Sekiro).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Ashina",
          "tr": "Ashina",
          "note": "Clan de samouraïs dirigé par Isshin (Sekiro).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Nanban",
          "tr": "Nanban",
          "note": "Merchants étrangers du sud, armures (Sekiro).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "基因種子",
          "tr": "Gene-seed",
          "note": "Semence génétique d'un Space Marine (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "Viden",
          "tr": "Viden",
          "note": "Région de l'ouest de Nilfgaard (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "armure Nanban",
          "tr": "armure Nanban",
          "note": "Armure importée du sud, style Nanban (Sekiro).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Carpe Ascendante",
          "tr": "Carpe Ascendante",
          "note": "Technique Ashina : la Carpe Ascendante (Sekiro).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Style Ashina",
          "tr": "Style Ashina",
          "note": "École de combat du clan Ashina, sabre (Sekiro).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Chaos Magic",
          "tr": "Magie du Chaos",
          "note": "Magie brute tirée du Chaos (The Witcher).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Superior Ursine Armor",
          "tr": "Armure supérieure de l'École de l'Ours",
          "note": "Armure supérieure de l'École de l'Ours (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "天球交匯裂隙",
          "tr": "Faille de la Conjonction des Sphères",
          "note": "Faille née de la Conjonction des Sphères (The Witcher).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "domaine Hirata",
          "tr": "domaine Hirata",
          "note": "Domaine du clan Hirata au Japon (Sekiro).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Saint de l'Épée",
          "tr": "Saint de l'Épée",
          "note": "Isshin Ashina, titre du Saint de l'Épée (Sekiro).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "acier valyrien",
          "tr": "acier valyrien",
          "note": "Métal léger forgé par la magie (Game of Thrones).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "亞克西法印",
          "tr": "Signe d'Axii",
          "note": "Signe de persuasion et de charme (The Witcher).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "瓦雷利亞鋼",
          "tr": "Acier valyrien",
          "note": "Métal léger forgé par la magie (Game of Thrones).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "神教",
          "tr": "Le Culte",
          "note": "Secte religieuse du récit, culte caché (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "星際戰士",
          "tr": "Space Marine",
          "note": "Surhumain génétiquement augmenté de l'Imperium (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "奧倫幣",
          "tr": "Oren",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "亞克西",
          "tr": "Axii",
          "note": "Signe de persuasion et de charme (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "釘頭錘",
          "tr": "Masse à pointes",
          "note": "Masse d'armes à pointes (Game of Thrones).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "煉金術",
          "tr": "Alchimie",
          "note": "Art de transmutation et de potions (The Witcher).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "格擋",
          "tr": "Parade",
          "note": "Technique défensive : parer avec l'arme (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "精靈",
          "tr": "elfes",
          "note": "Peuple ancien, les Aen Seidhe (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "奧倫",
          "tr": "Oren",
          "note": "Monnaie temerienne de cuivre (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "維斯特洛",
          "tr": "Westeros",
          "note": "Continent des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "金龍",
          "tr": "Dragon d'Or",
          "note": "Monnaie d'or de Westeros (Game of Thrones).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "落葉",
          "tr": "Feuilles Mortes",
          "note": "Forme de chute de la feuille, esquive (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "劍術",
          "tr": "Escrime",
          "note": "Art du maniement de l'épée, escrime (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "騎士團",
          "tr": "Ordre des Chevaliers",
          "note": "Ordre de chevalerie du Continent (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "裁",
          "tr": "Jugement",
          "note": "Terme d'escrime : la coupe tranchante (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "鋒",
          "tr": "Tranchant",
          "note": "Terme d'escrime : le fil de la lame (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "公爵",
          "tr": "duc",
          "note": "Titre nobiliaire de haut rang (Game of Thrones).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "瓦雷利亞",
          "tr": "Valyria",
          "note": "Empire disparu des maîtres dragonniers (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "史塔克家",
          "tr": "Maison Stark",
          "note": "Maison du Nord, loups de Winterfell (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "七神",
          "tr": "Sept Dieux",
          "note": "Les Sept, divinités de Westeros (Game of Thrones).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "la Main",
          "tr": "la Main",
          "note": "Office suprême du roi, la Main (Game of Thrones).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Manteaux d'Or",
          "tr": "Manteaux dorés",
          "note": "Garde de la ville de Port-Réal (Game of Thrones).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "Royal Capital",
          "tr": "Port-Réal",
          "note": "Capitale des Sept Couronnes (Game of Thrones).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "比武審判",
          "tr": "Jugement par combat",
          "note": "Jugement par combat, ordalie légale (Game of Thrones).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "七神教會",
          "tr": "Foi des Sept",
          "note": "Religion des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "君臨",
          "tr": "Port-Réal",
          "note": "Capitale des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "龍骨",
          "tr": "Os de dragon",
          "note": "Matériau léger des os de dragon (Game of Thrones).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "禦龍者",
          "tr": "Chevaucheurs de dragons",
          "note": "Chevaucheurs targaryens des dragons (Game of Thrones).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "多斯拉克人",
          "tr": "Dothraki",
          "note": "Peuple cavalier des plaines (Game of Thrones).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "血龍狂舞",
          "tr": "Danse des dragons",
          "note": "Guerre civile targaryenne des dragons (Game of Thrones).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "坦格利安",
          "tr": "Targaryen",
          "note": "Dynastie dragonniers de Valyria (Game of Thrones).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Direwolf",
          "tr": "Direwolf",
          "note": "Loup géant des Stark, direwolf (Game of Thrones).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "紅堡",
          "tr": "Forteresse Rouge",
          "note": "Palais royal de Port-Réal (Game of Thrones).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "鋼鐵街",
          "tr": "Rue de l'Acier",
          "note": "Rue des forgerons de Port-Réal (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "首相塔",
          "tr": "Tour de la Main",
          "note": "Donjon de la Main du Roi (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "國王之手",
          "tr": "Main du Roi",
          "note": "Plus haut office des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "禦前會議",
          "tr": "Petit Conseil",
          "note": "Conseil restreint du roi (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "小小鳥",
          "tr": "Petits Oiseaux",
          "note": "Réseau d'informateurs de Varys (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "七神教義",
          "tr": "Dogmes des Sept",
          "note": "Croyances des Sept, dogmes (Game of Thrones).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Guet",
          "tr": "Guet",
          "note": "Corps de garde de la cité (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Garde Royale",
          "tr": "Garde Royale",
          "note": "Garde rapprochée du roi (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "manteaux d'or",
          "tr": "manteaux d'or",
          "note": "Garde de la ville de Port-Réal (Game of Thrones).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Porte de la Gadoue",
          "tr": "Porte de la Gadoue",
          "note": "Porte des remparts de Port-Réal (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Route Royale",
          "tr": "Route Royale",
          "note": "Grande route royale du roi, axe nord-sud (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Terres de la Couronne",
          "tr": "Terres de la Couronne",
          "note": "Domaines directs du roi autour de Port-Réal (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Conflans",
          "tr": "Conflans",
          "note": "Conflans, carrefour des royaumes (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Terres de l'Orage",
          "tr": "Terres de l'Orage",
          "note": "Région de la maison Baratheon (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Île du Dragon",
          "tr": "Peyredragon",
          "note": "Île forteresse targaryenne, Peyredragon (Game of Thrones).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "Neck",
          "tr": "le Col",
          "note": "Le Col, marais entre Nord et Sud (Game of Thrones).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "Main du Roi",
          "tr": "Main du Roi",
          "note": "Plus haut office des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Armure supérieure de l'École de l'Ours",
          "tr": "Armure supérieure de l'École de l'Ours",
          "note": "Armure supérieure de l'École de l'Ours (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Gué des Rubis",
          "tr": "Gué des Rubis",
          "note": "Bataille où mourut Rhaegar (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Guerre de l'Usurpateur",
          "tr": "Guerre de l'Usurpateur",
          "note": "Guerre de Robert contre les Targaryen (Game of Thrones).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Sept Couronnes",
          "tr": "Sept Couronnes",
          "note": "Royaumes unis de Westeros (Game of Thrones).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "dragons d'or",
          "tr": "dragons d'or",
          "note": "Monnaies d'or de Westeros (Game of Thrones).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Roi de l'Orage",
          "tr": "Roi de l'Orage",
          "note": "Titre du souverain de l'Orage (Game of Thrones).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "dague brise-armure",
          "tr": "dague brise-armure",
          "note": "Dague conçue pour percer les armures (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Adeptus Astartes",
          "tr": "Adeptus Astartes",
          "note": "Titre des légions de Space Marines (Warhammer 40K).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Magie Power",
          "tr": "Puissance Magique",
          "note": "Énergie magique mobilisée par les mages (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "médaillon de l'Ours du Sorceleur",
          "tr": "médaillon de l'Ours du Sorceleur",
          "note": "Médaillon à tête d'ours de l'École (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "dague en os de dragon",
          "tr": "dague en os de dragon",
          "note": "Dague taillée dans l'os de dragon (Game of Thrones).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Sakayaki",
          "tr": "Sakayaki",
          "note": "Rasage du crane du samouraï, sakayaki (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Semence génétique",
          "tr": "Semence génétique",
          "note": "Semence génétique d'un Space Marine (Warhammer 40K).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "tissu runique",
          "tr": "tissu runique",
          "note": "Étoffe tissée de runes magiques, protection (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Agent de croissance d'os de dragon",
          "tr": "Agent de croissance d'os de dragon",
          "note": "Poudre de croissance des os de dragon (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "culture d'organes par cristal",
          "tr": "culture d'organes par cristal",
          "note": "Culture d'organes via cristal (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Second Cœur",
          "tr": "Second Cœur",
          "note": "Implant Space Marine : le cœur de secours (Warhammer 40K).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "anesthetic powder",
          "tr": "poudre anesthésique",
          "note": "Poudre anesthésique du kit médical (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Scope",
          "tr": "Scope",
          "note": "Optique de visée du matériel de Lann (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "École de la Vipère",
          "tr": "École de la Vipère",
          "note": "École sorceleur du Sud, la Vipère (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Crystal Cultivation Project",
          "tr": "Projet de Culture de Cristaux",
          "note": "Programme de culture de cristaux (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Space Expansion Pack",
          "tr": "Pack d'Extension Spatiale",
          "note": "Module d'extension de l'espace de stockage (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "姐姐",
          "tr": "Sœur",
          "note": "Forme d'adresse pour la soeur aînée (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "主人",
          "tr": "Maître",
          "note": "Forme d'adresse respectueuse au supérieur (roman).",
          "verdict": "garder",
          "cat": "title"
        }
      ],
      "characters": [
        {
          "raw": "邓肯",
          "tr": "Duncan",
          "note": "Seigneur de Hautjardin, époux de Lyonel Baratheon (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "贝里席",
          "tr": "Baelish",
          "note": "Petyr Baelish, maître de la monnaie (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "狼",
          "tr": "Loup",
          "note": "Loup géant, animal totem des Stark (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "托布·莫特",
          "tr": "Tobho Mott",
          "note": "Forgeron d'armures de Port-Réal (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "詹德利",
          "tr": "Gendry",
          "note": "Apprenti forgeron, fils bâtard de Robert (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "乔里",
          "tr": "Jory",
          "note": "Garde du Nord au service d'Eddard (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "培提尔·贝里席",
          "tr": "Petyr Baelish",
          "note": "Petyr Baelish, maître de la monnaie (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "琼恩·艾林",
          "tr": "Jon Arryn",
          "note": "Main du Roi défunte, déclencheur du récit (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "派席尔",
          "tr": "Pycelle",
          "note": "Grand maître du petit conseil (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "格雷果·克里冈",
          "tr": "Gregor Clegane",
          "note": "Colosse des Lannister, la Montagne (Game of Thrones).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "淑女",
          "tr": "Dame",
          "note": "Louve de Sansa, direwolf exécutée (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "巴利斯坦",
          "tr": "Barristan",
          "note": "Commandant de la Garde royale (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "兰尼斯特",
          "tr": "Lannister",
          "note": "Puissante maison de Port-Réal (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "艾德",
          "tr": "Eddard",
          "note": "Eddard Stark, sire de Winterfell (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "猎狗",
          "tr": "Limier",
          "note": "Sandor Clegane, le Limier (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "史塔克",
          "tr": "Stark",
          "note": "Maison du Nord, loups de Winterfell (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "女士",
          "tr": "Dame",
          "note": "Louve de Sansa, la direwolf Lady (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "乔里·凯索",
          "tr": "Jory Cassel",
          "note": "Garde du Nord au service d'Eddard (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "珊莎·史塔克",
          "tr": "Sansa Stark",
          "note": "Fille aînée d'Eddard et Catelyn Stark (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "乔弗里",
          "tr": "Joffrey",
          "note": "Prince héritier cruel, fils de Cersei (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "娜梅莉亚",
          "tr": "Nymeria",
          "note": "Louve d'Arya, direwolf lâchée en fuite (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "劳勃",
          "tr": "Robert",
          "note": "Roi des Sept Couronnes, l'Usurpateur (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "桑铎·克里冈",
          "tr": "Sandor Clegane",
          "note": "Colosse des Lannister, la Montagne (Game of Thrones).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "琼恩",
          "tr": "Jon",
          "note": "Jon Arryn, forme courte (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "珊莎",
          "tr": "Sansa",
          "note": "Fille aînée d'Eddard et Catelyn Stark (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "艾丽娅",
          "tr": "Arya",
          "note": "Fille cadette d'Eddard, louve garçon manqué (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "爵士",
          "tr": "Ser",
          "note": "Adresse aux chevaliers de Westeros (Game of Thrones).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "艾德·史塔克",
          "tr": "Eddard (Ned) Stark",
          "note": "Eddard Stark, sire de Winterfell et Main (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "修夫",
          "tr": "Hugh",
          "note": "Jeune chevalier promu, victime du complot (Game of Thrones).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "瓦雷利亚",
          "tr": "Valyria",
          "note": "Empire disparu des maîtres dragonniers (Game of Thrones).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "蓝先生",
          "tr": "M. Lann",
          "note": "Lann, désigné par son nom en Westeros (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "贝连加尔",
          "tr": "Berengar",
          "note": "Sorceleur de l'École du Loup, déserteur (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "帝皇",
          "tr": "Empereur",
          "note": "L'Empereur de l'Humanité sur Terra (Warhammer 40K).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "丽塔",
          "tr": "Rita",
          "note": "Diminutif de Margarita, la magicienne (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "玛格丽塔",
          "tr": "Margarita",
          "note": "Margarita Laux-Antille, magicienne d'Aretuza (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "湖中女士",
          "tr": "Dame du Lac",
          "note": "Fée souveraine du lac, la Dame du Lac (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "曼妥思",
          "tr": "Mentos",
          "note": "Surnom du bio-cerveau installé chez Lann (Warhammer 40K, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Isshin Ashina",
          "tr": "Isshin Ashina",
          "note": "Légende d'Ashina, Saint de l'Épée (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Kotarō",
          "tr": "Kotarō",
          "note": "Soldat vétéran d'Ashina, allié de Wolf (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Isshin",
          "tr": "Isshin",
          "note": "Isshin Ashina, le Saint de l'Épée (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Ciri",
          "tr": "Ciri",
          "note": "Cirilla de Cintra, l'Enfant Surprise (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Robert",
          "tr": "Robert",
          "note": "Robert Baratheon, roi des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Nogami Inosuke",
          "tr": "Nogami Inosuke",
          "note": "Soldat vétéran d'Ashina, allié de Wolf (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Inosuke",
          "tr": "Inosuke",
          "note": "Soldat vétéran d'Ashina, forme courte (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Gensai Nogami",
          "tr": "Gensai Nogami",
          "note": "Soldat vétéran d'Ashina, allié de Wolf (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "瑪格麗塔",
          "tr": "Margarita",
          "note": "Margarita Laux-Antille, magicienne d'Aretuza (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "老人",
          "tr": "Vieil homme",
          "note": "Vieil homme cité au récit, figure d'expérience (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Calanthe",
          "tr": "Calanthe",
          "note": "Reine de Cintra, la Lionne (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Eddard Stark",
          "tr": "Eddard Stark",
          "note": "Eddard Stark, sire de Winterfell et Main (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Clegane",
          "tr": "Clegane",
          "note": "Maison de la Montagne, vassale des Lannister (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Gregor Clegane",
          "tr": "Gregor Clegane",
          "note": "Colosse des Lannister, la Montagne (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "貝連加爾",
          "tr": "Berengar",
          "note": "Sorceleur de l'École du Loup, déserteur (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "老板",
          "tr": "Le Patron",
          "note": "Maître de forge de Port-Réal, Tobho Mott (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "娜梅莉亞",
          "tr": "Nymeria",
          "note": "Louve d'Arya, direwolf lâchée en fuite (Game of Thrones).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "麗塔",
          "tr": "Rita",
          "note": "Diminutif de Margarita, la magicienne (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "藍先生",
          "tr": "M. Lann",
          "note": "Lann, désigné par son nom en Westeros (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "艾麗婭",
          "tr": "Arya",
          "note": "Fille cadette d'Eddard, louve garçon manqué (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "瓊恩",
          "tr": "Jon",
          "note": "Jon Arryn, forme courte (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "勞勃",
          "tr": "Robert",
          "note": "Robert Baratheon, roi des Sept Couronnes (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "喬裡·凱索",
          "tr": "Jory Cassel",
          "note": "Garde du Nord au service d'Eddard (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "喬裡",
          "tr": "Jory",
          "note": "Garde du Nord au service d'Eddard (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Jon Arryn",
          "tr": "Jon Arryn",
          "note": "Main du Roi défunte, déclencheur du récit (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Hugh",
          "tr": "Hugh",
          "note": "Jeune chevalier promu, victime du complot (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "桑鐸·克裡岡",
          "tr": "Sandor Clegane",
          "note": "Sandor Clegane, le Limier (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "桑鐸",
          "tr": "Sandor",
          "note": "Sandor Clegane, forme courte (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "獵狗騎士",
          "tr": "le Limier",
          "note": "Sandor Clegane, le Limier (Game of Thrones).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "喬弗裡",
          "tr": "Joffrey",
          "note": "Prince héritier cruel, fils de Cersei (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "喬弗裡王子",
          "tr": "Joffrey",
          "note": "Prince héritier cruel, fils de Cersei (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Nymeria",
          "tr": "Nymeria",
          "note": "Louve d'Arya, direwolf lâchée en fuite (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "La Montagne",
          "tr": "La Montagne",
          "note": "Gregor Clegane, la Montagne (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Sandor Clegane",
          "tr": "Sandor Clegane",
          "note": "Sandor Clegane, le Limier (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Le Duc Hugh",
          "tr": "Ser Hugh",
          "note": "Jeune chevalier promu, victime du complot (Game of Thrones).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "萊莎",
          "tr": "Lysa",
          "note": "Veuve de Jon Arryn, régente du Val (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "培提爾·貝裡席",
          "tr": "Petyr Baelish",
          "note": "Petyr Baelish, maître de la monnaie (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "小指頭",
          "tr": "Petit Doigt",
          "note": "Petyr Baelish, dit Petit-Doigt (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "貝裡席",
          "tr": "Baelish",
          "note": "Petyr Baelish, maître de la monnaie (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Eddard",
          "tr": "Eddard",
          "note": "Eddard Stark, sire de Winterfell (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Ned",
          "tr": "Ned",
          "note": "Eddard Stark, forme familière Ned (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Cersei",
          "tr": "Cersei",
          "note": "Reine régente, jumelle de Jaime (Game of Thrones).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Petyr Baelish",
          "tr": "Petyr Baelish",
          "note": "Petyr Baelish, maître de la monnaie (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Tyrion",
          "tr": "Tyrion",
          "note": "Nain des Lannister, frère de Jaime (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "le Demon",
          "tr": "le Démon",
          "note": "Épithète combattante citée au récit (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Barristan",
          "tr": "Barristan",
          "note": "Commandant de la Garde royale (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Jaime Lannister",
          "tr": "Jaime Lannister",
          "note": "Chevalier de la Garde royale, régicide (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Jaime",
          "tr": "Jaime",
          "note": "Chevalier de la Garde royale, régicide (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Jory",
          "tr": "Jory",
          "note": "Garde du Nord au service d'Eddard (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Montagne",
          "tr": "Montagne",
          "note": "Gregor Clegane, la Montagne (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Tywin Lannister",
          "tr": "Tywin Lannister",
          "note": "Patriarche de la maison Lannister (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Rhaegar",
          "tr": "Rhaegar",
          "note": "Prince dragon disparu, dernier des siens (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Pycelle",
          "tr": "Pycelle",
          "note": "Grand maître du petit conseil (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "La Tempête Rieuse",
          "tr": "La Tempête Rieuse",
          "note": "Épithète de Lyonel Baratheon, l'Orage (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Lyonel Baratheon",
          "tr": "Lyonel Baratheon",
          "note": "Roi de l'Orage révolté, Tempête Rieuse (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Duncan le Grand",
          "tr": "Duncan le Grand",
          "note": "Chevalier errant géant, Duncan le Grand (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "la Montagne",
          "tr": "la Montagne",
          "note": "Gregor Clegane, la Montagne (Game of Thrones).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Bec-Sucré",
          "tr": "Bec-Sucré",
          "note": "Colosse du récit, surnommé Bec-Sucré (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Gensai",
          "tr": "Gensai",
          "note": "Soldat vétéran d'Ashina, forme courte (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Inosuke Nogami",
          "tr": "Inosuke Nogami",
          "note": "Soldat vétéran d'Ashina, allié de Wolf (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Hirata",
          "tr": "Hirata",
          "note": "Domaine Hirata du clan Ashina, théâtre du raid (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Abdel",
          "tr": "Abdel",
          "note": "Astartes de la légion des Enfants de l'Empereur (Warhammer 40K, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Diluc",
          "tr": "Diluc",
          "note": "Astartes médecin des Enfants de l'Empereur, du souvenir d'Abdel, Second Cœur (40K, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Phénix de Chemos",
          "tr": "Phénix de Chemos",
          "note": "Épithète de Fulgrim, primarque parfait (Warhammer 40K).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Ivar le Mauvais Œil",
          "tr": "Ivar Malœil",
          "note": "Fondateur de l'École de la Vipère, ex-sorceleur de l'Ours (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        }
      ]
    },
    {
      "id": "bloc4",
      "corrige": true,
      "title": "Bloc 4 · Vol 4 : Sekiro : le Domaine Hirata et le temple Senpou",
      "capture": "218 fiches (160 terms + 58 personnages). Verdicts : 43 corriger / 175 garder.",
      "observations": [
        "notes-bloc-04.py  -  vol 4 Sekiro : Domaine Hirata et temple Senpou (ch202-276) (16/11/2026)",
        "Canon Sekiro FR : Juzou l'ivrogne, Lame mortelle, Eaux rajeunissantes, Hibou (pas Chouette),",
        "Masanaga/Masanari (noms japonais, pas pinyin), Passage flottant, Ballon de Mibu, Kunai (pas Kusabi)."
      ],
      "terms": [
        {
          "raw": "幻术",
          "tr": "Illusionnisme",
          "note": "Art de tromper les sens par des leurres magiques (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "鸣种",
          "tr": "Graine Sonore",
          "note": "Objet du récit brisant les illusions par le son (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "幻象术",
          "tr": "Illusionnisme",
          "note": "Technique des chimères et des faux-semblants (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "平田",
          "tr": "clan Hirata",
          "note": "Famille du domaine Hirata, frappée par le raid (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "太郎兵",
          "tr": "Soldat Taro",
          "note": "Gros fantassins d'Ashina, chair à canon du récit (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "消音屏息术",
          "tr": "Technique de Dissimulation du Souffle et du Son",
          "note": "Ninjutsu muet, souffle retenu pour marcher sans bruit (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "寄鹰众",
          "tr": "Messagers des Faucons",
          "note": "Serviteurs d'Ashina dressant les rapaces messagers (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "魔药【燕子】",
          "tr": "Élixir d'Hirondelle",
          "note": "Décoction de sorceleur accélérant la guérison (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "药材",
          "tr": "Ingrédients",
          "note": "Plantes et composants d'alchimie du sorceleur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "镶钉皮手套",
          "tr": "Gants cloutés en cuir",
          "note": "Gantelets renforcés de clous, équipement de combat (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "板甲片",
          "tr": "Pièces de plates",
          "note": "Plaques d'acier venant renforcer l'armure (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "Quen（昆恩）",
          "tr": "Quen",
          "note": "Signe de sorceleur dressant un bouclier magique (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "一心",
          "tr": "De tout son cœur",
          "note": "Expression adverbiale, avec une entière concentration (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "大太刀",
          "tr": "Odachi (Ōdachi)",
          "note": "Grand sabre japonais manié à deux mains (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "武士",
          "tr": "Samouraï (Bushi)",
          "note": "Guerrier de la caste militaire japonaise (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "榻榻米",
          "tr": "Tatami",
          "note": "Nattes de paille tressée du Japon (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "孤影众",
          "tr": "Ombre solitaire",
          "note": "Shinobis masqués du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "足轻",
          "tr": "Ashigaru (fantassin)",
          "note": "Fantassin à pied de l'armée japonaise (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "内府",
          "tr": "Ministre de l'Intérieur",
          "note": "Chef de l'administration d'Ashina, poste politique (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "武士刀",
          "tr": "Katana",
          "note": "Sabre courbe japonais, lame du samouraï (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "太刀",
          "tr": "Tachi",
          "note": "Sabre japonais ancien porté lame vers le bas (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "当世具足",
          "tr": "Tosei-gusoku (armure moderne)",
          "note": "Armure de plates japonaise de l'époque moderne (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "昆恩法印（贴身覆盖）",
          "tr": "Manteau de Quen",
          "note": "Variante du signe Quen collée au corps (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "昆恩法印（半球状护罩）",
          "tr": "Dôme de Quen",
          "note": "Variante du signe Quen en dôme protecteur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "随从",
          "tr": "Suivant",
          "note": "Compagnon servile suivant son maître (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "城下町",
          "tr": "Ville-château",
          "note": "Bourg groupé sous les murailles du château (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "苇名",
          "tr": "Ashina",
          "note": "Nom du clan guerrier et de son fief (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "阿尔德",
          "tr": "Aard",
          "note": "Signe de sorceleur projetant une bourrasque (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "燕子",
          "tr": "Élixir d'Hirondelle",
          "note": "Décoction de guérison du sorceleur, l'Hirondelle (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阿尔德法印",
          "tr": "Signe d'Aard",
          "note": "Signe de sorceleur de télékinésie offensive (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "魔法灵光",
          "tr": "lueur magique",
          "note": "Halo trahissant l'usage d'un sort actif (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "阿隆戴特",
          "tr": "Aerondight",
          "note": "Épée d'argent de Geralt, lame de sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "湖女之剑",
          "tr": "Épée de la Dame du Lac",
          "note": "Lame offerte par la Dame du Lac à Geralt (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "苦无",
          "tr": "Kunai",
          "note": "Dard de jet du shinobi, arme discrète (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "昆恩",
          "tr": "Signe de Quen",
          "note": "Signe de protection du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "苇名流",
          "tr": "Ashina-ryū",
          "note": "École de sabre du clan Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "昆恩法印",
          "tr": "Signe de Quen",
          "note": "Signe de sorceleur dressant un bouclier (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "Saint de l'Épée",
          "tr": "Saint de l'Épée",
          "note": "Titre d'Isshin Ashina au sommet du sabre (Sekiro, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "rônins",
          "tr": "rônins",
          "note": "Samouraïs sans maître errant au Japon (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Yaris",
          "tr": "Yaris",
          "note": "Lances japonaises à longue hampe, arme d'estoc (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Ryugoku",
          "tr": "Ryugoku",
          "note": "Lieu du pays d'Ashina, quartier du récit (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Temple Senpou",
          "tr": "Temple Senpou",
          "note": "Monastère bouddhique du mont Kongo (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Pays d'Ashina",
          "tr": "Pays d'Ashina",
          "note": "Fief du clan Ashina, Japon du Sengoku (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Pouvoir de l'Immortalité",
          "tr": "Pouvoir de l'Immortalité",
          "note": "Bénédiction du lignage du dragon, résurrection (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Ashigaru",
          "tr": "Ashigaru",
          "note": "Fantassins à pied des armées japonaises (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Tosei-gusoku",
          "tr": "Tosei-gusoku",
          "note": "Armure japonaise moderne à plates (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Tachi",
          "tr": "Tachi",
          "note": "Grand sabre ancien porté courbé vers le bas (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Ashina Cross Cut",
          "tr": "Taille en Croix d'Ashina",
          "note": "Technique du style Ashina, double taille croisée (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Ashina Style",
          "tr": "Style Ashina",
          "note": "École de sabre fondée par Isshin Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Masque d'Okina",
          "tr": "Masque d'Okina",
          "note": "Masque rituel d'Okina, ascète du temple Senpou (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Katana",
          "tr": "Katana",
          "note": "Sabre japonais à lame courbe, arme du samouraï (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Eau des Sources",
          "tr": "Eau des Sources",
          "note": "Eau sacrée coulant à la source du domaine (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Iaijutsu",
          "tr": "Iaijutsu",
          "note": "Art de dégainer et frapper d'un seul geste (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Ki Blade",
          "tr": "Lame de Ki",
          "note": "Technique du récit, lame d'énergie interne (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Sabre Dragon de Fer Doré",
          "tr": "Sabre Dragon de Fer Doré",
          "note": "Lame du récit, alliage dragon et fer doré (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Force Interne",
          "tr": "Force Interne",
          "note": "Énergie interne du pratiquant, neigong (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Grande Ming",
          "tr": "Grande Ming",
          "note": "La Chine des grands Ming, dynastie (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Temple Désaffecté",
          "tr": "Temple Désaffecté",
          "note": "Sanctuaire abandonné servant de repaire (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Clan des Shinobi",
          "tr": "Clan des Shinobi",
          "note": "Confrérie de ninjas du pays d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Rivière Dragonspring",
          "tr": "Rivière Dragonspring",
          "note": "Cours d'eau du pays d'Ashina, la Source du Dragon (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Écailles de la Carpe Précieuse",
          "tr": "Écailles de la Carpe Précieuse",
          "note": "Écailles de la carpe géante, monnaie rare (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Pilules de Dévoreur de Dieux",
          "tr": "Pilules de Dévoreur de Dieux",
          "note": "Pilules du récit digérant le pouvoir divin (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Traversée du Bateau Flottant",
          "tr": "Passage flottant",
          "note": "Art du ninjutsu, esquive de la barque flottante (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Technique de Légèreté",
          "tr": "Technique de Légèreté",
          "note": "Mouvement allégeant le corps du shinobi (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Shōya",
          "tr": "Shōya",
          "note": "Titre de chef de village du Japon féodal (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Arts martiaux du temple Senpou",
          "tr": "Arts martiaux du temple Senpou",
          "note": "Techniques de combat des moines du Senpou (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "techniques ninjas des Rappa",
          "tr": "techniques ninjas des Rappa",
          "note": "Ninjutsu de la bande des Rappa (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Lanciers",
          "tr": "Lanciers",
          "note": "Soldats d'Ashina armés de lances (Sekiro, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Style Ashina - Ryūsui",
          "tr": "Style Ashina - Ryūsui",
          "note": "École Ashina, branche de l'eau courante (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Taille Linéaire d'Ashina : Double",
          "tr": "Taille Linéaire d'Ashina : Double",
          "note": "Enchaînement du style Ashina, double taille (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Force Interne du Style Ashina",
          "tr": "Force Interne du Style Ashina",
          "note": "Énergie interne au service du style Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Taille Linéaire",
          "tr": "Taille Linéaire",
          "note": "Attaque en ligne droite du style Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Torso Breath",
          "tr": "Respiration du Torse",
          "note": "Souffle du torse, technique de récupération (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "troupe Rappa",
          "tr": "troupe Rappa",
          "note": "Bande de ninjas du pays d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Lame de Ki",
          "tr": "Lame de Ki",
          "note": "Technique du récit, lame d'énergie intérieure (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "temple Senpou",
          "tr": "temple Senpou",
          "note": "Monastère bouddhique du mont Kongo (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Style Ashina  -  Carpe Descendante",
          "tr": "Style Ashina : Carpe Descendante",
          "note": "Art du style Ashina, plongeon de la carpe (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "Enfant de l'Empereur",
          "tr": "Enfant de l'Empereur",
          "note": "Enfant impérial du Japon, parenté du récit (Sekiro, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "frappe plongeante de rage",
          "tr": "frappe plongeante de rage",
          "note": "Attaque aérienne déchaînée du Loup (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "sakayaki",
          "tr": "sakayaki",
          "note": "Front tondu des samouraïs, coiffure (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "ville castrale",
          "tr": "ville castrale",
          "note": "Bourg étendu sous les murs du château (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Igni Sign",
          "tr": "Signe d'Igni",
          "note": "Signe de sorceleur crachant des flammes (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Alchemy Bomb",
          "tr": "Bombe alchimique",
          "note": "Projectile explosif de l'alchimie du sorceleur (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Kusabimaru",
          "tr": "Kusabimaru",
          "note": "Katana du Loup, lame du shinobi (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Technique de légèreté",
          "tr": "Technique de légèreté",
          "note": "Mouvement allégeant le corps du shinobi (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Third Lung",
          "tr": "Troisième Poumon",
          "note": "Implant respiratoire de Lann, poumon surnuméraire (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Marteau d'Air",
          "tr": "Marteau d'Air",
          "note": "Technique du récit frappant d'un poing d'air (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "mont Kongo",
          "tr": "mont Kongo",
          "note": "Montagne abritant le temple Senpou (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Ranba",
          "tr": "Ranba",
          "note": "Bande ninja du pays d'Ashina, les Ranba (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Ballon de Renaissance multicolore",
          "tr": "Ballon de Mibu multicolore",
          "note": "Ballon en papier du village de Mibu (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Underworld",
          "tr": "le Monde souterrain",
          "note": "Monde infernal souterrain du folklore japonais (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Bonbon du général Ha",
          "tr": "Bonbon du général Ha",
          "note": "Bonbon du temple Senpou du général Ha (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Lames d'air",
          "tr": "Lames d'air",
          "note": "Technique tranchant avec des lames de vent (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Renwang-in",
          "tr": "Renwang-in",
          "note": "Temple bouddhique du récit, ermitage du mont (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Hall aux Trente-trois Espaces",
          "tr": "Hall des Trente-trois Baies",
          "note": "Sanjūsangen-dō, galerie aux trente-trois baies (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "Armure de l'École de l'Ours Supérieure",
          "tr": "Armure de l'École de l'Ours Supérieure",
          "note": "Armure de sorceleur de l'École de l'Ours (The Witcher, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Sokushinbutsu",
          "tr": "Sokushinbutsu",
          "note": "Moines momifiés par l'ascèse bouddhique (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Vers Immortels",
          "tr": "Vers Immortels",
          "note": "Vers parasitant les corps immortels d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Huile bio-insectoïde",
          "tr": "Huile bio-insectoïde",
          "note": "Huile affaiblissant les créatures insectoïdes (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Larmes de Dévotion",
          "tr": "Larmes de dévotion",
          "note": "Larme offerte à la statue du Bouddha (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Enfant divin de la Rejuvenation",
          "tr": "Enfant divin des Eaux rajeunissantes",
          "note": "Enfant sacré des eaux rajeunissantes du Senpou (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "Lame Mortelle",
          "tr": "Lame mortelle",
          "note": "Katana capable de tuer les immortels (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "hall des Trente-trois Espaces",
          "tr": "Hall des Trente-trois Baies",
          "note": "Galerie du temple, trente-trois travées (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "Style sans Cœur",
          "tr": "Style sans Cœur",
          "note": "École du récit tranchant sans état d'âme (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Secret Art : Un Seul Esprit",
          "tr": "Art Secret : Un Seul Esprit",
          "note": "Art suprême du style Ashina, tranche en un souffle (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Style d'Ashina",
          "tr": "Style d'Ashina",
          "note": "École de sabre du clan Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Secret : Éclair du Dragon",
          "tr": "Secret : Éclair du Dragon",
          "note": "Ésotérisme Ashina, bond foudré du dragon (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Multi-lung",
          "tr": "Multi-poumon",
          "note": "Greffons pulmonaires cumulés de Lann (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Ryuzengawa",
          "tr": "Ryuzengawa",
          "note": "Cours d'eau du pays d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Technique de Dissimulation du Souffle et du Son",
          "tr": "Technique de Dissimulation du Souffle et du Son",
          "note": "Ninjutsu muet, souffle et pas silencieux (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Heartless Style",
          "tr": "Style Sans Cœur",
          "note": "École tranchant sans état d'âme (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Lone Shadow",
          "tr": "Ombre Solitaire",
          "note": "Shinobi masqué du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Dévoreur de Dieux",
          "tr": "Dévoreur de Dieux",
          "note": "Artefact du récit dévorant le pouvoir divin (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Yōkai",
          "tr": "Yōkai",
          "note": "Esprits et démons du folklore japonais (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Dragon Divin",
          "tr": "Dragon Divin",
          "note": "Dragon divin du Japon, source de l'immortalité (Sekiro, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Descendant du Dragon",
          "tr": "Descendant du Dragon",
          "note": "Titre du porteur du sang du dragon divin (Sekiro, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Écaille de la Carpe Précieuse",
          "tr": "Écaille de la Carpe Précieuse",
          "note": "Écaille de la carpe géante, objet rare (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Bushi",
          "tr": "Bushi",
          "note": "Guerrier japonais, autre nom du samouraï (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Mille Sabres",
          "tr": "Mille Sabres",
          "note": "Épée du récit démultipliant les lames (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Eaux de Jouvence",
          "tr": "Eaux rajeunissantes",
          "note": "Eaux du temple Senpou prolongeant la vie (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "technique de légèreté",
          "tr": "technique de légèreté",
          "note": "Mouvement allégeant le corps du shinobi (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "escrime Nanban",
          "tr": "escrime Nanban",
          "note": "Escrime des barbares du Sud, école occidentale (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "kusabi",
          "tr": "Kunai",
          "note": "Dard de jet du shinobi, arme discrète (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Huile contre les vestiges",
          "tr": "Huile contre les vestiges",
          "note": "Huile de sorceleur contre les reliques (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Possession Insectoïde",
          "tr": "Possession Insectoïde",
          "note": "Parasitisme d'un insecte prenant le corps (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Hall des Trente-trois Baies",
          "tr": "Hall des Trente-trois Baies",
          "note": "Galerie du temple aux trente-trois travées (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Lame de flux d'air",
          "tr": "Lame de flux d'air",
          "note": "Technique du récit, lame de vent tranchante (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Berceau",
          "tr": "Berceau",
          "note": "Objet du récit, un berceau du temple (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Abbot",
          "tr": "Abbé",
          "note": "Supérieur d'un monastère bouddhique (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Shonin",
          "tr": "Shonin",
          "note": "Saint homme vénéré du bouddhisme japonais (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Grand-prêtre de Senpou",
          "tr": "Grand-prêtre de Senpou",
          "note": "Chef spirituel du temple Senpou (Sekiro, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Mont Kongo",
          "tr": "Mont Kongo",
          "note": "Montagne sacrée abritant le temple Senpou (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Lightness Technique",
          "tr": "Technique de Légèreté",
          "note": "Mouvement allégeant le corps du shinobi (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Airflow Blade",
          "tr": "Lame de Flux d'Air",
          "note": "Technique du récit, lame de vent tranchante (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "湖女之劍",
          "tr": "Épée de la Dame du Lac",
          "note": "Lame offerte par la Dame du Lac à Geralt (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "孤影眾",
          "tr": "Ombres Solitaires",
          "note": "Clan de shinobis masqués d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "忍刀",
          "tr": "Shinobigatana",
          "note": "Sabre court du shinobi, lame du ninja (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "野太刀",
          "tr": "Nodachi",
          "note": "Grand sabre japonais à grande lame (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "隱藏佛堂",
          "tr": "Autel Caché",
          "note": "Sanctuaire secret du domaine Hirata (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "鳴種",
          "tr": "Graine Sonore",
          "note": "Objet du récit brisant les illusions par le son (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "寄鷹眾",
          "tr": "Messagers des Faucons",
          "note": "Serviteurs d'Ashina dressant les rapaces messagers (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "苦無",
          "tr": "Kunai",
          "note": "Dard de jet du shinobi, arme discrète (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "rōnins",
          "tr": "Rōnin",
          "note": "Samouraï sans maître errant au Japon (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Ombres Solitaires",
          "tr": "Ombres Solitaires",
          "note": "Clan de shinobis masqués du pays d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "clan Hirata",
          "tr": "Clan Hirata",
          "note": "Famille du domaine Hirata, frappée par le raid (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "vassaux de Ashina",
          "tr": "Vassaux d'Ashina",
          "note": "Seigneurs vassaux du clan Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Manuel des Techniques Ninjutsu du Clan des Ombres Solitaires",
          "tr": "Manuel des Techniques Ninjutsu du Clan des Ombres Solitaires",
          "note": "Recueil d'arts du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "senbon",
          "tr": "Senbon",
          "note": "Aiguilles longues de jet du shinobi (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Bushido",
          "tr": "Bushido",
          "note": "Voie du guerrier, code du samouraï (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "mutations corporelles",
          "tr": "mutations corporelles",
          "note": "Transformations physiologiques greffées de Lann (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Ryūzu",
          "tr": "Ryūzu",
          "note": "Lieu du pays d'Ashina, la Tête du Dragon (Sekiro, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "poche magique",
          "tr": "poche magique",
          "note": "Réceptacle spatial agrandi par la magie (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "ninja",
          "tr": "ninja",
          "note": "Shinobi, assassin furtif du Japon féodal (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "亞登法印",
          "tr": "Signe d'Yrden",
          "note": "Signe de sorceleur traçant un piège magique au sol (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "阿爾德法印",
          "tr": "Signe d'Aard",
          "note": "Signe de sorceleur de télékinésie offensive (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "阿爾德",
          "tr": "Aard",
          "note": "Signe de sorceleur projetant une bourrasque (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "不死人",
          "tr": "Mort-vivant",
          "note": "Corps mort animé, frappé par l'immortalité (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "不死",
          "tr": "Immortalité",
          "note": "État d'absence de mort, malédiction d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "葦名流",
          "tr": "Style Ashina",
          "note": "École de sabre du clan Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "長夜",
          "tr": "la Longue Nuit",
          "note": "Longue nuit sans fin, expression du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "母親",
          "tr": "Mère",
          "note": "La mère, parente du domaine Hirata (Sekiro, roman).",
          "verdict": "garder",
          "cat": "title"
        }
      ],
      "characters": [
        {
          "raw": "花子",
          "tr": "Gencives",
          "note": "Faux nom : fragment de l'expression grincer des dents (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "变若御子",
          "tr": "Enfant divin des Eaux rajeunissantes",
          "note": "Enfant sacré lié aux eaux rajeunissantes du temple (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "枪足之正长",
          "tr": "Masanaga aux Jambes de Lance",
          "note": "Lone Shadow, dix-septième fils adoptif d'Isshin (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "正长",
          "tr": "Masanaga",
          "note": "Lone Shadow au surnom Jambes de Lance, fils adoptif d'Isshin (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "重藏",
          "tr": "Juzo",
          "note": "Brigand géant du domaine Hirata, dit Juzou l'ivrogne (Sekiro).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "小罗伯特",
          "tr": "Petit Robert",
          "note": "Fils du guerrier venu d'Occident, garçon malade (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "御子九郎",
          "tr": "Kuro",
          "note": "Jeune Seigneur divin, porteur du lignage du dragon (Sekiro).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "牙伏之正就",
          "tr": "Masanari de Yafu",
          "note": "Lone Shadow, fils adoptif d'Isshin issu du clan Yafu (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "蚺蛇重藏",
          "tr": "Juzou l'ivrogne",
          "note": "Chef des brigands du domaine Hirata, géant ivrogne (Sekiro).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "正就",
          "tr": "Masanari",
          "note": "Lone Shadow, l'un des fils adoptifs d'Isshin (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "野上",
          "tr": "Nogami",
          "note": "Samouraï du pays d'Ashina, nom de famille (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "平田九郎",
          "tr": "Hirata Kurō",
          "note": "Jeune maître du domaine Hirata en proie aux brigands (Sekiro).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "平田氏",
          "tr": "Clan Hirata",
          "note": "Famille noble du domaine Hirata, victime du raid (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "枭",
          "tr": "Hibou",
          "note": "Shinobi légendaire, père adoptif et mentor du Loup (Sekiro).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "御子",
          "tr": "Jeune Seigneur",
          "note": "Titre du porteur du lignage divin, Kuro (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "蝴蝶夫人",
          "tr": "Madame Papillon",
          "note": "Kunoichi du domaine Hirata, mentor du Loup (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "蝴蝶",
          "tr": "Papillon",
          "note": "Forme abrégée de Madame Papillon, la kunoichi (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "野上玄斋",
          "tr": "Gensai Nogami",
          "note": "Vieux samouraï du pays d'Ashina, aïeul des Nogami (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "野上伊之介",
          "tr": "Inosuke Nogami",
          "note": "Jeune samouraï d'Ashina, petit-fils de Gensai (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "伊之介",
          "tr": "Inosuke",
          "note": "Jeune samouraï du pays d'Ashina, Inosuke Nogami (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "亚登法印",
          "tr": "Signe d'Yrden",
          "note": "Signe de sorceleur traçant un piège magique au sol (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "苇名国",
          "tr": "pays d'Ashina",
          "note": "Fief guerrier du Japon Sengoku, terre natale d'Isshin (Sekiro).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "九郎",
          "tr": "Kuro",
          "note": "Jeune Seigneur divin, porteur du lignage du dragon (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Kuro",
          "tr": "Kuro",
          "note": "Jeune Seigneur divin, héritier du lignage du dragon (Sekiro).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Papillon",
          "tr": "Papillon",
          "note": "Abréviation de Madame Papillon, kunoichi du récit (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Genichiro",
          "tr": "Genichiro",
          "note": "Petit-fils d'Isshin Ashina, samouraï tenace (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Yamauchi Tenzan",
          "tr": "Yamauchi Tenzan",
          "note": "Samouraï du pays d'Ashina, proche d'Isshin (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Jinsuke Saze",
          "tr": "Jinsuke Saze",
          "note": "Shinobi des Ombres Solitaires, sabre du clan (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Hibou",
          "tr": "Hibou",
          "note": "Shinobi légendaire, père adoptif du Loup (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Harunaga",
          "tr": "Harunaga",
          "note": "Lone Shadow, fils adoptif d'Isshin Ashina (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Madame Papillon",
          "tr": "Madame Papillon",
          "note": "Kunoichi du domaine Hirata, ancienne du shinobi (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Vieux Robert",
          "tr": "Vieux Robert",
          "note": "Père endeuillé de Petit Robert, venu d'Occident (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Sword Saint",
          "tr": "Saint de l'Épée",
          "note": "Titre d'Isshin Ashina, sabreur absolu (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Soldat Taro",
          "tr": "Soldat Taro",
          "note": "Gros fantassin d'Ashina, soldat de troupe (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Taro",
          "tr": "Taro",
          "note": "Prénom du Soldat Taro, fantassin d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Huit-Cents Nonnes",
          "tr": "Huit-Cents Nonnes",
          "note": "Groupe de nonnes du temple, mention du récit (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Le Tanuki au Chapeau Noir",
          "tr": "Blaireau au chapeau noir",
          "note": "Marchand vagabond coiffé d'un large chapeau noir (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "Tanuki",
          "tr": "Tanuki",
          "note": "Blaireau-tanuki marchand au chapeau noir (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Chapeau Noir",
          "tr": "Chapeau Noir",
          "note": "Surnom du marchand blaireau au chapeau noir (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Tenkichi",
          "tr": "Tenkichi",
          "note": "Nom de personne du récit, artisan d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Bouddha",
          "tr": "Bouddha",
          "note": "Figure religieuse vénérée au temple Senpou (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Le Vieux Robert",
          "tr": "Le Vieux Robert",
          "note": "Père de Petit Robert, guerrier étranger endeuillé (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "le Tanuki au Chapeau Noir",
          "tr": "le Blaireau au chapeau noir",
          "note": "Marchand bavard du pays d'Ashina, blaireau (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Kurō",
          "tr": "Kurō",
          "note": "Jeune Seigneur divin, lecture japonaise de Kuro (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Tanuki au Chapeau Noir",
          "tr": "Blaireau au chapeau noir",
          "note": "Marchand blaireau du récit, chapeau noir en paille (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "正長",
          "tr": "Masanaga",
          "note": "Lone Shadow dit Pied-Lance, fils adoptif d'Isshin (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "槍足",
          "tr": "Pied-Lance",
          "note": "Surnom de Masanaga, Lone Shadow aux jambes de lance (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "槍足之正長",
          "tr": "Masanaga aux Jambes de Lance",
          "note": "Lone Shadow, dix-septième fils adoptif d'Isshin (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "禦子",
          "tr": "Jeune Seigneur",
          "note": "Titre du porteur du lignage divin du dragon (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "梟",
          "tr": "Hibou",
          "note": "Shinobi légendaire, père adoptif du Loup (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Masanari",
          "tr": "Masanari",
          "note": "Lone Shadow, fils adoptif d'Isshin Ashina (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Juzo le Pochard",
          "tr": "Juzou l'ivrogne",
          "note": "Chef des brigands du domaine Hirata, ivrogne (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Grand Frère Zheng Chang",
          "tr": "Grand Frère Masanaga",
          "note": "Masanaga appelé aîné par les siens dans le récit (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Oribe Masatsuna",
          "tr": "Oribe Masatsuna",
          "note": "Samouraï du pays d'Ashina, nommé Oribe (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Masanari de Gabushi",
          "tr": "Masanari de Yafu",
          "note": "Lone Shadow du clan Yafu, fils adoptif d'Isshin (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "叛徒",
          "tr": "Traître",
          "note": "Épithète jetée au shinobi ayant trahi son clan (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        }
      ]
    },
    {
      "id": "bloc5",
      "corrige": true,
      "title": "Bloc 5 · Vol 5 : Retour Witcher : Geralt, Ciri et Kaer Morhen",
      "capture": "199 fiches (128 terms + 71 personnages). Verdicts : 58 corriger / 141 garder.",
      "observations": [
        "notes-bloc-05.py  -  vol 5 Witcher : Geralt, Ciri et Kaer Morhen (ch277-337) (16/11/2026)",
        "Canon vérifié : Venzlav (roi de Brugge), Palais Loxia (Thanedd), Banque Giancardi (Gors Velen),",
        "Tull Butcher (établi bloc 01), Vizima, Melitele, Prinzislav Stessa (établis blocs 01-03).",
        "Vieux Robert (Sekiro) : grande épée reçue par Lann, ch333."
      ],
      "terms": [
        {
          "raw": "猎爵",
          "tr": "Duc Chasseur",
          "note": "Titre de Lann, gagné en châtiant le comte Stessa (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "蒂沙雅·德·威瑞斯",
          "tr": "Tissaia de Vries",
          "note": "Tissaia de Vries, grande mage d'Aretuza (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "魔法包裹",
          "tr": "sac magique",
          "note": "Balluchon élargi par la magie, bagage de Lann (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "深潜者",
          "tr": "Profonds",
          "note": "Les Profonds de Lovecraft, ici vodyanoï corrompus au service de Dagon (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "堕落半鱼人",
          "tr": "Vodyanoï Corrompus",
          "note": "Demi-poissons déchus de la Dame du Lac, devenus les Profonds de Dagon (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法口袋",
          "tr": "Poche magique",
          "note": "Réceptacle spatial agrandi par la magie (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "一字斩",
          "tr": "Taille Linéaire",
          "note": "Attaque en ligne droite du style Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "符文",
          "tr": "Runes",
          "note": "Signes gravés porteurs d'enchantement (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔力导入符文",
          "tr": "Runes d'importation de magie",
          "note": "Runes canalisant la magie vers l'objet (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "高等熊学派银剑",
          "tr": "Épée d'Argent de l'École de l'Ours Supérieure",
          "note": "Lame d'argent de sorceleur de l'École de l'Ours (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "智慧",
          "tr": "Sagesse",
          "note": "Sagesse, faculté de jugement du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "水晶联络",
          "tr": "Communication par cristal",
          "note": "Lien magique de parole entre deux cristaux (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "通讯水晶",
          "tr": "cristal de communication",
          "note": "Cristal permettant de parler à distance (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "高等熊学派护甲",
          "tr": "Armure de l'École de l'Ours Supérieure",
          "note": "Armure de sorceleur de l'École de l'Ours (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "皇家维吉玛啤酒",
          "tr": "Bière royale de Vizima",
          "note": "Bière de la capitale temerienne, marque du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "熊学派剑术",
          "tr": "art de l'épée de l'École de l'Ours",
          "note": "Escrime de combat propre à l'École de l'Ours (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "皇家维吉玛",
          "tr": "Vizima Royale",
          "note": "Marque de bière de la capitale de Temerie (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "石化蜥蜴",
          "tr": "Basilisc",
          "note": "Reptile venimeux pétrifiant du bestiaire (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "浊流・灭",
          "tr": "Torrent : Oblitération",
          "note": "Technique du style Torrent, frappe d'anéantissement (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "双手大剑",
          "tr": "Greatsword",
          "note": "Épée maniée à deux mains, lame lourde (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "神殿",
          "tr": "Temple",
          "note": "Sanctuaire dédié au culte d'une divinité (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "黑烟",
          "tr": "Miasme noir",
          "note": "Fumée corruptrice, exhalaison du mal (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法学院",
          "tr": "académie de magie",
          "note": "École de formation des mages du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "传送门（固定式）",
          "tr": "Portail fixe",
          "note": "Portail magique ancré au même endroit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "精力",
          "tr": "Énergie",
          "note": "Vigueur interne, ressource du corps du pratiquant (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "瓦雷利亚钢锭",
          "tr": "Lingots d'acier valyrien",
          "note": "Lingots d'acier valyrien, métal de Westeros (Game of Thrones, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "陶森特",
          "tr": "Toussaint",
          "note": "Duché viticole au sud des Yaruga (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法符文",
          "tr": "runes magiques",
          "note": "Runes gravées portant un enchantement (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "试作品",
          "tr": "Prototype",
          "note": "Pièce d'essai avant la version finale (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "岛",
          "tr": "Île",
          "note": "Terre entourée d'eau, île du lac (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "大名",
          "tr": "daimyō",
          "note": "Grand seigneur féodal du Japon Sengoku (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "流水",
          "tr": "Eau qui coule (Ryūsui)",
          "note": "Concept du style Ashina, l'eau qui coule (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "污秽",
          "tr": "Miasma",
          "note": "Souillure du sang, corruption de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "污秽画卷",
          "tr": "Parchemin corrompu",
          "note": "Rouleau souillé par le miasma, objet maudit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "矮人银行",
          "tr": "Banque naine",
          "note": "Établissement bancaire tenu par les nains (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "吉安卡迪银行",
          "tr": "Banque Giancardi",
          "note": "Banque naine de Gors Velen, maison Giancardi (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "精灵长刀",
          "tr": "Épée longue elfique",
          "note": "Longue lame de facture elfe, arme ancienne (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "漂浮术",
          "tr": "Sort de lévitation",
          "note": "Sort faisant flotter objets et corps (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "轻身术",
          "tr": "Technique de légèreté",
          "note": "Mouvement allégeant le corps du shinobi (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "高等熊学派甲胄",
          "tr": "Armure de l'École de l'Ours Supérieure",
          "note": "Armure de sorceleur de l'École de l'Ours (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "鱼人",
          "tr": "Vodyanoï",
          "note": "Amphibiens du Continent, peuple des lacs (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "洛夏宫",
          "tr": "Palais Loxia",
          "note": "Palais d'accueil des hôtes sur Thanedd (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "传送门",
          "tr": "Portail",
          "note": "Passage magique instantané entre deux lieux (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "怪物素材",
          "tr": "Matériaux de monstre",
          "note": "Butes de monstres, matières premières (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "术士",
          "tr": "Sorcier",
          "note": "Magicien du Continent, usager de la magie (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "浊流",
          "tr": "Torrent",
          "note": "Style de grande épée de Lann, le Torrent (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "黑燕鸥岛",
          "tr": "Île de la Sterne Noire",
          "note": "Île lacustre des Profonds, repaire maudit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "诺维格瑞",
          "tr": "Novigrad",
          "note": "Cité libre marchande, la capitale du monde (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "宁芙",
          "tr": "Nymphe",
          "note": "Nymphe des eaux, servante de la Dame du Lac (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "石化蜥蜴皮革",
          "tr": "Cuir de basilisk",
          "note": "Cuir épais du basilisk, matériau d'armure (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "锥形水晶",
          "tr": "Cristal conique",
          "note": "Cristal taillé en cône, stockant la magie (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "水晶",
          "tr": "Cristal",
          "note": "Cristal magique, concentré d'énergie (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "梅里泰利",
          "tr": "Melitele",
          "note": "Déesse de la fertilité et de la guérison (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "半鱼人",
          "tr": "Vodyanoï",
          "note": "Amphibiens du lac, peuple des eaux douces (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "暗沉之水",
          "tr": "Eaux troubles",
          "note": "Auberge des Eaux troubles, gîte du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "青草试炼",
          "tr": "Épreuve des Herbes",
          "note": "Rite mutant des sorceleurs, l'épreuve des herbes (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "炼金配方",
          "tr": "Formule d'alchimie",
          "note": "Recette d'alchimie, procédé écrit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "女术士",
          "tr": "Sorcière",
          "note": "Magicienne du Continent, femme de pouvoir (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "第二心脏",
          "tr": "Second Cœur",
          "note": "Greffon cardiaque de Lann, réserve de vigueur (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "艾福露丝",
          "tr": "Efflorese",
          "note": "Cru de vin du Continent, verre de Margarita (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "艾瑞图萨学院",
          "tr": "Académie Aretuza",
          "note": "Académie de magie des jeunes filles, sur Thanedd (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "记忆深潜",
          "tr": "Plongée mémorielle",
          "note": "Technique du récit fouillant la mémoire profonde (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "亞楠",
          "tr": "Yharnam",
          "note": "Cité de la chasse, ville maudite du sang (Bloodborne).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "第二心臟",
          "tr": "Second Cœur",
          "note": "Greffon cardiaque de Lann, réserve de vigueur (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "forêt de Brokilon",
          "tr": "forêt de Brokilon",
          "note": "Forêt sacrée des dryades, Brokilon (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Levée de malédiction",
          "tr": "Levée de malédiction",
          "note": "Sort ou rite annulant une malédiction (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "chiens spectraux",
          "tr": "chiens spectraux",
          "note": "Chiens fantômes du bestiaire spectral (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "feu spectral",
          "tr": "feu spectral",
          "note": "Flammes surnaturelles, feu des spectres (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "lame elfique",
          "tr": "lame elfique",
          "note": "Lame de facture elfe, arme ancienne (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "école Ashina",
          "tr": "école Ashina",
          "note": "École de sabre du clan Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "Ashina Arts  -  Ascending Carp",
          "tr": "Arts Ashina : Carpe Ascendante",
          "note": "Art du style Ashina, bond de la carpe (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "rupture de garde",
          "tr": "rupture de garde",
          "note": "Brèche dans la garde adverse, ouverture (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Manuel de techniques Ninjutsu des Lone Shadow",
          "tr": "Manuel des Techniques Ninjutsu du Clan des Ombres Solitaires",
          "note": "Recueil d'arts du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Poussière de spectre",
          "tr": "Poussière de spectre",
          "note": "Poudre obtenue sur les spectres, butin (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Malédiction de Bruxa",
          "tr": "Malédiction de Bruxa",
          "note": "Malédiction vampirique de la bruxa (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "cité des Dryades",
          "tr": "cité des Dryades",
          "note": "Cité sacrée des dryades au centre de Brokilon (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Duén Canell",
          "tr": "Duén Canell",
          "note": "Cité des dryades au centre de Brokilon (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Space Marine Surgery",
          "tr": "Chirurgie de Space Marine",
          "note": "Opération de greffons des Space Marines (Warhammer 40K).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Runes de légèreté",
          "tr": "Runes de légèreté",
          "note": "Runes gravées allégeant le corps porteur (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "黑燕鷗島",
          "tr": "Île de la Sterne Noire",
          "note": "Île lacustre des Profonds, repaire maudit (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "水澤仙女",
          "tr": "Ondine",
          "note": "Nymphe des eaux douces, ondine du lac (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "半魚人",
          "tr": "Vodyanoï",
          "note": "Amphibiens du lac, peuple des eaux douces (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "深潛者",
          "tr": "Profond",
          "note": "Créature des profondeurs, monstre aquatique (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "煉金皮袋",
          "tr": "Sac en cuir alchimique",
          "note": "Besace doublée alchimiquement, contenant (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "錐形水晶",
          "tr": "Cristal conique",
          "note": "Cristal taillé en cône, stockant la magie (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "濁流大劍",
          "tr": "Grande épée du Torrent",
          "note": "Grande épée de Lann, lame du style Torrent (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "記憶深潛",
          "tr": "Plongée mémorielle",
          "note": "Technique du récit fouillant la mémoire profonde (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "dryades",
          "tr": "dryades",
          "note": "Gardes sylvestres de Brokilon, femmes-fées (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Kerack",
          "tr": "Kerack",
          "note": "Royaume côtier du nord, terre de Viraxas (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "Brokilon",
          "tr": "Brokilon",
          "note": "Forêt sacrée des dryades, inviolable (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "dryade",
          "tr": "dryade",
          "note": "Garde sylvestre de Brokilon, femme-fée (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Divinement Crafté Armament d'un Dieu Conceptuel",
          "tr": "Armement Divinement Fabriqué d'un Dieu Conceptuel",
          "note": "Arme forgée par un dieu conceptuel du récit (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Enfant du Sang Ancien",
          "tr": "Enfant du Sang Ancien",
          "note": "Enfant de la reine Yharnam, sang ancien (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "spectre de midi",
          "tr": "spectre de midi",
          "note": "Spectre hantant sous le soleil de midi (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "Dryades",
          "tr": "dryades",
          "note": "Gardes sylvestres de Brokilon, femmes-fées (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "formule de mutation de l'Ours",
          "tr": "formule de mutation de l'Ours",
          "note": "Recette mutagène de l'École de l'Ours (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "diméritium",
          "tr": "diméritium",
          "note": "Métal bleu neutralisant la magie (The Witcher, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Coupe Iai kesa-giri",
          "tr": "Coupe Iai kesa-giri",
          "note": "Taille iai diagonale, dégainer-trancher (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Secret Art·Single Mind",
          "tr": "Art Secret·Esprit Unique",
          "note": "Art suprême du style Ashina, tranche en un souffle (Sekiro, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "potion de Swallow",
          "tr": "potion d'Hirondelle",
          "note": "Décoction de sorceleur accélérant la guérison (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "Pas du Bodhisattva de Senpou",
          "tr": "Pas du Bodhisattva de Senpou",
          "note": "Pas du moine du temple Senpou, déplacement (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Senpō Kick",
          "tr": "Coup de pied Senpō",
          "note": "Coup de pied du temple Senpou, technique (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "Os de dragon du monde d'Arya",
          "tr": "Os de dragon du monde d'Arya",
          "note": "Os de dragon originaire de Westeros (Game of Thrones, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "arbalète de poing",
          "tr": "arbalète de poing",
          "note": "Arbalète compacte d'une main, arme de poing (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "Gaze Shock (Metsuke)",
          "tr": "Gaze Shock (Metsuke)",
          "note": "Technique du regard, choc du metsuke (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "Hérisson",
          "tr": "Hérisson",
          "note": "Caisse à pointes, obstacle de siège (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "輕身術",
          "tr": "Technique de légèreté",
          "note": "Mouvement allégeant le corps du shinobi (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "馬哈坎",
          "tr": "Mahakam",
          "note": "Massif montagneux des nains, fief nain (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "苟斯·威倫",
          "tr": "Gors Velen",
          "note": "Port de Temerie, relié à l'île de Thanedd (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "艾瑞圖薩",
          "tr": "Aretuza",
          "note": "Académie de magie des jeunes filles, sur Thanedd (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "濁流",
          "tr": "Torrent",
          "note": "Style de grande épée de Lann, le Torrent (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "諾維格瑞",
          "tr": "Novigrad",
          "note": "Cité libre marchande, la capitale du monde (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "熊學派劍術",
          "tr": "Escrime de l'École de l'Ours",
          "note": "Escrime de combat propre à l'École de l'Ours (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "傳送門",
          "tr": "Portail",
          "note": "Passage magique instantané entre deux lieux (roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "艾瑞圖薩學院",
          "tr": "Académie d'Aretuza",
          "note": "Académie de magie des jeunes filles, sur Thanedd (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "洛夏宮",
          "tr": "Palais Loxia",
          "note": "Palais d'accueil des hôtes sur Thanedd (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "吉安卡迪銀行",
          "tr": "Banque Giancardi",
          "note": "Banque naine de Gors Velen, maison Giancardi (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "熊學派甲胄",
          "tr": "Armure de l'École de l'Ours",
          "note": "Armure de sorceleur de l'École de l'Ours (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "青草試煉",
          "tr": "Épreuve des Herbes",
          "note": "Rite mutant des sorceleurs, l'épreuve des herbes (The Witcher).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "術士",
          "tr": "Sorcier",
          "note": "Magicien du Continent, usager de la magie (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "維吉瑪",
          "tr": "Vizima",
          "note": "Capitale de la Temerie, cité du roi Foltest (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "漂浮術",
          "tr": "Lévitation",
          "note": "Sort faisant flotter objets et corps (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "亞甸",
          "tr": "Aedirn",
          "note": "Royaume du Nord frontalier de Kaedwen (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "精靈長刀",
          "tr": "Épée longue elfique",
          "note": "Longue lame de facture elfe, arme ancienne (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "高等熊學派甲胄",
          "tr": "Armure de l'École de l'Ours Supérieure",
          "note": "Armure de sorceleur de l'École de l'Ours (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "矮人銀行",
          "tr": "Banque naine",
          "note": "Établissement bancaire tenu par les nains (roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "護符",
          "tr": "Talisman",
          "note": "Amulette protectrice, porte-bonheur magique (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "大劍",
          "tr": "Grande épée",
          "note": "Épée maniée à deux mains, lame lourde (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "Duc Chasseur",
          "tr": "Duc Chasseur",
          "note": "Titre de Lann, gagné en châtiant le comte Stessa (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "獵爵",
          "tr": "Duc Chasseur",
          "note": "Titre de Lann, gagné en châtiant le comte Stessa (roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "女術士",
          "tr": "Sorcière",
          "note": "Magicienne du Continent, femme de pouvoir (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "女巫",
          "tr": "Sorcière",
          "note": "Femme usant de magie, terme du récit (roman).",
          "verdict": "garder",
          "cat": "title"
        }
      ],
      "characters": [
        {
          "raw": "阿尔文娜",
          "tr": "Alvinna",
          "note": "Noble de la cour aimée d'un promis, citée au récit (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "博德罗格",
          "tr": "Bodrog",
          "note": "Ancien gouverneur du roi Ervyll, baron déchu (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "罗伯特",
          "tr": "Robert",
          "note": "Vieux Robert, donateur de la grande épée de Lann (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "莫莉",
          "tr": "Molly",
          "note": "Apprentie mage de passage à Kaer Morhen (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "布雷恩",
          "tr": "Brain",
          "note": "Dryade blonde de Brokilon, garde des bois (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "穆特",
          "tr": "Mutte",
          "note": "Chef de village japonais du récit, le Shōya (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "杰格汉斯",
          "tr": "Jeghans",
          "note": "Soldat de la colonne en marche, meneur (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "莱菲亚",
          "tr": "Laefia",
          "note": "Nom humain de la déesse Dana Méadbh des dryades (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "尤戈恩",
          "tr": "Yugon",
          "note": "Monstre de Brokilon, ainsi nommé par les dryades (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "老罗伯特",
          "tr": "Vieux Robert",
          "note": "Père de Petit Robert, guerrier étranger endeuillé (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "斯泰萨",
          "tr": "Prinzislav Stessa",
          "note": "Comte de Stygga, commanditaire de l'affaire (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "宁芙小姐",
          "tr": "Mademoiselle Nymphe",
          "note": "Servante des eaux de la Dame du Lac, nymphe (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "波派",
          "tr": "Popeye",
          "note": "Monture de Lann, cheval nommé d'après le marin (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "罗伯",
          "tr": "Robb",
          "note": "Loup gris de Letina, hommage à Robb Stark ; puis Robb Stark lui-même (Elden Ring, Game of Thrones).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "马哈坎",
          "tr": "Mahakam",
          "note": "Massif montagneux des nains, fief nain (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "博德",
          "tr": "Bode",
          "note": "Chef de dizaine de l'infanterie, sous-officier (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "梅里",
          "tr": "Melitele",
          "note": "Invocation tronquée de la déesse Melitele (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "吉安卡迪",
          "tr": "Giancardi",
          "note": "Famille bancaire naine de Gors Velen (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "席乐顿",
          "tr": "Shelton",
          "note": "Nain de la famille Giancardi, gérant de la banque (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "布彻",
          "tr": "Butcher",
          "note": "Nom du maître forgeron Tull Butcher, forme courte (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "格瑞",
          "tr": "Novigrad",
          "note": "Fragment du nom de Novigrad, ville libre (The Witcher).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "矮人",
          "tr": "Nain",
          "note": "Peuple montagnard de Mahakam, forgerons (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "亚甸",
          "tr": "Aedirn",
          "note": "Royaume du Nord frontalier de Kaedwen (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维吉玛",
          "tr": "Vizima",
          "note": "Capitale de la Temerie, cité du roi Foltest (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "席乐顿·吉安卡迪",
          "tr": "Shelton Giancardi",
          "note": "Nain de la famille Giancardi, gérant de la banque (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "艾瑞图萨",
          "tr": "Aretuza",
          "note": "Académie de magie des jeunes filles, sur Thanedd (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "图尔·布彻",
          "tr": "Tull Butcher",
          "note": "Maître forgeron nain de la guilde de Novigrad (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "尤娜",
          "tr": "Yoana",
          "note": "Aide du maître forgeron, attentive aux lingots (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "费格斯",
          "tr": "Fergus",
          "note": "Apprenti en chef de Maître Tull Butcher (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "蒂沙雅",
          "tr": "Tissaia",
          "note": "Tissaia de Vries, grande mage d'Aretuza (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "亚楠",
          "tr": "Yharnam",
          "note": "Cité de la chasse, ville maudite du sang (Bloodborne).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "弗尔泰斯特",
          "tr": "Foltest",
          "note": "Roi de Temerie, père de la princesse Yada (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "苟斯·威伦",
          "tr": "Gors Velen",
          "note": "Port de Temerie, relié à l'île de Thanedd (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "大衮",
          "tr": "Dagon",
          "note": "Divinité vodyanoï des profondeurs (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "叶奈法",
          "tr": "Yennefer",
          "note": "Magicienne raven, compagne de Geralt (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Fisknight",
          "tr": "Fisknight",
          "note": "Duc changé en cormoran, frère d'Elisa (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Elisa",
          "tr": "Elisa",
          "note": "Soeur du duc Fisknight, tricote une chemise d'orties (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Mutte",
          "tr": "Mutte",
          "note": "Chef de village japonais du récit, le Shōya (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "baron de Ham",
          "tr": "baron de Ham",
          "note": "Seigneur du lieu-dit Ham, en Viden (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Yada",
          "tr": "Yada",
          "note": "Fille de Foltest, princesse frappée de la Malédiction de Bruxa (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Brain",
          "tr": "Brain",
          "note": "Dryade blonde de Brokilon, garde des bois (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "Cristin",
          "tr": "Cristin",
          "note": "Prince de Viden, fils du roi Ervyll (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "費格斯",
          "tr": "Fergus",
          "note": "Apprenti en chef de Maître Tull Butcher (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "寧芙",
          "tr": "Nymphe",
          "note": "Nymphe des eaux, servante de la Dame du Lac (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "大袞",
          "tr": "Dagon",
          "note": "Divinité vodyanoï des profondeurs (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "Bodrog",
          "tr": "Bodrog",
          "note": "Ancien gouverneur du roi Ervyll, baron déchu (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Blake",
          "tr": "Blake",
          "note": "Soldat de la colonne, voix xénophobe du récit (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Venslav",
          "tr": "Venzlav",
          "note": "Roi de Brugge, tolérant envers Brokilon (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "Ervyll",
          "tr": "Ervyll",
          "note": "Roi de Verden, père du prince Cristin (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Viraxas de Kerack",
          "tr": "Viraxas de Kerack",
          "note": "Roi de Kerack, usurpateur xénophobe (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Viraxas",
          "tr": "Viraxas",
          "note": "Roi de Kerack, usurpateur xénophobe (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "Eithné",
          "tr": "Eithné",
          "note": "Reine des dryades de Brokilon (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "le sorceleur aux cheveux laiteux",
          "tr": "le sorceleur aux cheveux laiteux",
          "note": "Surnom de Lann, sorceleur à la crinière laiteuse (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "le Loup Blanc",
          "tr": "le Loup Blanc",
          "note": "Surnom de Geralt de Rivia, sorceleur célèbre (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "斯泰薩",
          "tr": "Prinzislav Stessa",
          "note": "Comte de Stygga, commanditaire de l'affaire (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "弗爾泰斯特",
          "tr": "Foltest",
          "note": "Roi de Temerie, père de la princesse Yada (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "葉奈法",
          "tr": "Yennefer",
          "note": "Magicienne raven, compagne de Geralt (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "席樂頓",
          "tr": "Shelton",
          "note": "Nain de la famille Giancardi, gérant de la banque (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "紅胡子矮人",
          "tr": "Nain à la barbe rousse",
          "note": "Nain de la banque Giancardi, barbe rousse (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "圖爾·布徹",
          "tr": "Tull Butcher",
          "note": "Maître forgeron nain de la guilde de Novigrad (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "席樂頓·吉安卡迪",
          "tr": "Shelton Giancardi",
          "note": "Nain de la famille Giancardi, gérant de la banque (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "梅裡泰利",
          "tr": "Melitele",
          "note": "Déesse de la fertilité et de la guérison (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "紅發",
          "tr": "Cheveux rouges",
          "note": "Cheveux roux, trait physique du récit (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "羅伯",
          "tr": "Vieux Robert",
          "note": "Père de Petit Robert, guerrier étranger endeuillé (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "長腿",
          "tr": "Longues jambes",
          "note": "Faux nom : description physique, jambes élancées (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "梅裡",
          "tr": "Melitele",
          "note": "Invocation tronquée de la déesse Melitele (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        }
      ]
    },
    {
      "id": "bloc6",
      "corrige": true,
      "title": "Bloc 6 · Vol 6 : Bloodborne : la nuit de chasse de Yharnam",
      "capture": "354 fiches (280 terms + 74 personnages). Verdicts : 121 corriger / 233 garder.",
      "observations": [
        "notes-bloc-06.py  -  vol 6 Bloodborne : la nuit de chasse de Yharnam (ch338-407) (16/11/2026)",
        "Canon FR vérifié : Église du Remède, Vilsangs (Vileblood), Couperet-scie (Saw Cleaver),",
        "Barils de Poudre (Powder Kegs), Chasseur Corbeau (Eileen), Vieux Yharnam, Balles de vif-argent,",
        "Gehrman/Willem/Laurence/Iosefka/Henryk, Organe de Larraman, Ossmodula, Biscopea, Omnissiah.",
        "Faux noms démasqués : 卡拉拉/咕噜 (onomatopées), 高超 (adjectif), 疯狗 (chien), 脆果 (fragment),",
        "池 (étang), 維拉 (fragment d'Olivia), 天使 (motif de statue)."
      ],
      "terms": [
        {
          "raw": "上人",
          "tr": "shōnin",
          "note": "Titre honorifique d'un haut moine bouddhiste (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "教会猎人",
          "tr": "chasseur de l'Église",
          "note": "Chasseur affilié à l'Église du Remède (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "乌鸦猎人",
          "tr": "Chasseur Corbeau",
          "note": "Chasseur masqué en corbeau de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "亚楠猎人",
          "tr": "chasseur de Yharnam",
          "note": "Chasseur de la cité maudite de Yharnam (Bloodborne).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "禁忌森林",
          "tr": "Forêt interdite",
          "note": "Bois-tabou de Yharnam, labyrinthe sylvestre (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "布洛克莱昂之水",
          "tr": "Eau de Brokilon",
          "note": "Eaux sacrées de Brokilon, source dryade (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "混沌能量",
          "tr": "Énergie du chaos",
          "note": "Énergie désordonnée, flux du chaos (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "空气锤",
          "tr": "Marteau d'Air",
          "note": "Technique du récit frappant d'un poing d'air (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "仙峰寺拳法",
          "tr": "Arts martiaux du temple Senpou",
          "note": "Techniques de combat des moines du Senpou (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "空气刃",
          "tr": "Lame d'air",
          "note": "Technique du récit, lame tranchante d'air (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "孤影众忍法招式书",
          "tr": "Manuel des Techniques Ninjutsu du Clan des Ombres Solitaires",
          "note": "Recueil d'arts du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "马里波森林",
          "tr": "Forêt de Maribor",
          "note": "Décoction de sorceleur, potion de récupération de vitalité ; dans le roman, la potion (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "舞动之星炸弹",
          "tr": "Bombe Étoile Dansante",
          "note": "Bombe de sorceleur, déflagration dansante (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "蜂窝",
          "tr": "Ruche",
          "note": "Structure alvéolée du récit, la ruche (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "大衮祭坛",
          "tr": "Autel de Dagon",
          "note": "Sanctuaire du dieu vodyanoï des profondeurs (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "血宝石",
          "tr": "Gemme de Sang",
          "note": "Gemme enchâssée dans l'arme du chasseur (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "生物智脑",
          "tr": "Cerveau bio-informatique",
          "note": "Mentor biologique du récit, cerveau cultivé (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "忍法招式书",
          "tr": "Manuel de techniques Ninjutsu",
          "note": "Recueil de techniques shinobi du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "宝鲤之鳞",
          "tr": "Écailles de la Carpe Précieuse",
          "note": "Écailles de la carpe géante, monnaie rare (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "人类帝国",
          "tr": "Imperium de l'Humanité",
          "note": "Empire de l'humanité dans la galaxie (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "吸血鬼",
          "tr": "vampire",
          "note": "Mort-vivant buveur de sang, créature nocturne (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狼人",
          "tr": "loup-garou",
          "note": "Homme-loup maudit, bête de pleine lune (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "怜悯",
          "tr": "Compassion",
          "note": "Sentiment de pitié, clémence du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "徽章",
          "tr": "médaillon",
          "note": "Insigne distinctif du récit, médaillon (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "骨骼强化器",
          "tr": "Amplificateur osseux",
          "note": "Appareil du récit renforçant l'ossature (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "心灵之语",
          "tr": "parole de l'esprit",
          "note": "Parole intérieure, dialogue des esprits (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "生化知识",
          "tr": "Savoirs Biochimiques",
          "note": "Connaissances de biochimie appliquée du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "药剂师",
          "tr": "Apothicaire",
          "note": "Praticien des potions et des remèdes (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "医疗套装",
          "tr": "Trousse médicale",
          "note": "Trousse de premiers soins, matériel médical (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "暴风雪",
          "tr": "Tempête de neige",
          "note": "Tempête hivernale du récit, rafale de neige (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "雷霆",
          "tr": "Foudre",
          "note": "Décharge électrique du récit, éclair (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "永恒之火教派",
          "tr": "Culte du Feu Éternel",
          "note": "Religion novigrienne du feu sacré (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "女神",
          "tr": "Déesse",
          "note": "Divinité féminine du récit, la déesse (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "护膝",
          "tr": "Genouillères",
          "note": "Protection des genoux, pièce d'armure (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔力干枯",
          "tr": "épuisement de la magie",
          "note": "Tarissement du flux magique, épuisement (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法药剂",
          "tr": "potion magique",
          "note": "Philtre magique du récit, potion (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "智脑",
          "tr": "bio-ordinateur",
          "note": "Cerveau cultivé du récit, processeur biologique (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熊派猎魔人",
          "tr": "Sorceleur de l'École de l'Ours",
          "note": "Sorceleur de l'École de l'Ours, mutant chasseur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "腕甲",
          "tr": "brassard",
          "note": "Protection de l'avant-bras, pièce d'armure (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "拖割",
          "tr": "Coupe en aval",
          "note": "Attaque traînante de lame, coupe en aval (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "黑剑",
          "tr": "Lame noire",
          "note": "La lame noire du récit, grande épée huilée (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "灵药",
          "tr": "Elixir",
          "note": "Remède merveilleux du récit, élixir (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "神祇",
          "tr": "Déité",
          "note": "Être divin vénéré du récit, divinité (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "纯白拉法德",
          "tr": "Décocté de Raffard le Blanc",
          "note": "Remède de sorceleur, recette de Raffard (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "祷告",
          "tr": "Incantation",
          "note": "Prière magique psalmodiée du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "赐福",
          "tr": "Grâce",
          "note": "Bénédiction divine, faveur du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "星际战士手术",
          "tr": "Chirurgie de Space Marine",
          "note": "Opération de greffons des Space Marines (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "圣地工坊废墟",
          "tr": "Ruines d'atelier sanctifiées",
          "note": "Atelier détruit du récit, vestiges sanctifiés (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "苇名流·登鲤",
          "tr": "Style Ashina : Carpe Ascendante",
          "note": "Art du style Ashina, bond de la carpe (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "光柱",
          "tr": "pilier de lumière vert-cuivre",
          "note": "Colonne lumineuse du récit, teinte vert-de-gris (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熊派",
          "tr": "École de l'Ours",
          "note": "École de sorceleurs ours, confrérie (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "永恒之火大主教",
          "tr": "Hiérarque du Feu Éternel",
          "note": "Chef du culte du Feu Éternel (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "伊格尼",
          "tr": "Igni",
          "note": "Signe de sorceleur crachant des flammes (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "马里波",
          "tr": "Maribor",
          "note": "Cité et forêt de Temerie, Maribor (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "利维亚",
          "tr": "Rivia",
          "note": "Rivia, patrie de Geralt le Loup Blanc (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "黑火药",
          "tr": "Poudre noire",
          "note": "Explosif à base de salpêtre, poudre noire (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "火药桶",
          "tr": "Baril de poudre à canon",
          "note": "Baril explosif du récit, charge de poudre (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "恶魔",
          "tr": "Esprit malin du récit, créature démoniaque (roman).",
          "note": "Esprit malin du récit, créature démoniaque (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "直垂",
          "tr": "Hitatare",
          "note": "Vêtement ample japonais, robe formelle (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "道场",
          "tr": "Dojō",
          "note": "Salle d'entraînement des arts martiaux (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "共鸣",
          "tr": "Résonance",
          "note": "Vibration accordée du récit, résonance (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "流转",
          "tr": "Flux",
          "note": "Enchaînement fluide du ki entre les gardes (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "声打",
          "tr": "Cri de guerre Kiai",
          "note": "Frappe vocale des arts japonais, le kiai (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "维吉玛湖",
          "tr": "Lac Vizima",
          "note": "Étendue d'eau de la capitale temerienne (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "兜裆布",
          "tr": "Fundoshi",
          "note": "Pagne japonais, sous-vêtement traditionnel (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎人手枪",
          "tr": "pistolet de chasseur",
          "note": "Arme de soutien du chasseur, pistolet (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "灵魂体",
          "tr": "Corps spirituel",
          "note": "Forme désincarnée du récit, corps d'âme (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "血族",
          "tr": "Vilsangs",
          "note": "Lignée maudite de Cainhurst, buveurs de sang (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "法器",
          "tr": "artefact magique",
          "note": "Objet rituel du récit, instrument sacré (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "舞动之星",
          "tr": "Étoile dansante",
          "note": "Bombe de sorceleur, déflagration dansante (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "摇铃",
          "tr": "Hochet en métal",
          "note": "Clochette du récit, hochet sonore (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "神都",
          "tr": "Capitale divine",
          "note": "Métropole sacrée du récit, ville divine (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "灵体",
          "tr": "Corps spirituel",
          "note": "Forme désincarnée du récit, corps d'âme (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "变种人",
          "tr": "mutant",
          "note": "Être muté du récit, créature altérée (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "纯白",
          "tr": "Blanc pur",
          "note": "Fragment du remède Décocté de Raffard le Blanc (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "老猎人腿骨",
          "tr": "Os de jambe de vieux chasseur",
          "note": "Fémur contondant du vieux chasseur, arme (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "白光",
          "tr": "Lumière blanche",
          "note": "Huile enduisant la lame contre les maudits (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "班·阿德学院",
          "tr": "Académie Ban Ard",
          "note": "École de magie des garçons, à Ban Ard (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "巫师",
          "tr": "Praticien de la magie, mage du récit (roman).",
          "note": "Praticien de la magie, mage du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "庇护",
          "tr": "Protection",
          "note": "Abri ou sort abritant, protection du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "十字斩",
          "tr": "Taille en croix",
          "note": "Double taille croisée du style Ashina (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "菌毯",
          "tr": "tapis fongique",
          "note": "Nappe de moisissure du récit, mycélium rampant (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "怪人",
          "tr": "Oddball",
          "note": "Personnage excentrique du récit, l'original (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "圣歌团",
          "tr": "Chœur",
          "note": "Faction savante de l'Église du Remède (Bloodborne).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "变形武器",
          "tr": "Arme à transformation",
          "note": "Arme du chasseur changeant de forme (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "时间回溯",
          "tr": "Régression temporelle",
          "note": "Retour en arrière du temps du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熏香",
          "tr": "Encens",
          "note": "Fumigation odorante du récit, encens (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "亚楠之血",
          "tr": "Sang de Yharnam",
          "note": "Sang de la cité maudite, drogue du récit (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "污秽之血族",
          "tr": "Vilsangs",
          "note": "Lignée maudite de Cainhurst, buveurs de sang (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "污秽之血",
          "tr": "Vilsang",
          "note": "Sang maudit de Cainhurst, vice héréditaire (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "兽爪",
          "tr": "Griffe de bête",
          "note": "Arme-griffe du chasseur, tranche-bête (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "神造武装",
          "tr": "Armement divinement conçu",
          "note": "Arme forgée par une divinité du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "秘传·一心",
          "tr": "Art Secret : Un Seul Esprit",
          "note": "Art suprême du style Ashina, tranche en un souffle (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "血雨",
          "tr": "Pluie de sang",
          "note": "Averse de sang du récit, déluge rouge (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "畸变",
          "tr": "Aberration",
          "note": "Déformation monstrueuse du récit, anomalie (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "教会镇",
          "tr": "Quartier de la Cathédrale",
          "note": "Quartier de l'Église du Remède à Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "亚楠镇",
          "tr": "ville de Yharnam",
          "note": "Cité maudite de la nuit de chasse (Bloodborne).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "变形斩",
          "tr": "Attaque de transformation",
          "note": "Frappe déclenchant la forme alternative (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "拜伦维斯",
          "tr": "Byrgenwerth",
          "note": "Académie d'occultisme au bord du lac (Bloodborne).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "圣血",
          "tr": "Sang sacré",
          "note": "Sang consacré du culte de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "古神",
          "tr": "Grand Divin",
          "note": "Entité cosmique supérieure, les Grands Divins (Bloodborne).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "兽化",
          "tr": "Transformation de bête",
          "note": "Mutation bestiale des Yharnamites, contagion (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "螺纹手杖",
          "tr": "Canne filetée",
          "note": "Arme à transformation du chasseur, fouet-lame (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎人喇叭枪",
          "tr": "Tromblon du chasseur",
          "note": "Arme à canon évasé du chasseur, tromblon (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "登鲤",
          "tr": "Carpe Ascendante",
          "note": "Art du style Ashina, bond de la carpe (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "伊格尼法印",
          "tr": "Signe d'Igni",
          "note": "Signe de sorceleur crachant des flammes (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "锯肉刀",
          "tr": "Couperet-scie",
          "note": "Arme à scie emblématique du chasseur (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "亚楠的猎人",
          "tr": "chasseur de Yharnam",
          "note": "Chasseur de la cité maudite de Yharnam (Bloodborne).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "水银子弹",
          "tr": "Balles de vif-argent",
          "note": "Munitions du chasseur, balles de vif-argent (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "血之圣女",
          "tr": "Sainte du Sang",
          "note": "Sainte chercheuse de l'Église du Remède (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "兽灾",
          "tr": "Fléau des bêtes",
          "note": "Épidémie de bestialité ravageant Yharnam (Bloodborne).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "共鸣铃",
          "tr": "Cloche de résonance",
          "note": "Cloche d'appel du récit, tintement magique (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "血月",
          "tr": "Lune de sang",
          "note": "Astre rouge présageant la chute de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "上位者",
          "tr": "Grands Divins",
          "note": "Entités cosmiques supérieures, les Grands Divins (Bloodborne).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "神子",
          "tr": "Enfant de Dieu",
          "note": "Rejeton divin du récit, enfant de dieu (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "火纸",
          "tr": "Papier de feu",
          "note": "Papier enduit enflammant la lame (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "火药桶帮",
          "tr": "Barils de Poudre",
          "note": "Confrérie hérétique de chasseurs technophiles (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎人工坊",
          "tr": "Atelier du Chasseur",
          "note": "Forge des armes des chasseurs de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "治愈教会",
          "tr": "Église du Remède",
          "note": "Clergé de Yharnam, adepte des transfusions (Bloodborne).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "神圣之血",
          "tr": "Sang sacré",
          "note": "Sang consacré du culte de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "兽化病",
          "tr": "Fléau des bêtes",
          "note": "Épidémie de bestialité ravageant Yharnam (Bloodborne).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "血疗",
          "tr": "Ministration du sang",
          "note": "Pratique de l'Église, transfusions de sang (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "采血瓶",
          "tr": "fiole de sang",
          "note": "Fiole de soin du chasseur, recharge de sang (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎人火枪",
          "tr": "arme à feu de chasseur",
          "note": "Arme à poudre du chasseur de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "兽化病人",
          "tr": "Patiente bête",
          "note": "Malade bestialisée de l'hôpital de Yharnam (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "冥想",
          "tr": "Méditation",
          "note": "Recueillement mental du récit, méditation (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "旧亚楠",
          "tr": "Vieux Yharnam",
          "note": "Quartier abandonné en proie aux bêtes (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎杀之夜",
          "tr": "Nuit de la chasse",
          "note": "Chasse nocturne rituelle de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "血疗之乡",
          "tr": "Terre de la Ministration du Sang",
          "note": "Yharnam, contrée des transfusions de sang (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "欧顿小教堂",
          "tr": "Chapelle d'Oedon",
          "note": "Refuge du quartier de la cathédrale, chapelle (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "古神之血",
          "tr": "Sang de l'Ancien Dieu",
          "note": "Sang d'un Grand Divin, essence cosmique (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "炸弹",
          "tr": "Bombes",
          "note": "Charges explosives du récit, bombes (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "禁忌",
          "tr": "Interdit",
          "note": "Ce qui est défendu, tabou du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "气刃",
          "tr": "Lame de Ki",
          "note": "Technique du récit, lame d'énergie intérieure (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "龙闪",
          "tr": "Éclair du Dragon",
          "note": "Ésotérisme Ashina, bond foudré du dragon (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "无心流",
          "tr": "Style sans cœur",
          "note": "École du récit tranchant sans état d'âme (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙骨匕首",
          "tr": "Dague en os de dragon",
          "note": "Dague taillée dans l'os de dragon (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "精灵贤者",
          "tr": "Aen Saevherne (Sage elfique)",
          "note": "Sages elfes gardiens des secrets (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "贤者",
          "tr": "Sage",
          "note": "Sage elfe du savoir, Aen Saevherne (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "强化器官",
          "tr": "Organes améliorés",
          "note": "Organes greffés améliorant le corps (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狂猎",
          "tr": "Chasse Sauvage",
          "note": "Cavalcade spectrale du roi de la Chasse (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "裙甲",
          "tr": "Armure de jupe",
          "note": "Plates protectrices de hanches et de cuisses (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "水袋",
          "tr": "Aqua-Sac",
          "note": "Réservoir d'eau porté du récit, outre (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "树精",
          "tr": "Dryade",
          "note": "Garde sylvestre de Brokilon, femme-fée (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "余火",
          "tr": "Braise, feu couvant sous la cendre du récit (roman).",
          "note": "Braise, feu couvant sous la cendre du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "诅咒之油",
          "tr": "huile contre les maudits",
          "note": "Huile enduisant la lame contre les maudits (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "妖灵",
          "tr": "spectre",
          "note": "Apparition fantomatique du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎魔人感官",
          "tr": "Sens de sorceleur",
          "note": "Perception aiguë du sorceleur mutant (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "白雾",
          "tr": "Brume blanche",
          "note": "Nappe de brume du récit, écran blanc (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "永恒之火",
          "tr": "Feu Éternel",
          "note": "Culte du feu sacré de Novigrad (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "梅里泰利信仰",
          "tr": "Foi en Melitele",
          "note": "Culte de la déesse Melitele sur le Continent (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "苇名众",
          "tr": "Guerriers Ashina",
          "note": "Soldats du clan Ashina du Sengoku (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "剑油",
          "tr": "Huile d'épée",
          "note": "Huile enduisant la lame contre un monstre (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "法术",
          "tr": "sort",
          "note": "Formule magique du récit, sortilège (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "生化智脑",
          "tr": "Cerveau bio-informatique",
          "note": "Mentor biologique du récit, cerveau cultivé (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "肌肉强化器官",
          "tr": "Biscopea",
          "note": "Organe des Space Marines, muscle accru (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "骨骼强化器官",
          "tr": "Ossmodula",
          "note": "Organe des Space Marines, ossature accrue (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "原铸星际战士",
          "tr": "Space Marine Primaris",
          "note": "Guerrier génétique nouvelle génération (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "拉瑞曼器官",
          "tr": "Organe de Larraman",
          "note": "Organe des Space Marines, coagulation foudroyante (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "血液再造器官",
          "tr": "Haemastamen",
          "note": "Organe des Space Marines, sang enrichi (Warhammer 40K).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "生命力",
          "tr": "Force vitale",
          "note": "Vigueur vitale du récit, élan de vie (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔药",
          "tr": "Elixir",
          "note": "Remède merveilleux du récit, élixir (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "原铸三项",
          "tr": "Trois organes Primaris",
          "note": "Triade de greffons de la chirurgie primaris (Warhammer 40K, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "仙峰脚",
          "tr": "Coup de pied Senpō",
          "note": "Coup de pied du temple Senpou, technique (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "苇名十字斩",
          "tr": "Taille en Croix d'Ashina",
          "note": "Technique du style Ashina, double taille croisée (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "加速术",
          "tr": "Sort d'accélération",
          "note": "Sort du récit accélérant le corps (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "灵视",
          "tr": "Vision spirituelle",
          "note": "Perception au-delà du visible du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "尤瑟夫卡診所",
          "tr": "Clinique Iosefka",
          "note": "Dispensaire tenu par le docteur Iosefka (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "獵殺之夜",
          "tr": "Nuit de la Chasse",
          "note": "Chasse nocturne rituelle de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "獸化",
          "tr": "Bestialisation",
          "note": "Mutation bestiale du récit, contagion (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "神聖之血",
          "tr": "Sang sacré",
          "note": "Sang consacré du culte de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "血療",
          "tr": "Ministration du sang",
          "note": "Pratique de l'Église, transfusions de sang (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "治愈教會",
          "tr": "Église du Remède",
          "note": "Clergé de Yharnam, adepte des transfusions (Bloodborne).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "血之聖女",
          "tr": "Sainte du Sang",
          "note": "Sainte chercheuse de l'Église du Remède (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "煉金口袋",
          "tr": "Poche alchimique",
          "note": "Réceptacle doublé alchimiquement, contenant (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "生物智腦",
          "tr": "Cerveau bio-informatique",
          "note": "Mentor biologique du récit, cerveau cultivé (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "獸化病",
          "tr": "Fléau des bêtes",
          "note": "Épidémie de bestialité ravageant Yharnam (Bloodborne).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "驅獸熏香",
          "tr": "Encens Répulsif",
          "note": "Fumigation chassant les bêtes, encens (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "葦名流·登鯉",
          "tr": "Style Ashina : Carpe Ascendante",
          "note": "Art du style Ashina, bond de la carpe (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "獸化瘟疫",
          "tr": "Fléau des bêtes",
          "note": "Épidémie de bestialité ravageant Yharnam (Bloodborne).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "教會鎮",
          "tr": "Quartier de la Cathédrale",
          "note": "Quartier de l'Église du Remède à Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "眷族",
          "tr": "Kin",
          "note": "Créatures apparentées aux Grands Divins (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "神明之智",
          "tr": "Sagesse divine",
          "note": "Connaissance sacrée du récit, sagesse (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "獵人手槍",
          "tr": "Pistolet de chasseur",
          "note": "Arme de soutien du chasseur, pistolet (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "獵人喇叭槍",
          "tr": "Tromblon du chasseur",
          "note": "Arme à canon évasé du chasseur, tromblon (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "獵人斧",
          "tr": "Hache de chasseur",
          "note": "Arme du chasseur, hache à deux mains (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "螺紋手杖",
          "tr": "Canne filetée",
          "note": "Arme à transformation du chasseur, fouet-lame (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "秘法",
          "tr": "Arts occultes",
          "note": "Pratiques cachées du récit, occultisme (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "遙遠的呼喚",
          "tr": "Appel lointain",
          "note": "Invocation distante du récit, appel (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "鋸齒",
          "tr": "Dent de la lame sciée du chasseur, découpe (roman).",
          "note": "Dent de la lame sciée du chasseur, découpe (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "鋸肉刀",
          "tr": "Couperet-scie",
          "note": "Arme à scie emblématique du chasseur (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "舊亞楠",
          "tr": "Vieux Yharnam",
          "note": "Quartier abandonné en proie aux bêtes (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "教會獵人",
          "tr": "Chasseur de l'Église",
          "note": "Chasseur affilié à l'Église du Remède (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "獵人徽章",
          "tr": "Insigne de chasseur",
          "note": "Emblème des chasseurs de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "靈視",
          "tr": "Vision",
          "note": "Perception spirituelle du chasseur (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "加速術",
          "tr": "Sort d'accélération",
          "note": "Sort du récit accélérant le corps (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "骨髓灰",
          "tr": "Cendre de moelle",
          "note": "Cendre enduite des munitions, catalyseur (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "水銀子彈",
          "tr": "Balles de vif-argent",
          "note": "Munitions du chasseur, balles de vif-argent (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "來複槍",
          "tr": "Fusil à répétition",
          "note": "Arme longue à rechargement manuel (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "妖靈",
          "tr": "Spectre",
          "note": "Apparition fantomatique du récit (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "泰拉年",
          "tr": "année terrienne",
          "note": "Année comptée selon le calendrier de Terra (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "原鑄手術",
          "tr": "Chirurgie Primaris",
          "note": "Opération des greffons primaris (Warhammer 40K, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "原鑄戰士",
          "tr": "guerrier Primaris",
          "note": "Guerrier génétique nouvelle génération (Warhammer 40K).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "戰團",
          "tr": "chapitre",
          "note": "Unité des Space Marines, chapitre (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "藥劑師",
          "tr": "apothicaire",
          "note": "Praticien des potions et des remèdes (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "人類帝國",
          "tr": "Imperium de l'Humanité",
          "note": "Empire de l'humanité dans la galaxie (Warhammer 40K).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "歐姆尼賽亞",
          "tr": "Omnissiah",
          "note": "Divinité machine du Culte Mechanicus (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "機械神教",
          "tr": "Culte Mechanicus",
          "note": "Religion des technoprêtres de Mars (Warhammer 40K).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "大賢者",
          "tr": "Archimagos",
          "note": "Haut technoprêtre de Mars, savant (Warhammer 40K).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "龍骨匕首",
          "tr": "Dague en Os de Dragon",
          "note": "Dague taillée dans l'os de dragon (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "空氣錘",
          "tr": "Marteau d'Air",
          "note": "Technique du récit frappant d'un poing d'air (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "老獵人腿骨",
          "tr": "Os de Jambe du Vieux Chasseur",
          "note": "Fémur contondant du vieux chasseur, arme (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "舞動之星",
          "tr": "Étoile Dansante",
          "note": "Bombe de sorceleur, déflagration dansante (The Witcher).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "煉金炸彈",
          "tr": "Bombes alchimiques",
          "note": "Charges explosives d'alchimie du sorceleur (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "劍油",
          "tr": "Huile d'épée",
          "note": "Huile enduisant la lame contre un monstre (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "馬裡波",
          "tr": "Maribor",
          "note": "Cité et forêt de Temerie, Maribor (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "龍之夢",
          "tr": "Rêve du Dragon",
          "note": "Objet du récit, songe envoyé par le dragon (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "骨骼強化器官",
          "tr": "Ossmodula",
          "note": "Organe des Space Marines, ossature accrue (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "肌肉強化器官",
          "tr": "Biscopea",
          "note": "Organe des Space Marines, muscle accru (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "星際戰士手術",
          "tr": "Chirurgie de Space Marine",
          "note": "Opération de greffons des Space Marines (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "獵魔人學派",
          "tr": "École des Sorceleurs",
          "note": "Confréries de chasseurs mutants du Continent (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "幽魂",
          "tr": "Spectres",
          "note": "Apparitions fantomatiques du récit (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "狂獵",
          "tr": "Chasse Sauvage",
          "note": "Cavalcade spectrale du roi de la Chasse (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "魔藥",
          "tr": "Potion",
          "note": "Breuvage magique du récit, mixture (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "炸彈",
          "tr": "Bombe",
          "note": "Charge explosive du récit, bombe (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "神力",
          "tr": "Puissance divine",
          "note": "Force sacrée du récit, pouvoir divin (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "永恆之火",
          "tr": "Feu Éternel",
          "note": "Culte du feu sacré de Novigrad (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "維吉瑪湖",
          "tr": "Lac de Vizima",
          "note": "Étendue d'eau de la capitale temerienne (The Witcher, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "人性",
          "tr": "Humanité",
          "note": "Humanité, essence d'âme du récit (Dark Souls, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "火焰",
          "tr": "Flamme",
          "note": "Feu ardent du récit, flamme qui brûle (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "灰燼",
          "tr": "Cendres",
          "note": "Résidus de combustion, poussières du récit (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "火紙",
          "tr": "Papier de feu",
          "note": "Papier enduit enflammant la lame (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "結晶",
          "tr": "Cristal",
          "note": "Cristal magique, concentré d'énergie (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "大主教",
          "tr": "Archevêque",
          "note": "Haut dignitaire religieux du récit (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "惡魔",
          "tr": "Démone",
          "note": "Esprit malin femelle du récit, démone (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "孤影眾忍法招式書",
          "tr": "Manuel des techniques shinobi des Ombres Solitaires",
          "note": "Recueil d'arts du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "破邪",
          "tr": "Exorcisme",
          "note": "Rite brisant la possession maléfique (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "維拉",
          "tr": "Olivia",
          "note": "Fragment du prénom d'Olivia, l'aînée de Gascoigne (roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "巫師",
          "tr": "Magicien",
          "note": "Praticien de la magie, mage du récit (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "生化智腦",
          "tr": "Cerveau bio-informatique",
          "note": "Mentor biologique du récit, cerveau cultivé (roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "無心流",
          "tr": "Style sans Cœur",
          "note": "École du récit tranchant sans état d'âme (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "喇叭槍",
          "tr": "Tromblon",
          "note": "Arme à canon évasé, tromblon du chasseur (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "獵人火槍",
          "tr": "Fusil de Chasseur",
          "note": "Arme à poudre du chasseur de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "火藥",
          "tr": "poudre à canon",
          "note": "Explosif à base de salpêtre, poudre (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "星辰",
          "tr": "Astera",
          "note": "Grand camp des chasseurs du Nouveau Monde (Monster Hunter).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "編撰者",
          "tr": "Scribe",
          "note": "Copiste du récit, gardien des écrits (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "詛咒之油",
          "tr": "Huile contre les Malédictions",
          "note": "Huile affaiblissant les créatures maudites du récit (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "權限",
          "tr": "Autorité",
          "note": "Droit d'usage du récit, autorisation (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "變形斬",
          "tr": "Attaque de transformation",
          "note": "Frappe déclenchant la forme alternative (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "歐頓小教堂",
          "tr": "Chapelle d'Oedon",
          "note": "Refuge du quartier de la cathédrale, chapelle (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "獵人工坊",
          "tr": "Atelier du Chasseur",
          "note": "Forge des armes des chasseurs de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "大教堂",
          "tr": "Cathédrale",
          "note": "Grande église de Yharnam, nef du quartier (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "烏鴉獵人",
          "tr": "Chasseur Corbeau",
          "note": "Chasseur masqué en corbeau de Yharnam (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "該隱赫斯特",
          "tr": "Cainhurst",
          "note": "Château glacé des Vilsangs, lignée maudite (Bloodborne).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "古神祇",
          "tr": "Grands Divins",
          "note": "Entités cosmiques supérieures, les Grands Divins (Bloodborne).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "變形武器",
          "tr": "Arme à transformation",
          "note": "Arme du chasseur changeant de forme (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "共鳴鈴",
          "tr": "Cloche de résonance",
          "note": "Cloche d'appel du récit, tintement magique (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "獸化病人",
          "tr": "Patient bestialisé",
          "note": "Malade bestialisé de l'hôpital de Yharnam (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "秘傳·一心",
          "tr": "Art Secret : Un Seul Esprit",
          "note": "Art suprême du style Ashina, tranche en un souffle (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "神造武裝",
          "tr": "Armement Divin",
          "note": "Arme forgée par une divinité du récit (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "靈體",
          "tr": "Entité spirituelle",
          "note": "Forme désincarnée du récit, corps d'âme (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "異世界",
          "tr": "Autre monde",
          "note": "Monde parallèle du récit, dimension (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "登鯉",
          "tr": "Carpe Ascendante",
          "note": "Art du style Ashina, bond de la carpe (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "聲打",
          "tr": "Cri de guerre Kiai",
          "note": "Frappe vocale des arts japonais, le kiai (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "流轉",
          "tr": "Flux",
          "note": "Enchaînement fluide du ki entre les gardes (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "萬靈藥",
          "tr": "Panacée",
          "note": "Remède universel du récit, guérit-tout (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "利維亞",
          "tr": "Rivia",
          "note": "Rivia, patrie de Geralt le Loup Blanc (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "獵魔人感官",
          "tr": "Sens du sorceleur",
          "note": "Perception aiguë du sorceleur mutant (The Witcher).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "超凡感官",
          "tr": "Sens super-humains",
          "note": "Perceptions décupées du corps modifié (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "賜福",
          "tr": "Grâce",
          "note": "Bénédiction divine, faveur du récit (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "靈藥",
          "tr": "Élixir",
          "note": "Remède merveilleux du récit, élixir (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "強化器官",
          "tr": "organes renforcés",
          "note": "Organes greffés améliorant le corps (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "滑步",
          "tr": "Pas Glissé",
          "note": "Esquive en glissade du chasseur (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "閃光彈",
          "tr": "bombe flash",
          "note": "Charge aveuglante du récit, bombe lumineuse (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "咕嚕",
          "tr": "Gargouillis",
          "note": "Faux nom : gargouillement dans la gorge, onomatopée (roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "篝火",
          "tr": "Feu de camp",
          "note": "Feu de repos du voyageur, point de ralliement (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "靈魂體",
          "tr": "Corps spirituel",
          "note": "Forme désincarnée du récit, corps d'âme (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "深淵",
          "tr": "Abysse",
          "note": "Gouffre des âmes du récit, l'Abysse (Dark Souls, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "原鑄星際戰士",
          "tr": "Space Marine Primaris",
          "note": "Guerrier génétique nouvelle génération (Warhammer 40K).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "魔偶",
          "tr": "automate magique",
          "note": "Pantin animé par magie, automate (Bloodborne, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "妹妹",
          "tr": "Sœur",
          "note": "Victoria, cadette des jumelles, adresse enfantine (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "笨蛋姐姐",
          "tr": "Sœur idiote",
          "note": "Taquinerie envers l'aînée, adresse du récit (roman).",
          "verdict": "garder",
          "cat": "title"
        }
      ],
      "characters": [
        {
          "raw": "布洛克莱昂",
          "tr": "Brokilon",
          "note": "Forêt sacrée des dryades, Brokilon (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "仙峰上人",
          "tr": "Grand-prêtre de Senpou",
          "note": "Supérieur du temple Senpou, maître moine (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "托曼",
          "tr": "Tommen",
          "note": "Tommen Baratheon, prince royal de Port-Réal (Game of Thrones) ; nom absent du roman.",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "刚特·欧迪姆",
          "tr": "Gaunter O'Dimm",
          "note": "Marchand miroir aux vœux, le Malin incarné (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "卡拉拉",
          "tr": "Grincement",
          "note": "Faux nom : onomatopée du grincement de la scie (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "艾达·爱敏",
          "tr": "Ida Emean aep Sivney",
          "note": "Magicienne elfe du Cercle, Aen Saevherne (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "多米尼乌斯·贝利撒留·考尔",
          "tr": "Dominus Belisarius Cawl",
          "note": "Archimagos technoprêtre de Mars, génie millénaire (Warhammer 40K).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "亨利",
          "tr": "Henryk",
          "note": "Fragment du nom de Henryk, vieux chasseur (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "塞勒斯·赫美尔法特",
          "tr": "Hiérarque Cyrus Engelkind Hemmelfart",
          "note": "Hiérarque du culte du Feu Éternel (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "赫美尔法特",
          "tr": "Hemmelfart",
          "note": "Hiérarque du Feu Éternel, forme courte (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "拉法德",
          "tr": "Raffard",
          "note": "Guérisseur légendaire, Raffard le Blanc (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "班·阿德",
          "tr": "Ban Ard",
          "note": "Académie de magie des garçons, à Ban Ard (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "亚楠医生",
          "tr": "médecin de Yharnam",
          "note": "Soigneur de la cité maudite de Yharnam (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "高超",
          "tr": "Gao Chao",
          "note": "Faux nom : adjectif, technique des plus habiles (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "奥利维亚",
          "tr": "Olivia",
          "note": "Fille aînée jumelle de Gascoigne, ruban blanc (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "网住时间的蜘蛛",
          "tr": "L'araignée qui piège le temps",
          "note": "Araignée cosmique piégeant le temps du récit (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "奥利维拉",
          "tr": "Olivia",
          "note": "Fille aînée jumelle de Gascoigne, ruban blanc (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维多利亚",
          "tr": "Victoria",
          "note": "Fille cadette jumelle de Gascoigne, ruban rouge (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "红袍巫婆",
          "tr": "Sorcière en robe rouge",
          "note": "Arianna, courtisane réfugiée à la chapelle (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "欧顿",
          "tr": "Oedon",
          "note": "Grand Divin sans forme, résidant invisible (Bloodborne).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维奥拉",
          "tr": "Viola",
          "note": "Épouse de Gascoigne, mère de famille de Yharnam (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "该隐赫斯特",
          "tr": "Cainhurst",
          "note": "Château glacé des Vilsangs, lignée maudite (Bloodborne).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "阿梅丽娅",
          "tr": "Amelia",
          "note": "Vicaire de l'Église du Remède, grande bête (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "亚楠人",
          "tr": "habitants de Yharnam",
          "note": "Les Yharnamites, citoyens de la cité maudite (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "罗姆",
          "tr": "Rom",
          "note": "Rom, l'Araignée stupide, Grand Divin (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "尤瑟夫卡",
          "tr": "Iosefka",
          "note": "Médecin de la clinique de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "艾琳",
          "tr": "Eileen",
          "note": "Chasseuse du Corbeau, vétérane de Yharnam (Bloodborne).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "阿尔弗雷德",
          "tr": "Alfred",
          "note": "Exécuteur zélé, pourchasseur des Vilsangs (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "格曼",
          "tr": "Gehrman",
          "note": "Premier chasseur, hôte du Rêve (Bloodborne).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "威廉",
          "tr": "Willem",
          "note": "Prévôt de Byrgenwerth, sage du regard (Bloodborne, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "劳伦斯",
          "tr": "Laurence",
          "note": "Premier vicaire de l'Église, fondateur zélé (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "马克",
          "tr": "Mark",
          "note": "Contact de l'Église du Remède, informateur (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "加斯科因",
          "tr": "Gascoigne",
          "note": "Chasseur vétéran de Yharnam, père de famille (Bloodborne).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "亨利克",
          "tr": "Henryk",
          "note": "Vieux chasseur de Yharnam, vétéran paternel (Bloodborne, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "艾思娜",
          "tr": "Eithné",
          "note": "Reine des dryades de Brokilon (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维瑟米尔",
          "tr": "Vesemir",
          "note": "Vieux maître de l'École du Loup à Kaer Morhen (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "蜘蛛罗姆",
          "tr": "Rom",
          "note": "Rom, l'Araignée stupide, Grand Divin (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "贝利撒留·考尔",
          "tr": "Belisarius Cawl",
          "note": "Archimagos technoprêtre de Mars, millénaire (Warhammer 40K).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "拉瑞曼",
          "tr": "Larraman",
          "note": "Organe des Space Marines, coagulation foudroyante (Warhammer 40K).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维拉",
          "tr": "Olivia",
          "note": "Fragment du prénom d'Olivia, l'aînée de Gascoigne (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "杰洛特",
          "tr": "Geralt de Rivia",
          "note": "Sorceleur légendaire, le Loup Blanc de Rivia (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "苇名一心",
          "tr": "Isshin Ashina",
          "note": "Saint de l'Épée d'Ashina, grand-père de Genichiro (Sekiro, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "維多利亞",
          "tr": "Victoria",
          "note": "Fille cadette jumelle de Gascoigne, ruban rouge (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "奧維利亞",
          "tr": "Olivia",
          "note": "Fille aînée jumelle de Gascoigne, ruban blanc (roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "維奧拉",
          "tr": "Viola",
          "note": "Épouse de Gascoigne, mère de famille de Yharnam (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "奧利維拉",
          "tr": "Olivia",
          "note": "Fille aînée jumelle de Gascoigne, ruban blanc (roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "藍恩叔叔",
          "tr": "Oncle Lann",
          "note": "Lann appelé oncle par les enfants du récit (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "維瑟米爾",
          "tr": "Vesemir",
          "note": "Vieux maître de l'École du Loup à Kaer Morhen (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "人偶",
          "tr": "Poupée",
          "note": "Gardienne du Rêve, soigne le chasseur (Bloodborne).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "媽媽",
          "tr": "Maman",
          "note": "La mère, adresse enfantine du récit (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "學者學徒",
          "tr": "Apprentie Érudite",
          "note": "Étudiante de Byrgenwerth, chercheuse en sang (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "學者",
          "tr": "Érudite",
          "note": "Chercheuse de Byrgenwerth, étudiante du sang (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "聖歌團",
          "tr": "Chœur",
          "note": "Faction savante de l'Église du Remède (Bloodborne).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "拜倫維斯",
          "tr": "Byrgenwerth",
          "note": "Académie d'occultisme au bord du lac (Bloodborne).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "尼維爾",
          "tr": "Neville",
          "note": "Propriétaire du souvenir, apothicaire au temps des Primaris (Warhammer 40K, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "多米尼烏斯·貝利撒留·考爾",
          "tr": "Dominus Belisarius Cawl",
          "note": "Archimagos technoprêtre de Mars, génie millénaire (Warhammer 40K).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "傑洛特",
          "tr": "Geralt",
          "note": "Sorceleur légendaire, le Loup Blanc (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "天使",
          "tr": "Ange",
          "note": "Motif du récit : statue ailée de l'Église (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "賢者",
          "tr": "Sages",
          "note": "Sages elfes du savoir, Aen Saevherne (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "聖女",
          "tr": "Sainte",
          "note": "Sainte de l'Église du Remède, soigneuse du sang (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "阿爾弗雷德",
          "tr": "Alfred",
          "note": "Exécuteur zélé, pourchasseur des Vilsangs (Bloodborne, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "葦名一心",
          "tr": "Isshin Ashina",
          "note": "Saint de l'Épée d'Ashina, grand-père de Genichiro (Sekiro, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "勞倫斯",
          "tr": "Laurence",
          "note": "Premier vicaire de l'Église, fondateur zélé (Bloodborne, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "馬克",
          "tr": "Mark",
          "note": "Contact de l'Église du Remède, informateur (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "紅袍巫婆",
          "tr": "Sorcière en robe rouge",
          "note": "Arianna, courtisane réfugiée à la chapelle (Bloodborne, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "瘋狗",
          "tr": "Chien enragé",
          "note": "Faux nom : chien enragé du récit, bête (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "塞勒斯·赫美爾法特",
          "tr": "Cyrus Hemmelfart",
          "note": "Hiérarque du culte du Feu Éternel (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "脆果",
          "tr": "Décisif",
          "note": "Faux nom : fragment de l'adjectif décisif (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "池",
          "tr": "Étang",
          "note": "Faux nom : l'étang, étendue d'eau du récit (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "貝利撒留·考爾",
          "tr": "Belisarius Cawl",
          "note": "Archimagos technoprêtre de Mars, millénaire (Warhammer 40K).",
          "verdict": "garder",
          "gender": "Male"
        }
      ]
    },
    {
      "id": "bloc7",
      "corrige": true,
      "title": "Bloc 7 · Vol 7 : Retour Witcher : les Monts Amell et Dettlaff",
      "capture": "328 fiches (225 terms + 103 personnages). Verdicts : 147 corriger / 181 garder.",
      "observations": [
        "notes-bloc-07.py  -  vol 7 Witcher : les Monts Amell et Dettlaff (ch408-475) (16/11/2026)",
        "Canon FR vérifié : Vissegerd (maréchal cintranien), Haxo, Alzur, Arnaghad (fondateur Ours),",
        "Roegner, Tissaia, Temeria/Redania/Kaedwen/Verden/Lyrie/Kovir/Cidaris/Nazair/Ebbing/Skellige,",
        "noyeur, cobold, gobelin, fée (citation du Sang des elfes), palais Gastang, bruxa, Culte du Grand Soleil.",
        "Faux noms démasqués : 窩冬 (verbe hiverner), 棉花 (ouate), 菲 (idiome pas donné bon marché),",
        "精華 (quintessence), 忍耐 (endurance), 律法 (la Loi ancestrale), 黃金 (l'or), 賽爾 (fragment Nazair)."
      ],
      "terms": [
        {
          "raw": "白狼",
          "tr": "Loup blanc",
          "note": "Surnom de Geralt, le Loup Blanc (The Witcher).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "红色突变诱发物",
          "tr": "Mutagène rouge",
          "note": "Réactif d'alchimie mutant, teinte rouge (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "突变配方",
          "tr": "Formule de mutation",
          "note": "Recette alchimique des mutations de sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "恶灵油",
          "tr": "Huile contre les spectres",
          "note": "Huile de sorceleur contre les spectres (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "内力",
          "tr": "Énergie Interne",
          "note": "Énergie interne des arts martiaux du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "鸬鹚诅咒",
          "tr": "Malédiction du Cormoran",
          "note": "Malédiction du récit liée au cormoran (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "大宗师",
          "tr": "Grand Maître",
          "note": "Rang d'artisanat supérieur, grand maître (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "黑血",
          "tr": "Sang Noir",
          "note": "Potion de sorceleur, le Sang noir (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "精神防御备案",
          "tr": "Protocole de Défense Mentale",
          "note": "Procédure mentale de protection du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "荣誉",
          "tr": "Honneur",
          "note": "Vertu chevaleresque, l'honneur du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "凯尔莫罕要塞",
          "tr": "Forteresse de Kaer Morhen",
          "note": "Donjon des sorceleurs du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狼派",
          "tr": "École du Loup",
          "note": "Confrérie sorceleuse du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "太阳教",
          "tr": "Culte du Grand Soleil",
          "note": "Religion d'état de Nilfgaard, le Grand Soleil (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "野法师",
          "tr": "Magicien Sauvage",
          "note": "Mage autodidacte du récit, hors école (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "史凯利杰护卫",
          "tr": "Garde de Skellige",
          "note": "Soldat des îles de Skellige, garde (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "强化白蜂蜜",
          "tr": "Miel blanc fortifié",
          "note": "Potion purifiant la toxicité, miel blanc (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "蒂沙雅大师",
          "tr": "Maîtresse Tissaia",
          "note": "Rectrice d'Aretuza, mage émérite (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "狮鹫",
          "tr": "Griffon",
          "note": "Monstre volant à serres, le griffon (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "史凯利杰群岛",
          "tr": "Îles de Skellige",
          "note": "Archipel du nord, les îles Skellige (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "白蜂蜜药剂",
          "tr": "Miel blanc",
          "note": "Potion purifiant la toxicité, miel blanc (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "怒击下劈",
          "tr": "Frappe plongeante de rage",
          "note": "Technique du récit, taille furieuse descendante (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熟练度灌输",
          "tr": "Perfusion de compétence",
          "note": "Transfert de maîtrise du récit, apprentissage (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "医师",
          "tr": "Docteur",
          "note": "Praticien soigneur du récit, médecin (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "棉甲外罩",
          "tr": "Gambison",
          "note": "Armure rembourrée de ouate, le gambison (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法护符",
          "tr": "amulette magique",
          "note": "Talisman protecteur enchanté du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熊学派银剑",
          "tr": "Épée en argent de l'École de l'Ours",
          "note": "Lame d'argent du sorceleur ours (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "水鬼右耳",
          "tr": "Oreille droite de Noyeur",
          "note": "Trophée de chasse, oreille de noyeur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎魔人大师",
          "tr": "Maître sorceleur",
          "note": "Rang supérieur des chasseurs mutants (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "音乐审美",
          "tr": "Esthétique musicale",
          "note": "Goût artistique du récit, jugement musical (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "狮鹫兽",
          "tr": "Griffon",
          "note": "Monstre volant à serres, le griffon (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "泰莫利亚剑盾兵",
          "tr": "Soldat témérien à l'épée et au bouclier",
          "note": "Infanterie temerienne, épée et bouclier (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "钢剑",
          "tr": "Épée en acier",
          "note": "Épée d'acier du sorceleur, humains (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎魔人的学派护甲",
          "tr": "Équipement d'École de Sorceleur",
          "note": "Armure d'école de sorceleur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "麻风病人",
          "tr": "Lépreux",
          "note": "Malade de la lèpre, isolé du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "威伦长剑",
          "tr": "Longue épée de Velen",
          "note": "Lame du récit forgée à Velen, longue épée (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "意外之子",
          "tr": "Enfant surprise",
          "note": "Enfant réclamé par la Loi de la Surprise (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法阵",
          "tr": "Cercle magique",
          "note": "Figure rituelle de conjuration magique (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "忍耐",
          "tr": "Endurance",
          "note": "Faux nom : patience des mages, vertu d'attente (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "意外律",
          "tr": "Loi de la surprise",
          "note": "Usage ancien scellant un destin, la Surprise (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "律法",
          "tr": "Loi",
          "note": "La loi ancestrale, la Loi de la Surprise (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "黄金",
          "tr": "Or",
          "note": "Métal précieux du récit, l'or pur (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "辛特拉雌狮",
          "tr": "Lionne de Cintra",
          "note": "Surnom de Calanthe, la Lionne de Cintra (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "食尸鬼",
          "tr": "Goule",
          "note": "Charognard des cryptes, la goule (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "鬼魂",
          "tr": "Spectre",
          "note": "Revenant immatériel du récit, fantôme (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "护腕",
          "tr": "Brassards",
          "note": "Protection des poignets, pièce d'armure (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "黑麦伏特加",
          "tr": "Vodka de seigle",
          "note": "Eau-de-vie de grains de seigle du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "学派套装",
          "tr": "Ensemble d'école",
          "note": "Équipement complet d'une école de sorceleur (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "孽鬼",
          "tr": "Nekker",
          "note": "Créature des marais, le nekker (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "行省人",
          "tr": "Les gens de la province",
          "note": "Habitants de la province nilfgaardienne (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "巫术",
          "tr": "Sorcellerie",
          "note": "Pratiques magiques rituelles, sorcellerie (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "夜间妖灵",
          "tr": "spectre nocturne",
          "note": "Spectre rôdant après le crépuscule (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "温格堡",
          "tr": "Vengerberg",
          "note": "Cité natale de Yennefer, en Aedirn (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "矮铁墩子",
          "tr": "Enclumes de fer",
          "note": "Surnom des nains lourdement cuirassés du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "攻城器械",
          "tr": "Machines de siège",
          "note": "Engins de guerre assiégeant les places (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "狮鹫银剑",
          "tr": "Épée d'argent du Griffon",
          "note": "Lame d'argent de l'École du Griffon (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "夜之屋",
          "tr": "Maison de la nuit",
          "note": "Lieu du récit, la Maison de la Nuit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "日间妖灵",
          "tr": "spectre diurne",
          "note": "Spectre rôdant en plein jour (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "锁甲",
          "tr": "Cotte de mailles",
          "note": "Armure d'anneaux de fer entrelacés (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "那赛尔",
          "tr": "Nazair",
          "note": "Province nilfgaardienne des montagnes (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "艾宾",
          "tr": "Ebbing",
          "note": "Province nilfgaardienne méridionale (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "尼弗迦德人",
          "tr": "Nilfgaardien",
          "note": "Habitant de l'empire du Nilfgaard (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "高等吸血鬼",
          "tr": "Vampire supérieur",
          "note": "Vampire hors norme, espèce supérieure (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "阿梅尔山脉",
          "tr": "Montagnes Amell",
          "note": "Massif méridional, les monts Amell (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "史凯利杰",
          "tr": "Skellige",
          "note": "Archipel du nord, les îles Skellige (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "银鹭",
          "tr": "Le Héron Argenté (Taverne)",
          "note": "Taverne-étape du récit, le Héron Argenté (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "索登",
          "tr": "Sodden",
          "note": "Région du sud du Continent, le Sodden (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "莱里亚",
          "tr": "Lyrie",
          "note": "Royaume de la reine Meve, la Lyrie (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "雅鲁加河",
          "tr": "Fleuve Yaruga",
          "note": "Grand fleuve frontalier du sud (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "瓦雷利亚钢商会",
          "tr": "Guilde marchande d'acier valyrien",
          "note": "Guilde travaillant l'acier valyrien du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "剣聖",
          "tr": "Saint de l'épée",
          "note": "Maître bushi accompli, saint de l'épée (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "精华",
          "tr": "Essence",
          "note": "Faux nom : le meilleur, la quintessence d'un rituel (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎魔人感知",
          "tr": "Sens de sorceleur",
          "note": "Perception aiguë du sorceleur mutant (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "希达里斯",
          "tr": "Cidaris",
          "note": "Royaume marchand de Cidaris (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "奥森福特",
          "tr": "Oxenfurt",
          "note": "Cité universitaire de Redanie, Oxenfurt (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "科德温",
          "tr": "Kaedwen",
          "note": "Royaume du nord-est, le Kaedwen (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "前立",
          "tr": "Maedate",
          "note": "Ornement frontal du casque japonais (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "大祭司",
          "tr": "Grand Prêtre",
          "note": "Chef du culte du Soleil, titre impérial (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "辛特拉的蓝恩",
          "tr": "Lann de Cintra",
          "note": "Sorceleur de l'École de l'Ours, héros du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熊学派猎魔人",
          "tr": "Sorceleur de l'École de l'Ours",
          "note": "Chasseur mutant de la confrérie ours (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阻魔金镣铐",
          "tr": "Manilles en dimeritium",
          "note": "Entraves supprimant les pouvoirs magiques (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "水晶培养实验室",
          "tr": "Laboratoire de culture du cristal",
          "note": "Salle de recherche du récit, culture cristalline (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "密探",
          "tr": "Agent secret",
          "note": "Espion du récit, agent secret du royaume (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "克朗",
          "tr": "Couronnes",
          "note": "Monnaie du Continent, les couronnes (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "杜恩·卡纳尔",
          "tr": "Duén Canell",
          "note": "Cité des dryades au cœur de Brokilon (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "棉甲",
          "tr": "Gambison",
          "note": "Armure rembourrée de ouate, le gambison (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "大法师",
          "tr": "Archimage",
          "note": "Mage de plus haut rang, archimage (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎魔人的感官",
          "tr": "Sens de sorceleur",
          "note": "Perception aiguë du sorceleur mutant (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "瓦雷利亚钢剑",
          "tr": "Épée en acier valyrien",
          "note": "Lame d'acier valyrien du récit, arme rare (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "弧形海岸公国",
          "tr": "Principauté de la Côte d'Arc",
          "note": "Principauté du récit, la Côte d'Arc (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "阻魔金",
          "tr": "Dimeritium",
          "note": "Métal supprimant la magie, dimeritium (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "白焰",
          "tr": "Flamme Blanche",
          "note": "Surnom d'Emhyr, la Flamme Blanche (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "宿舍",
          "tr": "Dortoir",
          "note": "Logement collectif de l'école du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "高等甲胄",
          "tr": "Armure supérieure",
          "note": "Armure de haut rang du récit, protection (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "加斯唐宫",
          "tr": "Palais Gastang",
          "note": "Siège du Chapitre des mages au sommet d'Aretuza (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "水晶培养技术",
          "tr": "Technologie de culture des cristaux",
          "note": "Savoir-faire du récit, culture cristalline (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "女夜魔",
          "tr": "Succube",
          "note": "Démone séductrice des songes (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "天赋与技艺协会",
          "tr": "Chapitre du Don et de l'Art",
          "note": "Organisation des mages du récit, le Don (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "小渔村",
          "tr": "Hameau de Pêche",
          "note": "Village de pêcheurs du récit, petit port (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "炼金原料",
          "tr": "Ingrédients d'alchimie",
          "note": "Composants des préparations alchimiques (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "白蜂蜜",
          "tr": "Miel blanc",
          "note": "Potion purifiant la toxicité, miel blanc (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阻魔金武器",
          "tr": "Arme en dimeritium",
          "note": "Arme anti-magique en dimeritium (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "尼弗迦德帝国",
          "tr": "Empire nilfgaardien",
          "note": "Empire du sud, le Nilfgaard (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "心灵感应",
          "tr": "Télépathie",
          "note": "Communication d'esprit à esprit, lien mental (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "千里镜",
          "tr": "Longue-vue",
          "note": "Optique d'observation lointaine du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "残物油",
          "tr": "Huile contre les vestiges",
          "note": "Huile de sorceleur contre les reliques (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "传送术",
          "tr": "Téléportation",
          "note": "Sort de déplacement instantané du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "银剑",
          "tr": "Épée d'argent",
          "note": "Lame d'argent du sorceleur, monstres (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "弩箭",
          "tr": "Carreau d'arbalète",
          "note": "Projectile tiré par l'arbalète du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "天灾",
          "tr": "Calamité",
          "note": "Fléau dévastateur du récit, calamité (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "咆哮熊头挂坠",
          "tr": "Pendentif tête d'ours rugissant",
          "note": "Bijou de l'École de l'Ours du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "马哈坎山脉",
          "tr": "Montagnes Mahakam",
          "note": "Massif natal des nains, le Mahakam (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "金塔之城",
          "tr": "Ville aux tours dorées",
          "note": "Capitale de Nilfgaard, la ville dorée (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "吸血妖鸟",
          "tr": "Bruxa",
          "note": "Vampire féminin strident, la bruxa (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "特质口粮",
          "tr": "Ration spéciale",
          "note": "Vivres particuliers du récit, ration (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "辛特拉",
          "tr": "Cintra",
          "note": "Royaume lion de la côte, Cintra (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "滑翔蜥蜴皮",
          "tr": "Cuir de Lézard Glissant",
          "note": "Matériau du récit, cuir de lézard volant (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "银鹭酒馆",
          "tr": "Taverne du Héron Argenté",
          "note": "Taverne-étape du récit, le Héron Argenté (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "水晶培养",
          "tr": "Culture du cristal",
          "note": "Technique du récit, culture cristalline (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "学派装备",
          "tr": "Équipement d'école",
          "note": "Équipement complet d'une école de sorceleur (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "宗师级甲胄",
          "tr": "Armure de grand maître",
          "note": "Armure de rang grand maître (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猫学派",
          "tr": "École du Chat",
          "note": "Confrérie sorceleuse féline (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "狮鹫学派",
          "tr": "École du Griffon",
          "note": "Confrérie sorceleuse du Griffon (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狼学派",
          "tr": "École du Loup",
          "note": "Confrérie sorceleuse du Loup (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "凯尔莫罕",
          "tr": "Kaer Morhen",
          "note": "Donjon des sorceleurs du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "矮人宗师",
          "tr": "Maître artisan nain",
          "note": "Forgeron nain de haut rang du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "锁子甲",
          "tr": "Cotte de mailles",
          "note": "Armure d'anneaux de fer entrelacés (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "手半剑",
          "tr": "Épée à main et demi",
          "note": "Épée bâtarde maniée à une main et demi (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "空间拓展包",
          "tr": "Sacoche dimensionnelle",
          "note": "Contenant magique démesuré du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "水晶培养项目",
          "tr": "Projet de culture du cristal",
          "note": "Programme du récit, culture cristalline (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "瓦雷利亚钢工坊",
          "tr": "Atelier d'acier valyrien",
          "note": "Forge du récit travaillant l'acier valyrien (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "熊学派铠甲",
          "tr": "Armure de l'École de l'Ours",
          "note": "Armure sorceleuse de la confrérie ours (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "沼泽巫婆",
          "tr": "Sorcière des marais",
          "note": "Créature hags du récit, marécages (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "水鬼",
          "tr": "Noyeur",
          "note": "Noyé rôdeur des berges, le noyeur (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "德鲁伊",
          "tr": "Druide",
          "note": "Prêtre de la nature, druide du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎魔人套装",
          "tr": "Ensemble de sorceleur",
          "note": "Attirail complet du sorceleur, tenue (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "剑圣",
          "tr": "Saint de l'épée",
          "note": "Maître accompli du sabre, saint de l'épée (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "尼弗迦德",
          "tr": "Nilfgaard",
          "note": "Empire du sud, le Nilfgaard (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "卡尔·莫罕",
          "tr": "Kaer Morhen",
          "note": "Donjon des sorceleurs du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "精灵语",
          "tr": "Langue elfique",
          "note": "Parler des elfes, la langue ancienne (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "索登三重蜜酒",
          "tr": "Hydromel triple de Sodden",
          "note": "Breuvage du récit, hydromel triple (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "海恩堡",
          "tr": "Heinnborg",
          "note": "Cité naine des monts Amell, aînée (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "杜恩·卡納爾",
          "tr": "Duén Canell",
          "note": "Cité des dryades au cœur de Brokilon (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "獵魔人感知",
          "tr": "Sens de sorceleur",
          "note": "Perception aiguë du sorceleur mutant (The Witcher).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "無心流·縮地",
          "tr": "Style sans cœur : Shukuchi",
          "note": "Art du style sans cœur, déplacement instantané (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "瓦雷利亞鋼劍",
          "tr": "Épée d'acier valyrien",
          "note": "Lame d'acier valyrien du récit, arme rare (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "尼弗迦德帝國",
          "tr": "Empire de Nilfgaard",
          "note": "Empire du sud, le Nilfgaard (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "瑞達尼亞",
          "tr": "Redania",
          "note": "Royaume du nord, la Redania de Vizimir (The Witcher).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "泰莫利亞",
          "tr": "Temeria",
          "note": "Royaume de Foltest, la Temeria (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "黑鐵王座",
          "tr": "Trône de fer noir",
          "note": "Trône du récit, siège de fer noir (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "哈維爾劍",
          "tr": "Épée de Havel",
          "note": "Plan d'épée du récit, lame enflammante (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "阿梅爾山脈",
          "tr": "Montagnes Amell",
          "note": "Massif méridional, les monts Amell (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "西奧杜拉隘口",
          "tr": "Col de Theodora",
          "note": "Passage montagnard du récit, col escarpé (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "高貢山",
          "tr": "Mont Gagon",
          "note": "Montagne du récit, le mont Gagon (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "希達利斯",
          "tr": "Cidaris",
          "note": "Royaume marchand de Cidaris (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "史凱利傑",
          "tr": "Skellige",
          "note": "Archipel du nord, les îles Skellige (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "奧森福特大學",
          "tr": "Université d'Oxenfurt",
          "note": "Haute école de la cité d'Oxenfurt (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "高階吸血鬼",
          "tr": "Vampire supérieur",
          "note": "Vampire hors norme, espèce supérieure (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "狼學派",
          "tr": "École du Loup",
          "note": "Confrérie sorceleuse du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "獅鷲學派",
          "tr": "École du Griffon",
          "note": "Confrérie sorceleuse du Griffon (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "海恩卡威赫城堡",
          "tr": "Forteresse de Haern Caduch",
          "note": "Donjon de l'École de l'Ours dans les monts Amell (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "狸怪",
          "tr": "Grotesque",
          "note": "Créature infestant les collines de Sodden, citation (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "狗頭人",
          "tr": "Cobold",
          "note": "Créature mineure des collines, le cobold (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "小矮妖",
          "tr": "Gobelin",
          "note": "Créature mineure des collines, le gobelin (The Witcher).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "妖精",
          "tr": "Fée",
          "note": "Petit peuple féerique enlevant les enfants (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "天賦與技藝協會",
          "tr": "Chapitre du Don et de l'Art",
          "note": "Organisation des mages du récit, le Don (roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "大法師",
          "tr": "Archimage",
          "note": "Mage de plus haut rang, archimage (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "千裡鏡",
          "tr": "Longue-vue",
          "note": "Optique d'observation lointaine du récit (roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "水晶培養項目",
          "tr": "Projet de culture du cristal",
          "note": "Programme du récit, culture cristalline (roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "加斯唐宮",
          "tr": "Palais Gastang",
          "note": "Siège du Chapitre des mages au sommet d'Aretuza (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "齊瓦氏族",
          "tr": "Clan Ziva",
          "note": "Clan nain du récit, la lignée des Ziva (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "凱爾莫罕",
          "tr": "Kaer Morhen",
          "note": "Donjon des sorceleurs du Loup (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "獅鷲",
          "tr": "Griffon",
          "note": "Monstre volant à serres, le griffon (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "突變誘發物",
          "tr": "Inducteur de mutation",
          "note": "Réactif déclenchant les mutations (The Witcher, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "雌特怪",
          "tr": "Striga",
          "note": "Monstre puissant du bestiaire du récit (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "宗師級鐵匠",
          "tr": "Forgeron grand maître",
          "note": "Artisan forgeron de haut rang, maître (roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "德魯伊",
          "tr": "Druide",
          "note": "Prêtre de la nature, druide du récit (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "科德溫",
          "tr": "Kaedwen",
          "note": "Royaume du nord-est, le Kaedwen (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "咆哮熊頭掛墜",
          "tr": "Pendentif tête d'ours rugissant",
          "note": "Bijou de l'École de l'Ours du récit (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "獅鷲獸",
          "tr": "Griffon",
          "note": "Monstre volant à serres, le griffon (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "日間妖靈",
          "tr": "Spectre diurne",
          "note": "Spectre rôdant en plein jour (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "沼澤巫婆",
          "tr": "Sorcière des marais",
          "note": "Créature hags du récit, marécages (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "講師",
          "tr": "Instructeur",
          "note": "Enseignant du récit, instructeur (roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "吸血妖鳥",
          "tr": "Bruxa",
          "note": "Vampire féminin strident, la bruxa (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "食屍鬼",
          "tr": "Goule",
          "note": "Charognard des cryptes, la goule (The Witcher).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "奧森福特",
          "tr": "Oxenfurt",
          "note": "Cité universitaire de Redanie, Oxenfurt (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "施法者",
          "tr": "Jeteur de sorts",
          "note": "Praticien de la magie, jeteur de sorts (roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "北方諸國",
          "tr": "Royaumes du Nord",
          "note": "Alliance des royaumes du Nord (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "溫格堡",
          "tr": "Vengerberg",
          "note": "Cité natale de Yennefer, en Aedirn (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "瑞達尼",
          "tr": "Redania",
          "note": "Royaume du nord, la Redania de Vizimir (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "阿爾巴河",
          "tr": "Fleuve Alba",
          "note": "Fleuve de Nilfgaard, l'Alba (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "艾賓",
          "tr": "Ebbing",
          "note": "Province nilfgaardienne méridionale (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "馬哈坎山脈",
          "tr": "Montagnes Mahakam",
          "note": "Massif natal des nains, le Mahakam (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "鎖子甲",
          "tr": "Cotte de mailles",
          "note": "Armure d'anneaux de fer entrelacés (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "空間拓展包",
          "tr": "Sacoche dimensionnelle",
          "note": "Contenant magique démesuré du récit (roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "史凱利傑群島",
          "tr": "Archipel de Skellige",
          "note": "Archipel du nord, les îles Skellige (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "千里鏡",
          "tr": "Longue-vue magique",
          "note": "Optique d'observation lointaine du récit (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "精靈遺跡",
          "tr": "Ruines Elfiques",
          "note": "Vestiges anciens du peuple elfe du récit (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "心靈感應",
          "tr": "Télépathie",
          "note": "Communication d'esprit à esprit, lien mental (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "傳送術",
          "tr": "Téléportation",
          "note": "Sort de déplacement instantané du récit (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "劍聖",
          "tr": "Saint de l'Épée",
          "note": "Maître accompli du sabre, saint de l'épée (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "希達裡斯",
          "tr": "Cidaris",
          "note": "Royaume marchand de Cidaris (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "柯維爾",
          "tr": "Kovir",
          "note": "Royaume marchand du nord, Kovir (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "那賽爾",
          "tr": "Nazair",
          "note": "Province nilfgaardienne des montagnes (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "星際戰士強化手術",
          "tr": "Chirurgie de Space Marine",
          "note": "Opération de greffons des Space Marines (Warhammer 40K).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "商人工會",
          "tr": "Guilde des Marchands",
          "note": "Corporation marchande du récit, guilde (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "伯爵",
          "tr": "Comte",
          "note": "Titre nobiliaire du récit, comte (roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "萊裡亞",
          "tr": "Lyrie",
          "note": "Royaume de la reine Meve, la Lyrie (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "賽爾",
          "tr": "Nazair",
          "note": "Fragment de Nazair, province nilfgaardienne (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "雅魯加河",
          "tr": "Fleuve Yaruga",
          "note": "Grand fleuve frontalier du sud (The Witcher).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "怨靈",
          "tr": "Esprit vengeur",
          "note": "Revenant rancunier du récit, mort furieux (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "史凱利格群島",
          "tr": "Îles Skellige",
          "note": "Archipel du nord, les îles Skellige (The Witcher).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "冰霜巨人",
          "tr": "Géants de Glace",
          "note": "Géants des glaces du récit, colosses (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "群島",
          "tr": "Archipel",
          "note": "Groupe d'îles du récit, archipel (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "史凱利格",
          "tr": "Skellige",
          "note": "Archipel du nord, les îles Skellige (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "攝政王",
          "tr": "Régent",
          "note": "Régent du royaume du récit, gouverneur (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "維登",
          "tr": "Verden",
          "note": "Royaume vassal du sud, Verden (The Witcher).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "史凱利格人",
          "tr": "Skelligiens",
          "note": "Habitants des îles Skellige (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "生化器官",
          "tr": "Organes biochimiques",
          "note": "Greffons biologiques du récit (Warhammer 40K, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "伏特加",
          "tr": "Vodka",
          "note": "Eau-de-vie de grains du récit, vodka (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "城市衛隊",
          "tr": "Garde urbaine",
          "note": "Milice de la ville du récit, gardiens (roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "殘物油",
          "tr": "Huile contre les vestiges",
          "note": "Huile de sorceleur contre les reliques (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "熊學派套裝",
          "tr": "Ensemble de l'École de l'Ours",
          "note": "Équipement complet de la confrérie ours (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "冶煉爐",
          "tr": "Four de fusion",
          "note": "Fourneau de fonte des métaux du récit (roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "屍鬼",
          "tr": "Spectres",
          "note": "Morts revenus du récit, spectres (roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "學派鎧甲",
          "tr": "Armure d'école",
          "note": "Armure d'école de sorceleur du récit (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "女王",
          "tr": "Reine",
          "note": "Titre royal du récit, la reine Calanthe (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "皇帝",
          "tr": "Empereur",
          "note": "L'empereur de Nilfgaard, titre du récit (The Witcher, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "布罗尼伯",
          "tr": "Duc Bronibor",
          "note": "Duc du récit, commandant de légion (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "公主",
          "tr": "Princesse",
          "note": "Titre royal du récit, la princesse (roman).",
          "verdict": "garder",
          "cat": "title"
        }
      ],
      "characters": [
        {
          "raw": "利维亚的杰洛特",
          "tr": "Geralt de Rivia",
          "note": "Sorceleur légendaire, le Loup Blanc de Rivia (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "狸",
          "tr": "Grotesque",
          "note": "Fragment de la citation, créature de Sodden (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "希瑞",
          "tr": "Ciri",
          "note": "Cirilla de Cintra, l'Enfant Surprise (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "利威亚的杰洛特",
          "tr": "Geralt de Rivia",
          "note": "Sorceleur légendaire, le Loup Blanc de Rivia (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "小熊崽子",
          "tr": "Petit Ourson",
          "note": "Surnom enfantin de Lann, sorceleur de l'Ours (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "布兰",
          "tr": "Bran",
          "note": "Roi de Skellige, frère d'Eist Tuirseach (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维登",
          "tr": "Verden",
          "note": "Royaume vassal du sud, Verden (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "文斯拉夫",
          "tr": "Venzlav",
          "note": "Roi de Verden, monarque du sud (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "维雷拉德",
          "tr": "Velerad",
          "note": "Castellan de Vizima, conseiller de Foltest (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "爱普·达西",
          "tr": "aep Darcy",
          "note": "Patronyme nilfgaardien, la famille aep Darcy (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "赛尔",
          "tr": "Nazair",
          "note": "Fragment de Nazair, province nilfgaardienne (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "库霍恩",
          "tr": "Coehoorn",
          "note": "Maréchal nilfgaardien, Menno Coehoorn (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "达西",
          "tr": "aep Darcy",
          "note": "Patronyme nilfgaardien, la famille aep Darcy (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "锡安凡里尼",
          "tr": "Zion Fanellini",
          "note": "Personnage du récit, notable d'affaires (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "契拉克",
          "tr": "Czirak",
          "note": "Chambellan impérial de Nilfgaard, intendant (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "瓦提尔",
          "tr": "Vattier",
          "note": "Espion en chef de l'empereur, Vattier (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "契拉克（宫廷总管）",
          "tr": "Czirak (Chambellan Impérial)",
          "note": "Chambellan impérial de Nilfgaard, intendant (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "瓦提尔·德·李道克斯",
          "tr": "Vattier de Rideaux",
          "note": "Espion en chef de l'empereur, Vattier de Rideaux (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "艾维尔",
          "tr": "Ervyll",
          "note": "Roi de Verden, souverain débauché (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "艾瑞图萨院长",
          "tr": "Le doyen d'Aretuza",
          "note": "Direction de l'académie d'Aretuza, titre (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "加斯唐",
          "tr": "Gastang",
          "note": "Siège du Chapitre des mages, à Aretuza (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "温格堡的叶奈法",
          "tr": "Yennefer de Vengerberg",
          "note": "Mage de Vengerberg, mère adoptive de Ciri (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "阿达尔·爱普·达西",
          "tr": "Adal aep Darcy",
          "note": "Duc nilfgaardien vaniteux du récit (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "柯维尔",
          "tr": "Kovir",
          "note": "Royaume marchand du nord, Kovir (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维赛基德",
          "tr": "Vissegerd",
          "note": "Maréchal cintranien, serviteur de Calanthe (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "恩希尔",
          "tr": "Emhyr",
          "note": "Empereur de Nilfgaard, la Flamme Blanche (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "亨赛特",
          "tr": "Henselt",
          "note": "Roi de Kaedwen, monarque cupide (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "伊斯特·图尔塞克",
          "tr": "Eist Tuirseach",
          "note": "Roi de Skellige, époux de Calanthe (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "帕薇塔",
          "tr": "Pavetta",
          "note": "Fille de Calanthe, mère de Ciri, princesse (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "卡兰瑟",
          "tr": "Calanthe",
          "note": "Reine lionne de Cintra, grand-mère de Ciri (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "泰莫利亚",
          "tr": "Temeria",
          "note": "Royaume de Foltest, la Temeria (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "瑞达尼亚",
          "tr": "Redania",
          "note": "Royaume du nord, la Redania de Vizimir (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "阿尔祖",
          "tr": "Alzur",
          "note": "Mage légendaire du passé, Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "阿纳哈德",
          "tr": "Arnaghad",
          "note": "Fondateur de l'École de l'Ours, sorceleur (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "剑术大师",
          "tr": "Maître d'escrime",
          "note": "Surnom du maître d'armes du récit, enseignant (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "棉花",
          "tr": "Coton",
          "note": "Faux nom : ouate de l'armure rembourrée (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "菲丽芭",
          "tr": "Philippa Eilhart",
          "note": "Mage conseillère, dame de Montecalverno (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "门诺·库霍恩",
          "tr": "Menno Coehoorn",
          "note": "Maréchal nilfgaardien de la légion (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "雷吉斯",
          "tr": "Regis",
          "note": "Vampire supérieur compagnon de Geralt (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "伦斯·齐瓦",
          "tr": "Lunce Ziva",
          "note": "Chef nain du clan Ziva, commandant (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "维兹米尔",
          "tr": "Vizimir II",
          "note": "Roi de Redania, Vizimir le Justicier (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "维兹米尔王",
          "tr": "Vizimir II de Redania",
          "note": "Roi de Redania, Vizimir le Justicier (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "德马维",
          "tr": "Demawend",
          "note": "Roi d'Aedirn, souverain du nord (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "哈克索",
          "tr": "Haxo",
          "note": "Chevalier intendant de la cour de Cintra (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "亚甸的德马维",
          "tr": "Demawend d'Aedirn",
          "note": "Roi d'Aedirn, souverain du nord (The Witcher).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "柯恩",
          "tr": "Coen",
          "note": "Sorceleur de Kaer Morhen, maître de Ciri (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "格德",
          "tr": "Gerd",
          "note": "Sorceleur de l'École de l'Ours du récit (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "菲利霞",
          "tr": "Felicia",
          "note": "Élève mage du récit, camarade d'étude (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "特莉丝",
          "tr": "Triss Merigold",
          "note": "Mage amie de Geralt, chevelure châtain (The Witcher).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "菲丽芭·艾哈特",
          "tr": "Philippa Eilhart",
          "note": "Mage conseillère, dame de Montecalverno (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "恩希尔·瓦·恩瑞斯",
          "tr": "Emhyr var Emreis",
          "note": "Empereur de Nilfgaard, la Flamme Blanche (The Witcher).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "希里",
          "tr": "Ciri",
          "note": "Cirilla de Cintra, l'Enfant Surprise (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "彭科",
          "tr": "Pengke",
          "note": "Chef de patrouille nain des Monts Amell, aux ordres des anciens (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "倫斯·齊瓦",
          "tr": "Lunce Ziva",
          "note": "Chef nain du clan Ziva, commandant (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "齊瓦",
          "tr": "Ziva",
          "note": "Clan nain du récit, la lignée des Ziva (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "羅格納",
          "tr": "Roegner",
          "note": "Roi de Cintra, époux de Calanthe, grand-père de Ciri (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "道奇",
          "tr": "Dodge",
          "note": "Garde de la porte du palais de Cintra (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "迪文",
          "tr": "Divon",
          "note": "Chef de l'escorte royale de Cintra, sous le maréchal Vissegerd (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "維賽基德",
          "tr": "Vissegerd",
          "note": "Maréchal cintranien, serviteur de Calanthe (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "辛特拉的雌獅",
          "tr": "La Lionne de Cintra",
          "note": "Surnom de Calanthe, la Lionne de Cintra (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "卡蘭瑟",
          "tr": "Calanthe",
          "note": "Reine lionne de Cintra, grand-mère de Ciri (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "利維亞的傑洛特",
          "tr": "Geralt de Rivia",
          "note": "Sorceleur légendaire, le Loup Blanc de Rivia (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "阿達爾·愛普·達西",
          "tr": "Adal aep Darcy",
          "note": "Duc nilfgaardien vaniteux du récit (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "阿達爾",
          "tr": "Adal",
          "note": "Duc nilfgaardien du récit, prénom court (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "圖爾塞克",
          "tr": "Tuirseach",
          "note": "Clan des rois de Skellige, les Tuirseach (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "狄拉夫",
          "tr": "Dettlaff",
          "note": "Vampire supérieur, la Bête de Beauclair (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "希裡",
          "tr": "Ciri",
          "note": "Cirilla de Cintra, l'Enfant Surprise (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "維雷拉德",
          "tr": "Velerad",
          "note": "Castellan de Vizima, conseiller de Foltest (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "艾維爾",
          "tr": "Ervyll",
          "note": "Roi de Verden, souverain débauché (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "門諾·庫霍恩",
          "tr": "Menno Coehoorn",
          "note": "Maréchal nilfgaardien de la légion (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "特莉絲",
          "tr": "Triss",
          "note": "Mage amie de Geralt, la chevelure châtain (The Witcher).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "維茲米爾",
          "tr": "Vizimir",
          "note": "Roi de Redania, Vizimir le Justicier (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "阿爾祖",
          "tr": "Alzur",
          "note": "Mage légendaire du passé, Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "吟遊詩人",
          "tr": "Le Barde",
          "note": "Jaskier, barde ami de Geralt (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "戴葛倫娜",
          "tr": "Deglenna",
          "note": "Mage de Kovir du récit, chercheur en cristaux (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "劍術大師",
          "tr": "Maître d'Escrime",
          "note": "Surnom du maître d'armes du récit, enseignant (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "窩冬",
          "tr": "Hiverner",
          "note": "Verbe du récit : se retrancher pour l'hiver (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "馬拉斯皮納",
          "tr": "Malaspina",
          "note": "Archimage célèbre du passé, éducateur (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "亨賽特",
          "tr": "Henselt",
          "note": "Roi de Kaedwen, monarque cupide (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "德馬維",
          "tr": "Demawend",
          "note": "Roi d'Aedirn, souverain du nord (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "菲",
          "tr": "Coûteux",
          "note": "Faux nom : fragment de l'expression pas donné bon marché (roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "菲麗芭",
          "tr": "Philippa",
          "note": "Mage conseillère, dame de Montecalverno (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "辛特拉的藍恩",
          "tr": "Lann de Cintra",
          "note": "Sorceleur de l'École de l'Ours, héros du récit (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "菲麗芭·艾哈特",
          "tr": "Philippa Eilhart",
          "note": "Mage conseillère, dame de Montecalverno (The Witcher).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "野豬國王",
          "tr": "Roi Sanglier",
          "note": "Surnom moqueur du roi Henselt de Kaedwen (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "恩希爾",
          "tr": "Emhyr",
          "note": "Empereur de Nilfgaard, la Flamme Blanche (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "庫霍恩",
          "tr": "Coehoorn",
          "note": "Fragment du nom du maréchal Coehoorn (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "瓦提爾·德·李道克斯",
          "tr": "Vattier de Rideaux",
          "note": "Espion en chef de l'empereur, Vattier de Rideaux (The Witcher).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "恩希爾·瓦·恩瑞斯",
          "tr": "Emhyr var Emreis",
          "note": "Empereur de Nilfgaard, la Flamme Blanche (The Witcher).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "祖母",
          "tr": "Grand-mère",
          "note": "Aïeule du récit, figure tutélaire (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "黃金",
          "tr": "Or",
          "note": "Faux nom : l'or, métal précieux du récit (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "專家",
          "tr": "L'Expert",
          "note": "Vocatif désignant Lann, chasseur professionnel (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "布蘭",
          "tr": "Bran",
          "note": "Roi de Skellige, frère d'Eist Tuirseach (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        }
      ]
    },
    {
      "id": "bloc8",
      "corrige": true,
      "title": "Bloc 8 · Vol 8 : Grèce antique : Képhalonie et la guerre du Péloponnèse (Assassin's Creed Odyssey)",
      "capture": "203 fiches (134 terms + 69 personnages). Verdicts : 99 corriger / 104 garder.",
      "observations": [
        "notes-bloc-08.py  -  vol 8 Assassin's Creed Odyssey : la Grèce antique (ch476-554) (16/11/2026)",
        "Canon FR vérifié (wiki AC FR) : Phoïbé, Porteuse d'aigle, Culte de Kosmos, Yeux de Kosmos",
        "(branche d'Elpenor), Abstergo, Lame cachée, Ordre des Anciens. Faux noms démasqués :",
        "松鼠/小貓/罪人 (comparaisons et fragments), 西裡斯 (fragment d'Osiris), 俘虜 英雄 (mots isolés),",
        "守夜人 (veilleurs spartiates, pas la Garde de Nuit), 北風 (Borée), 東之東 (vin Est Est de Toussaint)."
      ],
      "terms": [
        {
          "raw": "概念神",
          "tr": "Dieu Conceptuel",
          "note": "Divinité abstraite du récit, concept divinisé (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "东之东",
          "tr": "Est Est",
          "note": "Vin réputé de Toussaint, le Est Est (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "蝎尾狮",
          "tr": "Manticore",
          "note": "Créature hybride à dard, la manticore (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "雷电化身",
          "tr": "Incarnation de la Foudre",
          "note": "Forme d'énergie électrique divine du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "预言术",
          "tr": "Divination",
          "note": "Art de prédire l'avenir des dieux (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "劲力",
          "tr": "Force Interne",
          "note": "Énergie martiale interne du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "暗杀术",
          "tr": "Art de l'Assassinat",
          "note": "Techniques de la confrérie occulte (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "北风",
          "tr": "Vent du nord",
          "note": "Bombe alchimique de gel du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "英勇",
          "tr": "Bravoure",
          "note": "Vertu guerrière du récit, bravoure (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "炼金辅助模式",
          "tr": "Mode d'assistance d'alchimie",
          "note": "Fonction d'aide alchimique du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "坩埚",
          "tr": "Chaudron",
          "note": "Récipient de fonte alchimique, le chaudron (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "火焰力量",
          "tr": "Flamme de la Ruine",
          "note": "Feu légendaire de l'Entre-terre, ruine (Elden Ring, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "交界地",
          "tr": "Entre-terre",
          "note": "Monde central d'Elden Ring, l'Entre-terre (Elden Ring, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "刺客",
          "tr": "Assassin",
          "note": "Membre de la Confrérie des Assassins (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "圣殿骑士",
          "tr": "Templier",
          "note": "Membre de l'Ordre des Templiers (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "数据转传",
          "tr": "Transfert de données",
          "note": "Copie de données numériques du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "第一文明",
          "tr": "Première civilisation",
          "note": "Peuple précurseur mythique, les Isu (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "前代文明",
          "tr": "Isu",
          "note": "Peuple précurseur mythique, les Isu (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "独眼巨人",
          "tr": "Cyclope",
          "note": "Géant à un seul œil de la mythologie (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "塔尔塔罗斯",
          "tr": "Tartare",
          "note": "Abîme des damnés grecs, le Tartare (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "神教守卫",
          "tr": "Gardes du Culte",
          "note": "Soldats du Culte de Kosmos (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "希腊短剑",
          "tr": "Xiphos grec",
          "note": "Épée courte hoplitique, le xiphos (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "亚特兰蒂斯",
          "tr": "Atlantide",
          "note": "Cité engloutie de Poséidon, l'Atlantide (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "众神之鸟",
          "tr": "Oiseau des Dieux",
          "note": "L'aigle des dieux, Ikaros, épithète (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "先行者",
          "tr": "Précurseur",
          "note": "Les Isu, peuple antérieur des dieux (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "断矛",
          "tr": "Lance brisée",
          "note": "Relique de Léonidas, fragment d'Éden (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "伯罗奔尼撒联盟",
          "tr": "Ligue du Péloponnèse",
          "note": "Alliance spartiate des cités grecques (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "秩序之眼",
          "tr": "Yeux de Kosmos",
          "note": "Branche du Culte, espions d'Elpenor (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "半神",
          "tr": "Demi-dieu",
          "note": "Mortel de sang divin, demi-dieu grec (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "老翁面甲",
          "tr": "Masque de vieil homme",
          "note": "Masque théâtral du récit, déguisement d'acteur (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "胫甲",
          "tr": "Cnémides",
          "note": "Protection des jambes du guerrier, cnémides (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "神器",
          "tr": "Morceau d'Éden",
          "note": "Objet puissant de la Première Civilisation (Assassin's Creed).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阿夫洛斯管",
          "tr": "Aulos",
          "note": "Instrument à vent grec, l'aulos antique (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "提洛同盟",
          "tr": "Ligue de Délos",
          "note": "Alliance athénienne, trésor de Délos (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎魔人视觉",
          "tr": "Sens de sorceleur",
          "note": "Perception aiguë du sorceleur mutant (The Witcher).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "德拉克马",
          "tr": "Drachme",
          "note": "Monnaie de la Grèce antique, drachme (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "上古维序者",
          "tr": "Ordre des Anciens",
          "note": "Société secrète antique, proto-Templiers (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "弥诺陶洛斯",
          "tr": "Minotaure",
          "note": "Monstre taureau du labyrinthe crétois (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "巨神之子",
          "tr": "Fils du Titan",
          "note": "Épithète de mercenaire du récit, Lann (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "赫尔墨斯神像",
          "tr": "Statue d'Hermès",
          "note": "Effigie du dieu messager, Hermès (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "三列桨座战船",
          "tr": "Trière",
          "note": "Navire de guerre grec à trois rangs de rames (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "男巫",
          "tr": "Sorcier",
          "note": "Praticien de magie masculine du récit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阻魔金炸弹",
          "tr": "Bombe au dimeritium",
          "note": "Charge explosive supprimant la magie (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "苇名流·一字斩",
          "tr": "Style Ashina : Ichimonji",
          "note": "Art du style Ashina, taille frontale (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "毁灭射击",
          "tr": "Tir destructeur",
          "note": "Technique de tir dévastateur du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "斗篷人",
          "tr": "Personnages masqués",
          "note": "Silhouettes encapées du récit, inconnues (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "雅典娜之视",
          "tr": "Vision d'Athéna",
          "note": "Pouvoir d'observation divin, Athéna (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "爱琴海",
          "tr": "Mer Égée",
          "note": "Mer de l'archipel grec, la mer Égée (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "亚马逊胫甲",
          "tr": "Cnémides amazones",
          "note": "Protection de jambes d'amazone, trophée (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "驯鹰人",
          "tr": "Porteuse d'aigle",
          "note": "Titre de Kassandra, dompte l'aigle des dieux (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "床弩",
          "tr": "Baliste",
          "note": "Arbalète géante de siège, la baliste (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "袖剑",
          "tr": "Lame cachée",
          "note": "Arme dissimulée du poignet des Assassins (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "马拉卡",
          "tr": "Malaka",
          "note": "Juron grec du récit, insulte familière (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "神器碎片",
          "tr": "Fragment d'artefact",
          "note": "Éclat d'objet de la Première Civilisation (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "亚麻甲",
          "tr": "Linothorax",
          "note": "Armure grecque en couches de lin collé (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "列奥尼达斯之矛",
          "tr": "Lance de Léonidas",
          "note": "Relique des guerres médiques, pièce d'Éden (Assassin's Creed).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "秩序神教",
          "tr": "Culte de Kosmos",
          "note": "Société secrète manipulateuse de la Grèce (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阿德瑞斯提亚号",
          "tr": "Adrestia",
          "note": "Bâtiment de Kassandra, trière grecque (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "鬼神",
          "tr": "Kishin",
          "note": "Terme japonais du récit, divinité puissante (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "忍者技法书",
          "tr": "Texte ésotérique ninja",
          "note": "Manuel des arts shinobi du récit (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "式神",
          "tr": "Shikigami",
          "note": "Esprit serviteur des arts onmyoji (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "目击",
          "tr": "Metsuke",
          "note": "Perception affûtée du récit, regard martial (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "纸人 / 式神",
          "tr": "Shikigami",
          "note": "Esprit serviteur des arts onmyoji (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "纸人式神（纸人/纸偶）",
          "tr": "Shikigami de papier",
          "note": "Papier animé d'arts onmyoji, esprit (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "恶鬼",
          "tr": "Oni",
          "note": "Démon ogre du folklore japonais, l'oni (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "战国时代",
          "tr": "Période Sengoku",
          "note": "Ère des provinces en guerre du Japon (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "安卡十字架",
          "tr": "Ankh",
          "note": "Symbole de vie égyptien, la croix ansée (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "白霜",
          "tr": "Givre Blanc",
          "note": "Glaciation surnaturelle du Continent (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "孤影众忍者技法书",
          "tr": "Texte ésotérique de l'Ombre Solitaire",
          "note": "Manuel du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "锻造之神",
          "tr": "Dieu de la Forge",
          "note": "Héphaïstos, maître des forges divines (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "单手剑",
          "tr": "Épée à une main",
          "note": "Épée maniée d'une seule main du récit (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "谵妄",
          "tr": "Délire",
          "note": "Confusion fébrile du récit, délire (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "鬃毛",
          "tr": "Crinière",
          "note": "Crête du casque spartiate, crinière rouge (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "雷暴",
          "tr": "Orage",
          "note": "Tempête de foudre du récit, orage (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "浪花王座",
          "tr": "Trône des vagues",
          "note": "Siège du récit, trône des vagues (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "鳞甲",
          "tr": "Armure en écailles",
          "note": "Armure de petites plaques métalliques (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "大切断",
          "tr": "Grande Coupure",
          "note": "Art du style sans cœur, taille démesurée (roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "德拉克馬",
          "tr": "Drachme",
          "note": "Monnaie de la Grèce antique, drachme (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "阿德瑞斯提亞號",
          "tr": "Adrestia",
          "note": "Bâtiment de Kassandra, trière grecque (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "普羅米修斯短彎刀",
          "tr": "Kukri de Prométhée",
          "note": "Lame du récit attribuée à Prométhée (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "血脈崇拜者",
          "tr": "Culteurs du Sang",
          "note": "Branche du Culte de Kosmos, les lignées (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "宗師熊學派甲胄",
          "tr": "Armure grand maître de l'École de l'Ours",
          "note": "Armure de rang supérieur de la confrérie ours (roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "附剛甲片的皮手套",
          "tr": "Gants en cuir à plaques renforcées",
          "note": "Gants renforcés de plaques, pièce d'armure (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "希臘短劍",
          "tr": "Xiphos grec",
          "note": "Épée courte hoplitique, le xiphos (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "雙耳瓶",
          "tr": "Amphore",
          "note": "Vase grec à deux anses, l'amphore (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "長牆",
          "tr": "Longs Murs",
          "note": "Fortifications reliant Athènes au Pirée (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "神教守衛",
          "tr": "Gardes du Culte",
          "note": "Soldats du Culte de Kosmos (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "隱秘步法",
          "tr": "Pas furtifs",
          "note": "Déplacement silencieux du récit, esquive (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "脛甲",
          "tr": "Cnémides",
          "note": "Protection des jambes du guerrier, cnémides (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "雅典亞麻甲",
          "tr": "Linothorax athénien",
          "note": "Armure de lin des hoplites athéniens (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "斯巴達式馬鬃頭盔",
          "tr": "Casque à crinière spartiate",
          "note": "Casque à crin de cheval des Spartiates (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "凱法隆尼亞",
          "tr": "Céphalonie",
          "note": "Île ionienne de Kassandra et Markos (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "墨伽裡斯",
          "tr": "Mégare",
          "note": "Région entre Corinthe et Athènes, Mégare (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "特質彈藥",
          "tr": "Munition spéciale",
          "note": "Projectiles spéciaux du récit, munitions (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "莎草紙",
          "tr": "Papyrus",
          "note": "Support d'écriture égyptien, papyrus (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "黑曜石材質的球體",
          "tr": "Sphère d'obsidienne",
          "note": "Orbe d'obsidienne du récit, artefact (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "希臘世界",
          "tr": "Monde grec",
          "note": "L'ensemble du monde hellénique ancien (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "墨伽拉",
          "tr": "Mégare",
          "note": "Région entre Corinthe et Athènes, Mégare (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "阿波羅神殿",
          "tr": "Temple d'Apollon",
          "note": "Sanctuaire dédié à Apollon, Delphes (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "斯巴達人",
          "tr": "Spartiates",
          "note": "Citoyens-soldats de Sparte, les Spartiates (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "柯林斯頭盔",
          "tr": "Casque corinthien",
          "note": "Casque hoplitique à joues couvrantes (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "弦月斧",
          "tr": "Hache en croissant",
          "note": "Hache à lame courbe, croissant de lune (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "阻魔金炸彈",
          "tr": "Bombe au dimeritium",
          "note": "Charge explosive supprimant la magie (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "魔法信標",
          "tr": "Balise magique",
          "note": "Marqueur d'appel magique du récit (roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "雅典娜之視",
          "tr": "Vision d'Athéna",
          "note": "Pouvoir d'observation divin, Athéna (roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "毀滅射擊",
          "tr": "Tir destructeur",
          "note": "Technique de tir dévastateur du récit (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "葦名流·一字斬",
          "tr": "Style Ashina : Ichimonji",
          "note": "Art du style Ashina, taille frontale (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "北風",
          "tr": "Vent du nord",
          "note": "Bombe alchimique de gel du sorceleur (The Witcher).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "斑疹傷寒",
          "tr": "Typhus",
          "note": "Maladie infectieuse des camps, typhus (roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "凱法隆尼亞島",
          "tr": "île de Céphalonie",
          "note": "Île ionienne de Kassandra et Markos (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "愛琴海",
          "tr": "Mer Égée",
          "note": "Mer de l'archipel grec, la mer Égée (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "帕特農神廟",
          "tr": "Parthénon",
          "note": "Temple d'Athéna Parthénos sur l'Acropole (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "伯羅奔尼撒戰爭",
          "tr": "Guerre du Péloponnèse",
          "note": "Conflit entre Sparte et Athènes, 431 av. J.-C. (roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "雅典",
          "tr": "Athènes",
          "note": "Cité d'Athéna, berceau de la démocratie (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "比雷埃夫斯港",
          "tr": "Port du Pirée",
          "note": "Port militaire et marchand d'Athènes (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "袖劍",
          "tr": "Lame cachée",
          "note": "Arme dissimulée du poignet des Assassins (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "列奧尼達斯之矛",
          "tr": "Lance de Léonidas",
          "note": "Relique des guerres médiques, pièce d'Éden (Assassin's Creed).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "營地",
          "tr": "Campement",
          "note": "Poste temporaire du récit, camp de marche (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "大切斷",
          "tr": "Grande Coupure",
          "note": "Art du style sans cœur, taille démesurée (roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "單手劍",
          "tr": "Épée à une main",
          "note": "Épée maniée d'une seule main du récit (roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "鍛造之神",
          "tr": "Dieu de la Forge",
          "note": "Héphaïstos, maître des forges divines (roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "孤影眾忍者技法書",
          "tr": "Texte ésotérique de l'Ombre Solitaire",
          "note": "Manuel du clan de l'Ombre Solitaire (Sekiro, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "奧林匹克",
          "tr": "Olympie",
          "note": "Sanctuaire de Zeus, site des Jeux olympiques (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "奧林匹斯山",
          "tr": "Mont Olympe",
          "note": "Demeure des dieux grecs, l'Olympe (roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "阿布斯泰戈公司",
          "tr": "Abstergo Industries",
          "note": "Société écran des Templiers, Abstergo (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "聖殿騎士",
          "tr": "Templiers",
          "note": "Ordre secret dirigeant Abstergo (Assassin's Creed, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "刺客組織",
          "tr": "Confrérie des Assassins",
          "note": "Ordre millénaire luttant pour la liberté (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "彌諾陶洛斯",
          "tr": "Minotaure",
          "note": "Monstre taureau du labyrinthe crétois (roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "預言者",
          "tr": "Prophète",
          "note": "Voyant du récit, devin des dieux grecs (roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "監視者",
          "tr": "Surveillant",
          "note": "Faux nom : fragment, celui qui surveille (roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "守夜人",
          "tr": "Veilleurs",
          "note": "Sentinelles nocturnes spartiates, périphérie (roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "古希臘世界",
          "tr": "Monde de la Grèce antique",
          "note": "L'ensemble du monde hellénique ancien (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "布裡",
          "tr": "Brison",
          "note": "Fragment du nom de Brison, notable athénien (roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "生命十字架",
          "tr": "Croix de Vie",
          "note": "Artefact Isu, l'ankh symbole de vie (roman).",
          "verdict": "garder",
          "cat": "item"
        }
      ],
      "characters": [
        {
          "raw": "蕾拉·哈桑",
          "tr": "Layla Hassan",
          "note": "Archéologue des temps modernes, membre de la Confrérie (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "赫利俄斯",
          "tr": "Hélios",
          "note": "Dieu solaire du panthéon grec, Hélios (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "毕达哥拉斯",
          "tr": "Pythagoras",
          "note": "Savant légendaire de la Grèce, ascendance (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "厄尔皮诺",
          "tr": "Elpenor",
          "note": "Marchand manipulateur de Phokis, complotiste (Assassin's Creed, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "德莫斯",
          "tr": "Deimos",
          "note": "Surnom d'Alexios, arme du Culte de Kosmos (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "赫拉",
          "tr": "Héra",
          "note": "Déesse du mariage, reine de l'Olympe (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "波塞冬",
          "tr": "Poséidon",
          "note": "Dieu de la mer et des séismes, panthéon grec (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "列奥尼达",
          "tr": "Léonidas",
          "note": "Roi spartiate des Thermopyles, ancêtre (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "菲迪亚斯",
          "tr": "Phidias",
          "note": "Sculpteur athénien renommé, ami de Périclès (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "狄俄尼索斯",
          "tr": "Dionysos",
          "note": "Dieu du vin, de la fête et du théâtre (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "克勒翁",
          "tr": "Cléon",
          "note": "Démagogue athénien de la guerre du Péloponnèse (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "赫拉克勒斯",
          "tr": "Héraclès",
          "note": "Héros divin des Douze Travaux, demi-dieu (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "雅典娜",
          "tr": "Athéna",
          "note": "Déesse de la sagesse, protectrice d'Athènes (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "赫尔墨斯",
          "tr": "Hermès",
          "note": "Dieu messager des routes et des voleurs (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "阿尔西比亚迪斯",
          "tr": "Alcibiade",
          "note": "Homme politique athénien brillant et ambitieux (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "希波克拉底",
          "tr": "Hippocrate",
          "note": "Père de la médecine, fondateur du serment (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "亚里斯托芬",
          "tr": "Aristophane",
          "note": "Poète comique athénien, satiriste (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "阿德瑞斯提亚",
          "tr": "Adrestia",
          "note": "Le navire de Kassandra, trière grecque (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "皮提亚",
          "tr": "Pythia",
          "note": "Oracle de Delphes, prêtresse d'Apollon (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "斯巴达",
          "tr": "Sparte",
          "note": "Cité-État guerrière du Péloponnèse (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "蕾拉",
          "tr": "Layla",
          "note": "Archéologue des temps modernes, membre de la Confrérie (Assassin's Creed, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "伯利克里",
          "tr": "Périclès",
          "note": "Stratège d'Athènes, bâtisseur de l'Acropole (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "斯巴达人",
          "tr": "Spartiates",
          "note": "Citoyens-soldats de Sparte, les Spartiates (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "雅典人",
          "tr": "Athéniens",
          "note": "Habitants de la cité d'Athènes, démocrates (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "珊瑚",
          "tr": "Corail",
          "note": "Faux nom : le corail du palais de Poséidon (roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "阿力克西欧斯",
          "tr": "Alexios",
          "note": "Jumeau de Kassandra, l'enfant perdu (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "列奥尼达斯",
          "tr": "Léonidas Ier",
          "note": "Roi spartiate des Thermopyles, ancêtre (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "尼科拉欧斯",
          "tr": "Nikolaos",
          "note": "Général spartiate, père adoptif de Kassandra (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "苏格拉底",
          "tr": "Socrate",
          "note": "Philosophe athénien du questionnement (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "希罗多德",
          "tr": "Hérodote",
          "note": "Historien de la guerre des Perses (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "宙斯",
          "tr": "Zeus",
          "note": "Roi des dieux, maître de la foudre (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "巴尔纳巴斯",
          "tr": "Barnabas",
          "note": "Capitaine de l'Adrestia, compagnon (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "马科斯",
          "tr": "Markos",
          "note": "Vigneron de Céphalonie, filou (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "福柏",
          "tr": "Phoïbé",
          "note": "Enfant de Céphalonie, protégée de Kassandra (Assassin's Creed, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "伊卡洛斯",
          "tr": "Ikaros",
          "note": "Aigle fidèle de Kassandra, éclaireur (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "西里斯",
          "tr": "Osiris",
          "note": "Fragment d'Osiris, dieu égyptien des morts (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "科斯",
          "tr": "Kos",
          "note": "Île grecque de l'archipel du Dodécanèse (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "松鼠",
          "tr": "Écureuil",
          "note": "Faux nom : comparaison, grimper comme un écureuil (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "卡珊德拉",
          "tr": "Kassandra",
          "note": "Misthios spartiate, la Porteuse d'aigle (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "皮提亞",
          "tr": "Pythia",
          "note": "Oracle de Delphes, prêtresse d'Apollon (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "厄爾皮諾",
          "tr": "Elpenor",
          "note": "Marchand manipulateur de Phokis, complotiste (Assassin's Creed, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "德拉孔",
          "tr": "Drakon",
          "note": "Armateur ami d'Elpenor depuis l'enfance (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "巴爾納巴斯",
          "tr": "Barnabas",
          "note": "Capitaine de l'Adrestia, compagnon (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "血狼",
          "tr": "Loup de Sang",
          "note": "Surnom de Nikolaos, général spartiate (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "尼可拉歐斯",
          "tr": "Nikolaos",
          "note": "Général spartiate, père adoptif de Kassandra (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "馬拉卡",
          "tr": "Malaka",
          "note": "Juron grec du récit, insulte familière (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "赫爾墨斯",
          "tr": "Hermès",
          "note": "Dieu messager des routes et des voleurs (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "哈迪斯",
          "tr": "Hadès",
          "note": "Dieu des morts, souverain des Enfers (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "伯利克裡",
          "tr": "Périclès",
          "note": "Stratège d'Athènes, bâtisseur de l'Acropole (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "阿爾西比亞迪斯",
          "tr": "Alcibiade",
          "note": "Homme politique athénien brillant et ambitieux (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "布裡松",
          "tr": "Brison",
          "note": "Notable athénien donnant des ordres funestes (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "菲迪亞斯",
          "tr": "Phidias",
          "note": "Sculpteur athénien renommé, ami de Périclès (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "哈帕洛斯",
          "tr": "Harpalos",
          "note": "Meneur de secte d'Arès, épistolier (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "獨眼人",
          "tr": "le Cyclope",
          "note": "Chef de bande de Céphalonie, borgne (Assassin's Creed, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "馬科斯",
          "tr": "Markos",
          "note": "Vigneron de Céphalonie, filou (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "阿瑞斯",
          "tr": "Arès",
          "note": "Dieu de la guerre, furieux du panthéon (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "馴鷹人",
          "tr": "Porteuse d'aigle",
          "note": "Titre de Kassandra, dompte l'aigle des dieux (Assassin's Creed, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "西裡斯",
          "tr": "Osiris",
          "note": "Fragment d'Osiris, dieu égyptien des morts (roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "蘇格拉底",
          "tr": "Socrate",
          "note": "Philosophe athénien du questionnement (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "阿斯帕西婭",
          "tr": "Aspasie",
          "note": "Compagne de Périclès, figure influente (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "俘虜 英雄",
          "tr": "Captifs et héros",
          "note": "Faux nom : mots isolés, captifs du navire (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "阿力克西歐斯",
          "tr": "Alexios",
          "note": "Jumeau de Kassandra, l'enfant perdu (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "希羅多德",
          "tr": "Hérodote",
          "note": "Historien de la guerre des Perses (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "大詩人",
          "tr": "Grand Poète",
          "note": "Le plus grand poète spartiate, chants de guerre (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "列奧尼達斯",
          "tr": "Léonidas",
          "note": "Roi spartiate des Thermopyles, ancêtre (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "尼科拉歐斯",
          "tr": "Nikolaos",
          "note": "Général spartiate, père adoptif de Kassandra (Assassin's Creed, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "阿力",
          "tr": "Alex",
          "note": "Diminutif d'Alexios, frère de Kassandra (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "罪人",
          "tr": "Fautif",
          "note": "Faux nom : fragment de l'expression offenser quelqu'un (roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "小貓",
          "tr": "Chaton",
          "note": "Faux nom : comparaison, Phoïbé tel un chaton (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        }
      ]
    },
    {
      "id": "bloc9",
      "corrige": true,
      "title": "Bloc 9 · Vol 9 : Witcher : la chute de Cintra et la 2e bataille de Sodden",
      "capture": "240 fiches (158 terms + 82 personnages). Verdicts : 107 corriger / 133 garder.",
      "observations": [
        "notes-bloc-09.py  -  vol 9 Witcher : chute de Cintra, 2e bataille de Sodden (ch555-674) (16/11/2026)",
        "Canon FR vérifié (wiki sorceleur + contexte roman) : Skellen surnommé Chat-huant, coroner",
        "IMPÉRIAL (pas royal) ; Fiend W3 = Fiellon en FR ; brigade 戴爾蘭尼 introuvable dans le lore ->",
        "transcription harmonisée Deillann (3 lignes) ; Ellander = grand-duc de la guerre de succession",
        "(艾爾蘭德 n'est PAS Erlend le prénom) ; Visserlad traduit Lord Visserlad dans le texte FR ;",
        "Cliff n'est PAS Sky-Father (c'est l'Incarnation de la Foudre) ; Marti Sodergren canon ;",
        "Stessa est COMTE ; l'unité Magnne = Division Magne ; les Noirs nilfgaardiens harmonisés ;",
        "famille Double Croix d'Alzur + Foudre d'Alzur ; armures grand maître de l'École de l'Ours ;",
        "Rathalos (火龙), Zorah Magdaros (熔山龙), Teostra (妖異之火 flamme bleutée) côté Monster Hunter."
      ],
      "terms": [
        {
          "raw": "貴人",
          "tr": "noble dame",
          "note": "Formule de politesse envers une noble (The Witcher, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "居合袈裟斩",
          "tr": "Coupe Iai kesa-giri",
          "note": "Technique de dégainer en coupe (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "秘传·龙闪",
          "tr": "Secret : Éclair du Dragon",
          "note": "Compétence secrète d'éclair du sabre (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔像",
          "tr": "Golem",
          "note": "Golem, colosse d'argile animé (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "骑士美德之剑",
          "tr": "Épée des Vertus Chevaleresques",
          "note": "Relique des Cinq Vertus de la Dame du lac (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "鹿首精怪",
          "tr": "Leshen",
          "note": "Leshen, monstre forestier à bois (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "慷慨",
          "tr": "Générosité",
          "note": "Une des Cinq Vertus chevaleresques (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "暗沉之水村",
          "tr": "Village des Eaux Sombres",
          "note": "Village natal de Lann dans le Velen (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法屏障",
          "tr": "Barrière magique",
          "note": "Barrière repoussant sorts et esprits (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "白百合",
          "tr": "Lys blanc",
          "note": "Lys blanc, emblème de Temeria (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "护裆",
          "tr": "protection d'entrejambe",
          "note": "Pièce d'armure protégeant l'aine (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "魔法面霜",
          "tr": "crème magique",
          "note": "Crème de soin magique (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "火龙卷",
          "tr": "tornade de feu",
          "note": "Tornade de flammes de combat (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "痕迹侦测",
          "tr": "Détection de traces",
          "note": "Compétence de pistage du chasseur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "复合甲胄",
          "tr": "armure composite",
          "note": "Armure multi-matériaux de Lann (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "熊学派钢剑",
          "tr": "Épée en Acier de l'École de l'Ours",
          "note": "Épée d'acier du sorceleur ours (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "长戟兵",
          "tr": "hallebardier",
          "note": "Soldat d'élite armé d'une hallebarde (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "战灰・剑舞",
          "tr": "Cendres de guerre : Danse de l'épée",
          "note": "Cendres de guerre améliorant l'arme (Elden Ring, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "皇家验尸官",
          "tr": "Coroner impérial",
          "note": "Fonction de Skellen auprès d'Emhyr (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "先行者文明",
          "tr": "Civilisation des Précurseurs",
          "note": "Peuple Isu antérieur à l'humanité (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "北方联军",
          "tr": "Coalition du Nord",
          "note": "Alliance militaire des royaumes du Nord (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "尼弗迦德骑士",
          "tr": "chevalier nilfgaardien",
          "note": "Cavalier lourd de l'empire (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "戴尔兰尼旅",
          "tr": "Brigade Deillann",
          "note": "Brigade de cavalerie nilfgaardienne (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "马格尼师",
          "tr": "Division Magne",
          "note": "Grande unité vétérane impériale (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阿尔祖落雷术",
          "tr": "Foudre d'Alzur",
          "note": "Sort de foudre du mage Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "麻药粉",
          "tr": "Poudre anesthésique",
          "note": "Poudre stupéfiante de la bande (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法幻象",
          "tr": "illusion magique",
          "note": "Illusion créée par un sortilège (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "尼弗迦德士兵",
          "tr": "Soldats nilfgaardiens",
          "note": "Soldats réguliers de l'empire (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "领土",
          "tr": "Territoire",
          "note": "Zone sous contrôle d'un pouvoir (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "商人协会",
          "tr": "Guilde des marchands",
          "note": "Corporation des négociants (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "日轮旗",
          "tr": "bannière du Grand Soleil",
          "note": "Étendard noir et or de Nilfgaard (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "羊角锤",
          "tr": "marteau à arrache-clous",
          "note": "Outil de charpentier manié en arme (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "瓦雷利亚钢武器",
          "tr": "Arme en acier valyrien",
          "note": "Lame rare forgée en Valyria (Game of Thrones, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "黑皮狗",
          "tr": "chiens de Nilfgaard",
          "note": "Injure contre les soldats impériaux (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "军法",
          "tr": "Droit militaire",
          "note": "Règles de justice des armées (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "史凯伦",
          "tr": "Skellen",
          "note": "Skellen, nom du maître espion (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "那乌西卡旅",
          "tr": "Brigade Nauzicaa",
          "note": "Brigade d'élite nilfgaardienne (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "灰林鹄",
          "tr": "Chat-huant",
          "note": "Chat-huant, surnom de Skellen (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "军事学院",
          "tr": "Académie militaire",
          "note": "École de formation des officiers (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "化器封形术",
          "tr": "Réduction en statuette",
          "note": "Sort de Lytta Neyd figeant en statue (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "评议会",
          "tr": "Conclave des Mages",
          "note": "Conclave des mages de Thanedd (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "艾佛露丝",
          "tr": "Aelirenn",
          "note": "Aelirenn, héroïne elfe légendaire (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "斧枪",
          "tr": "Halberd",
          "note": "Hallebarde, hache d'armes à manche (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "地道",
          "tr": "Tunnel (passage souterrain)",
          "note": "Passage creusé sous la terre (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "本阵",
          "tr": "Honjin (siège social)",
          "note": "Honjin, quartier général d'armée (roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "辎重",
          "tr": "Train de bagages (logistique)",
          "note": "Charroi de ravitaillement (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "手甲",
          "tr": "gantelet",
          "note": "Protection métallique de la main (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "洛格伊文",
          "tr": "Roggeveen",
          "note": "Roggeveen, ville de Vilgefortz (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "索登之战",
          "tr": "Bataille de la colline de Sodden",
          "note": "Victoire des mages sur Nilfgaard (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "锋头",
          "tr": "fer de lance",
          "note": "Pointe avancée d'une offensive (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "术士兄弟会",
          "tr": "Confrérie des Sorciers",
          "note": "Confrérie des sorciers, ordre des mages (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "巫师会",
          "tr": "Conseil des sorciers",
          "note": "Conseil, organisme dirigeant des mages (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "德鲁伊控天者",
          "tr": "Druide contrôleur du ciel",
          "note": "Druide maîtrisant les intempéries (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "控天者",
          "tr": "Contrôleur du ciel",
          "note": "Druide maîtrisant le climat (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法道具",
          "tr": "objet magique",
          "note": "Objet aux pouvoirs surnaturels (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "高等熊学派钢剑",
          "tr": "Épée en acier supérieure de l'École de l'Ours",
          "note": "Lame améliorée du sorceleur ours (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "瑞达尼亚红鹰",
          "tr": "Aigle rouge de Redania",
          "note": "Emblème du royaume de Redania (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "羊角魔",
          "tr": "Fiellon",
          "note": "Fiellon, monstre relict à cornes (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "瑟瑞卡尼亚",
          "tr": "Zerrikania",
          "note": "Zerrikania, royaume du Sud (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "白蔷薇",
          "tr": "Rose blanche",
          "note": "Rose blanche, ordre chevaleresque (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "术士最高评议会",
          "tr": "Conseil suprême des sorciers",
          "note": "Instance dirigeante des mages (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "魔法锁",
          "tr": "serrure magique",
          "note": "Serrure ouvrant par magie (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "仙尼德岛",
          "tr": "Île de Thanedd",
          "note": "Île du conclave des mages (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "术士评议会",
          "tr": "Conseil des sorciers",
          "note": "Conseil, assemblée des mages (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "黑衣人",
          "tr": "Les noirs",
          "note": "Les Noirs, envahisseurs nilfgaardiens (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "漂浮咒",
          "tr": "sorte de lévitation",
          "note": "Sort faisant flotter sa cible (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "伟大日轮",
          "tr": "Grand Soleil",
          "note": "Grand Soleil, emblème de Nilfgaard (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "眼界",
          "tr": "vision",
          "note": "Ouverture d'esprit d'un dirigeant (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "幻梦",
          "tr": "songe",
          "note": "Songe, vision illusoire ; mot générique employé dans tous les mondes du roman.",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "混沌魔力潮汐",
          "tr": "marée de magie du chaos",
          "note": "Fluctuation du champ magique (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "妖异之火",
          "tr": "flamme surnaturelle",
          "note": "Feu bleuté du Teostra (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "高热",
          "tr": "forte chaleur",
          "note": "Température extrême et écrasante (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阿尔祖的双十字",
          "tr": "Double Croix d'Alzur",
          "note": "Sort d'invocation d'Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "魔力低谷期",
          "tr": "phase de faible magie",
          "note": "Creux cyclique du champ magique (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "熔山龙",
          "tr": "Zorah Magdaros",
          "note": "Colosse volcanique de la mer (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "鹿首精",
          "tr": "Leshen",
          "note": "Leshen, monstre forestier à bois (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "北方四国",
          "tr": "Quatre royaumes du Nord",
          "note": "Alliance anti-nilfgaardienne (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "魔法防护",
          "tr": "protection magique",
          "note": "Défense contre les sortilèges (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "枪旗",
          "tr": "banderole de lance",
          "note": "Étendard fixé à la hampe (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "绞肉机",
          "tr": "Hachoir à viande",
          "note": "Métaphore d'un champ de bataille (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "日轮",
          "tr": "Grand Soleil",
          "note": "Emblème divin de Nilfgaard (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "尼弗迦德黑皮狗",
          "tr": "chiens de Nilfgaard",
          "note": "Injure contre l'armée impériale (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "白蔷薇骑士",
          "tr": "Ordre de la Rose blanche",
          "note": "Ordre chevaleresque de Temeria (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "白蔷薇骑士团",
          "tr": "Ordre de la Rose blanche",
          "note": "Ordre chevaleresque de Temeria (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "命运之子",
          "tr": "Enfant du destin",
          "note": "Titre prophétique de Ciri (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "辛特拉长剑",
          "tr": "Épée longue de Cintra",
          "note": "Lame standard des soldats cintraniens (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "戒印",
          "tr": "anneau-sceau",
          "note": "Sceau d'autorité de Lann (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "宗师级熊学派甲胄",
          "tr": "Armure de grand maître de l'École de l'Ours",
          "note": "Armure ultime du sorceleur ours (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "涎魔",
          "tr": "Bloedzuiger",
          "note": "Bloedzuiger, monstre baveux (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "阿尔祖双十字",
          "tr": "Double Croix d'Alzur",
          "note": "Sort d'invocation d'Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "符文布",
          "tr": "tissu runique",
          "note": "Tissu gravé de runes rituelles (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "水晶盘",
          "tr": "Disque de cristal",
          "note": "Composant de cristal des rituels (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "东之东红酒",
          "tr": "vin Est Est",
          "note": "Vin du verger de Toussaint (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "精灵信标",
          "tr": "balise elfique",
          "note": "Repère magique des elfes (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙炎",
          "tr": "Feu de dragon",
          "note": "Souffle enflammé d'un dragon (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "内在之钢",
          "tr": "Acier intérieur",
          "note": "Résistance interne des Astartes (Warhammer 40K, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "肌腱线圈",
          "tr": "Bobines de tendons",
          "note": "Renforts musculaires implantés (Warhammer 40K, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "阿尔祖之雷",
          "tr": "Foudre d'Alzur",
          "note": "Sort de foudre du mage Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "气流刃",
          "tr": "Lame de courant d'air",
          "note": "Tranche d'air coupante de Lann (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "長牙鼠",
          "tr": "Rats à longues dents",
          "note": "Gang de pillards de la guerre (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "布拉維坎的屠夫",
          "tr": "Boucher de Blaviken",
          "note": "Le Boucher de Blaviken, surnom de Geralt (The Witcher, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "魔法裝備",
          "tr": "Équipement magique",
          "note": "Équipement enchanté du sorceleur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "機械臂甲",
          "tr": "Bras mécanique",
          "note": "Prothèse d'artificier articulée (The Witcher, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "黑步兵",
          "tr": "Infanterie noire",
          "note": "Troupe de choc nilfgaardienne (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "索登山三重蜜酒",
          "tr": "Hydromel triple de Sodden",
          "note": "Boisson commémorant les mages (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "鋼鐵權杖",
          "tr": "Sceptre d'acier",
          "note": "Insigne du maire Aulwin (The Witcher, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "市長權杖",
          "tr": "sceptre du maire",
          "note": "Insigne de la mairie de Cintra (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "骨骼增強器官",
          "tr": "Organe de renforcement osseux",
          "note": "Implant osseux de type Astartes (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "肌肉增強器官",
          "tr": "Organe de renforcement musculaire",
          "note": "Implant musculaire de type Astartes (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "煉金箭矢",
          "tr": "Flèches alchimiques",
          "note": "Projectiles traités à l'alchimie (The Witcher, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "余燼",
          "tr": "Cendres",
          "note": "Cendres, ordre de chevalerie de Lann (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "傘菇山",
          "tr": "Mont Parasol",
          "note": "Colline du mémorial des mages (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "戴爾蘭尼旅",
          "tr": "Brigade Deillann",
          "note": "Brigade de cavalerie nilfgaardienne (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "黑步兵弓箭手團",
          "tr": "Régiment d'archers de l'infanterie noire",
          "note": "Archers de l'infanterie noire (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "熔山龍",
          "tr": "Zorah Magdaros",
          "note": "Colosse volcanique de la mer (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "上索登",
          "tr": "Haut-Sodden",
          "note": "Zone de la deuxième bataille (The Witcher, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "北方聯軍",
          "tr": "Coalition du Nord",
          "note": "Alliance des royaumes du Nord (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "聖格裡高利橋",
          "tr": "Pont Saint-Grégoire",
          "note": "Pont d'une ville du Nord (The Witcher, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "法爾嘉叛亂",
          "tr": "Rébellion de Falka",
          "note": "Soulèvement de la rebelle Falka (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "帝國軍事學院",
          "tr": "Académie Militaire Impériale",
          "note": "École d'officiers de Nilfgaard (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "爆炸弩箭",
          "tr": "Carreau explosif",
          "note": "Projectile explosif d'arbalète (The Witcher, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "哨箭",
          "tr": "Flèche siffleuse",
          "note": "Flèche d'alarme qui siffle (The Witcher, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "宗師級熊學派甲胄",
          "tr": "Armure de grand maître de l'École de l'Ours",
          "note": "Armure ultime du sorceleur ours (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "命運之子",
          "tr": "Enfant du destin",
          "note": "Titre prophétique de Ciri (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "宗師級熊學派鎧甲",
          "tr": "Armure de grand maître de l'École de l'Ours",
          "note": "Armure ultime du sorceleur ours (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "瓦雷利亞鋼板甲",
          "tr": "armure de plates en acier valyrien",
          "note": "Harnois de métal valyrien (Game of Thrones, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "阿爾祖雙十字",
          "tr": "Double Croix d'Alzur",
          "note": "Sort d'invocation d'Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "雙十字星",
          "tr": "Double Croix",
          "note": "Symbole du sort d'Alzur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "那烏西卡騎兵班",
          "tr": "Escadron de cavalerie Nauzicaa",
          "note": "Cavalerie d'élite nilfgaardienne (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "精靈信標",
          "tr": "balise elfique",
          "note": "Repère magique des elfes (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "肌腱線圈",
          "tr": "Bobines de tendons",
          "note": "Renforts musculaires implantés (Warhammer 40K, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "余燼騎士團",
          "tr": "Ordre des Chevaliers des Cendres",
          "note": "Ordre de chevalerie de Lann (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "氣流刃",
          "tr": "Lame de courant d'air",
          "note": "Tranche d'air coupante de Lann (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "內在之鋼",
          "tr": "Acier intérieur",
          "note": "Résistance interne des Astartes (Warhammer 40K, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "龍炎",
          "tr": "Feu de dragon",
          "note": "Souffle enflammé d'un dragon (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "日輪",
          "tr": "Grand Soleil",
          "note": "Emblème divin de Nilfgaard (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "艾爾蘭德",
          "tr": "Ellander",
          "note": "Duché voisin de Temeria (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "辛特拉長劍",
          "tr": "Épée longue de Cintra",
          "note": "Lame standard des soldats cintraniens (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "古代鹿首精",
          "tr": "Ancien Leshen",
          "note": "Leshen ancien surpuissant (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "余燼騎士",
          "tr": "Chevaliers des Cendres",
          "note": "Chevaliers de l'ordre de Lann (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "白薔薇騎士團",
          "tr": "Ordre de la Rose blanche",
          "note": "Ordre chevaleresque de Temeria (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "幽冥犬",
          "tr": "Chien Spectral",
          "note": "Bête spectrale de l'au-delà (The Witcher, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "仙尼德島",
          "tr": "Île de Thanedd",
          "note": "Île du conclave des mages (The Witcher, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "白薔薇",
          "tr": "Rose blanche",
          "note": "Ordre chevaleresque de Temeria (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "術士最高評議會",
          "tr": "Conseil suprême des sorciers",
          "note": "Instance dirigeante des mages (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "評議會",
          "tr": "Conclave des mages",
          "note": "Assemblée des mages de Thanedd (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "日輪旗",
          "tr": "bannière du Grand Soleil",
          "note": "Étendard noir et or de Nilfgaard (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "魔剑",
          "tr": "Épée magique",
          "note": "Lame enchantée du sorceleur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "尼弗迦德軍事學院",
          "tr": "Académie Militaire de Nilfgaard",
          "note": "École d'officiers impériaux (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "第四騎兵軍團",
          "tr": "Quatrième Légion de Cavalerie",
          "note": "Grand corps de cavalerie impérial (The Witcher, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "馬格尼師",
          "tr": "Division Magne",
          "note": "Grande unité vétérane impériale (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "皇家驗屍官",
          "tr": "Coroner impérial",
          "note": "Fonction de Skellen auprès d'Emhyr (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "火種",
          "tr": "semence de feu",
          "note": "Étincelle ; la Flamme à relier (Dark Souls) ; braise brûlant l'Arbre-Monde (Elden Ring, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "辛特拉大屠殺",
          "tr": "Massacre de Cintra",
          "note": "Sac de la ville par Nilfgaard (The Witcher, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "梅裡泰利神廟",
          "tr": "Temple de Melitele",
          "note": "Sanctuaire de la déesse Melitele (The Witcher, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "雙十字",
          "tr": "Double Croix",
          "note": "Symbole du sort d'Alzur (The Witcher, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "阿爾祖的雙十字",
          "tr": "Double Croix d'Alzur",
          "note": "Sort d'invocation d'Alzur (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "巫師會",
          "tr": "Conseil des sorciers",
          "note": "Conseil, organisme dirigeant des mages (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "维瑟拉德",
          "tr": "Lord Visserlad",
          "note": "Seigneur couard de Velen, règne en retrait (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "title"
        }
      ],
      "characters": [
        {
          "raw": "范妮尔",
          "tr": "Fanniel",
          "note": "Mage de Brugge, tombée au combat à Sodden (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "菲利普",
          "tr": "Philippe",
          "note": "Chef de l'escorte de cavalerie de Velen (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "阿斯塔特",
          "tr": "Astartes",
          "note": "Space Marine génétiquement modifié, origine (Warhammer 40K, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "亚当",
          "tr": "Adam",
          "note": "Adam Pangratt, mercenaire surnommé Adieu (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "芙琳吉拉·薇歌",
          "tr": "Fringilla Vigo",
          "note": "Sorcière de la famille Vigo, agent impérial (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "乌西卡旅",
          "tr": "Brigade Nauzicaa",
          "note": "Brigade d'élite de l'armée nilfgaardienne (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "罗契",
          "tr": "Roche",
          "note": "Vernon Roche, commandant des forces temeriennes (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "汉姆多尔",
          "tr": "Heimdall",
          "note": "Héros divin des mythes de Skellige (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "戴尔兰尼",
          "tr": "Deillann",
          "note": "Général éponyme d'une brigade impériale (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "玛蒂·索德格伦",
          "tr": "Marti Sodergren",
          "note": "Guérisseuse réputée de Maribor (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "克里夫",
          "tr": "Cliff",
          "note": "Incarnation de la Foudre honorée par un culte (roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "尼弗迦德军官",
          "tr": "Officier nilfgaardien",
          "note": "Gradé de l'armée nilfgaardienne (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "尼弗迦德指挥官",
          "tr": "Commandant nilfgaardien",
          "note": "Officier supérieur de l'armée impériale (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "库霍恩元帅",
          "tr": "Maréchal Menno Coehoorn",
          "note": "Maréchal Menno Coehoorn, chef des armées (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "史提芬·史凯伦",
          "tr": "Stefan Skellen",
          "note": "Stefan Skellen, espion en chef d'Emhyr (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "丽塔·尼德",
          "tr": "Lytta Neyd (Corail)",
          "note": "Sorcière de Maribor, dite Corail (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "加提斯",
          "tr": "Gettis",
          "note": "Aubergiste du village des Eaux Sombres (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "利三",
          "tr": "Toshimitsu",
          "note": "Saito Toshimitsu, samouraï d'Akechi (Nioh, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "弗农·罗契",
          "tr": "Vernon Roche",
          "note": "Vernon Roche, officier des forces spéciales (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "玛蒂",
          "tr": "Marti",
          "note": "Guérisseuse de Maribor, surnom familier (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "特拉诺瓦",
          "tr": "Terranova",
          "note": "Artaud Terranova, sorcier du Conseil (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "阿尔托·特拉诺瓦",
          "tr": "Artaud Terranova",
          "note": "Artaud Terranova, mage influent du Nord (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "梅丽葛德",
          "tr": "Triss Merigold",
          "note": "Sorcière temerienne, amie de Geralt (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "威戈佛特兹",
          "tr": "Vilgefortz",
          "note": "Vilgefortz, mage le plus puissant du Nord (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "洛格伊文的威戈佛特兹",
          "tr": "Vilgefortz de Roggeveen",
          "note": "Vilgefortz de Roggeveen, mage du Conseil (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "克拉茨",
          "tr": "Crach",
          "note": "Crach an Craite, jarl de Skellige (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "迪科斯彻",
          "tr": "Sigismond Dijkstra",
          "note": "Sigismond Dijkstra, maître espion de Redania (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "火龙",
          "tr": "Rathalos",
          "note": "Wyvern roi des cieux, dragon de feu (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "法兰西斯卡",
          "tr": "Francesca Findabair",
          "note": "Francesca Findabair, reine des elfes (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "艾波",
          "tr": "Aibo",
          "note": "Aibo, chasseur du Nouveau Continent (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "温德",
          "tr": "Wind",
          "note": "Wind, chasseur vétéran à l'espadon (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "半身人",
          "tr": "Halfling",
          "note": "Halfling, petit peuple commerçant (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "特莉丝·梅丽葛德",
          "tr": "Triss Merigold",
          "note": "Triss Merigold, amie de Geralt (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "哈克索·林恩",
          "tr": "Hakso Lynn",
          "note": "Hakso Lynn, intendant de la cour de Cintra (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "塔勒",
          "tr": "Thaler",
          "note": "Thaler, policier de Novigrad (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "斯图尔特",
          "tr": "Stuart",
          "note": "Stuart, intendant au service de Lann (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "林肯",
          "tr": "Lincoln",
          "note": "Lincoln, compagnon de route de Lann (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "艾尔兰德",
          "tr": "Ellander",
          "note": "Grand-duc rival du prince de Maribor (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "法尔嘉",
          "tr": "Falka",
          "note": "Falka, rebelle semi-elfe légendaire (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "菲利霞·科立",
          "tr": "Félicia Cori",
          "note": "Félicia Cori, apprentie au labo de Lann (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "伯尼",
          "tr": "Bernie",
          "note": "Bernie, compagnon fidèle des voyages de Lann (roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "索登山",
          "tr": "colline de Sodden",
          "note": "Site de la bataille des mages (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "丹德里恩",
          "tr": "Jaskier",
          "note": "Jaskier, barde ami de Geralt (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "布拉斯",
          "tr": "Blass",
          "note": "Blass, tueur drogué de l'unité Dakley (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "布帽男",
          "tr": "L'homme au chapeau de tissu",
          "note": "Homme discret de l'unité de Dakley (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "混血女人",
          "tr": "Femme métisse",
          "note": "Descripteur d'une femme du peuple (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "赫裡斯",
          "tr": "Heryss",
          "note": "Heryss, escrimeur de l'unité Dakley (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "斯圖爾特",
          "tr": "Stuart",
          "note": "Stuart, intendant au service de Lann (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "達克利",
          "tr": "Dakley",
          "note": "Dakley, chef des troupes spéciales impériales (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "斯圖爾特·林恩",
          "tr": "Stuart Lynn",
          "note": "Stuart Lynn, intendant de Cintra (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "澳利文",
          "tr": "Aulwin",
          "note": "Aulwin, maire de Cintra mort au sac (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "鼠灰色頭髮小女孩",
          "tr": "la petite fille aux cheveux gris souris",
          "note": "Enfant rescapée de la chute de Cintra (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "丹德裡恩",
          "tr": "Jaskier",
          "note": "Jaskier, barde ami de Geralt (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "尚恩",
          "tr": "Sean",
          "note": "Sean, commandant sous Coehoorn (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "溫德",
          "tr": "Wind",
          "note": "Wind, chasseur vétéran à l'espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "法蘭西斯卡·分達蓓",
          "tr": "Francesca Findabair",
          "note": "Francesca Findabair, reine elfe (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "法蘭西斯卡",
          "tr": "Francesca",
          "note": "Francesca, reine des elfes (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "阿爾托·特拉諾瓦",
          "tr": "Artaud Terranova",
          "note": "Artaud Terranova, mage du Conseil (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "威戈佛特茲",
          "tr": "Vilgefortz",
          "note": "Vilgefortz, mage de Roggeveen (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "麗塔·尼德",
          "tr": "Lytta Neyd (Corail)",
          "note": "Lytta Neyd, sorcière dite Corail (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "芙蕾妮",
          "tr": "Freyney",
          "note": "Freyney, pirate d'un récit lu dans le roman (roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "萊恩",
          "tr": "Ryan",
          "note": "Ryan, voyageur d'un récit lu dans le roman (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "恩希爾·恩瑞斯",
          "tr": "Emhyr var Emreis",
          "note": "Emhyr var Emreis, empereur de Nilfgaard (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "林恩",
          "tr": "Lynn",
          "note": "Lynn, famille de l'intendant Hakso (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "克裡夫",
          "tr": "Cliff",
          "note": "Cliff, incarnation divine de la Foudre (roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "特莉絲·梅麗葛德",
          "tr": "Triss Merigold",
          "note": "Triss Merigold, amie de Geralt (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "無畏的梅麗葛德",
          "tr": "Merigold l'Intrépide",
          "note": "Surnom ironique de Triss Merigold (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "迪科斯徹",
          "tr": "Sigismond Dijkstra",
          "note": "Sigismond Dijkstra, espion de Redania (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "瑪蒂",
          "tr": "Marti",
          "note": "Marti Sodergren, guérisseuse (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "猴子",
          "tr": "Singe",
          "note": "Singe, injure contre les Nordiques (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "梅麗葛德",
          "tr": "Merigold",
          "note": "Merigold, patronyme de la sorcière (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "瑪蒂·索德格倫",
          "tr": "Marti Sodergren",
          "note": "Marti Sodergren, guérisseuse (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Female"
        },
        {
          "raw": "亞當",
          "tr": "Adam",
          "note": "Adam Pangratt, mercenaire dit Adieu (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "史凱倫",
          "tr": "Skellen",
          "note": "Skellen, patronyme de l'espion Stefan (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "史提芬",
          "tr": "Stefan",
          "note": "Stefan, prénom de l'espion Skellen (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "灰林鵠",
          "tr": "Chat-huant",
          "note": "Chat-huant, surnom de Stefan Skellen (The Witcher, roman).",
          "verdict": "corriger",
          "gender": "Male"
        }
      ]
    },
    {
      "id": "bloc10",
      "corrige": true,
      "title": "Bloc 10 · Vol 10 : Monster Hunter : le Nouveau Continent, Zorah Magdaros et le Leshen",
      "capture": "295 fiches (258 terms + 37 personnages). Verdicts : 161 corriger / 134 garder.",
      "observations": [
        "notes-bloc-10.py  -  vol 10 Monster Hunter : le Nouveau Continent (ch675-784) (16/11/2026)",
        "Canon MH vérifié (noms EN officiels) : Shagaru Magala (天廻龙, PAS Gore), Mizutsune (泡狐龙,",
        "PAS Tigrex), Great Jagras (大凶豺龙, PAS Barroth), Tobi-Kadachi (飛雷龍), Coral Highlands,",
        "Rotten Vale (瘴气之谷), Wildspire Waste (大蚁冢荒地), Astera (星辰据点), Scoutflies (导虫),",
        "Plunderers (山谷掠夺族), Plunderblade (掠夺刀), Charge Blade (盾斧), Slinger (投射器),",
        "Max Potion (秘药), Furious Rajang (激昂金狮子), Spirit Roundslash / Foresight Slash /",
        "Spirit Helm Breaker (katana), Second Fleet Master (二期团团长), Wingdrake, Lynian (兽人),",
        "Aptonoth (草食龙). Introuvables texte : 痺賊龍/大痺賊龍 -> descriptif paralytique ;",
        "咆哮龙 = variante OCR de 轰龙 (Tigrex). Faux démasqués : Smarag, Vyke (Elden Ring !),",
        "Calico Kitten, Wyadkins, Aknosom sur Pukei-Pukei, Brachydios sur 轰龙, Nargacuga.",
        "Croisements confirmés par contexte : Bolton (GoT), Bête du clergé (Bloodborne), baron",
        "cormoran, Raffard le Blanc, Eithné reine aux yeux d'argent (Brokilone), 无心流 = Sans-Cœur."
      ],
      "terms": [
        {
          "raw": "自然神",
          "tr": "divinité de la nature",
          "note": "Concept de nature divinisée (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "生长力",
          "tr": "Force de croissance",
          "note": "Pouvoir de régénération végétale (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "白色拉法德",
          "tr": "Raffard le Blanc",
          "note": "Décoction Raffard le Blanc du sorceleur ; dans le roman, uniquement la potion (The Witcher).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "巫医",
          "tr": "Guérisseur",
          "note": "Soigneur rituel de la Commission (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狩猎小刀",
          "tr": "couteau de chasse",
          "note": "Lame de base du chasseur (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "虚空海",
          "tr": "mer du vide",
          "note": "Brume océanique d'un autre monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "王城",
          "tr": "citadelle royale",
          "note": "Cité royale du royaume de Schrade (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "大剑技法・空中蓄力斩",
          "tr": "Technique de l'espadon : entaille chargée aérienne",
          "note": "Coup chargé du grand espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "魔法封印",
          "tr": "sceau magique",
          "note": "Scellement d'origine magique (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "太刀技法・气刃大回旋",
          "tr": "Technique du katana : Spirit Roundslash",
          "note": "Coup circulaire de lame d'esprit (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "太刀技法・见切斩",
          "tr": "Technique du katana : Foresight Slash",
          "note": "Esquive tranchante du katana (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "飞龙",
          "tr": "wyvern",
          "note": "Wyvern volante du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "龙枪",
          "tr": "lance du dragon",
          "note": "Arme héroïque du royaume de Schrade (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "刺猬",
          "tr": "hérisson",
          "note": "Petit mammifère à piques (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "金色护罩",
          "tr": "Barrière dorée (bouclier d'énergie Isu)",
          "note": "Bouclier doré d'origine Isu (Assassin's Creed, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "三花小猫",
          "tr": "chaton calico",
          "note": "Chatte tricolore exploratrice (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "导虫",
          "tr": "Scoutflies",
          "note": "Essaim guidant le chasseur (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "斗气爆发",
          "tr": "Explosion d'aura de combat",
          "note": "Débordement d'aura de combat (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "兴奋剂",
          "tr": "Stimulants",
          "note": "Drogue dopante des chasseurs (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "弩炮",
          "tr": "balliste",
          "note": "Arme de siège à traits (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "蜘蛛网",
          "tr": "toile d'araignée",
          "note": "Soie servant à confectionner (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "随从猫",
          "tr": "Palico",
          "note": "Compagnon félin du chasseur (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "强化暴风雪",
          "tr": "Blizzard amélioré",
          "note": "Sort de glace amplifié (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "强化雷霆",
          "tr": "Coup de tonnerre amélioré",
          "note": "Sort de foudre amplifié (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "兽人种",
          "tr": "Lynian",
          "note": "Race féline des Felynes (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "多肺",
          "tr": "poumons multiples",
          "note": "Organes respiratoires multiples (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "灭尽龙的骨刺",
          "tr": "Piques de Nergigante",
          "note": "Piques du tueur d'anciens (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎猫",
          "tr": "chat chasseur",
          "note": "Félin chasseur du chasseur (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "猎魔人挂坠",
          "tr": "médaillon de sorceleur",
          "note": "Bijou détecteur de magie (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "地鸣",
          "tr": "grondement de la terre",
          "note": "Séisme annonciateur du Tigrex (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "水冷弹",
          "tr": "Munitions à eau",
          "note": "Munition refroidissante d'arquebuse (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "轰龙咆哮",
          "tr": "rugissement de Tigrex",
          "note": "Cri assourdissant du Tigrex (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "苇名忍者",
          "tr": "shinobi d'Ashina",
          "note": "Espion combattant du clan d'Ashina (Sekiro, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "玄武",
          "tr": "Genbu, la Tortue noire",
          "note": "Tortue noire divine (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "下段",
          "tr": "Position basse",
          "note": "Garde basse du sabre (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "灭尽龙皮",
          "tr": "Peau de Nergigante",
          "note": "Cuir du tueur d'anciens (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "野风",
          "tr": "vent sauvage",
          "note": "Brise traversant les terres (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "小猫头盔",
          "tr": "casque de chaton",
          "note": "Heaume félin de recette (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狼牙棒",
          "tr": "Kanabō (club à pointes)",
          "note": "Massue à pointes japonaise (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "工坊区",
          "tr": "Quartier des ateliers",
          "note": "Zone de forge d'Astera (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "银眼女王",
          "tr": "Reine aux yeux d'argent",
          "note": "Titre d'Eithné, reine de Brokilone (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "布洛克莱昂大森林",
          "tr": "Forêt de Brokilone",
          "note": "Forêt sacrée des dryades de Brokilone (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "新大陆调查团",
          "tr": "Commission de recherche du Nouveau Monde",
          "note": "Expédition d'étude du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "幻兽",
          "tr": "Bête mystique",
          "note": "Créature divine du bestiaire (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙鳞腿甲",
          "tr": "Armure de jambe en écailles de dragon",
          "note": "Jambières d'écailles de wyvern (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "大剑技法",
          "tr": "Technique de l'espadon",
          "note": "Style de combat du grand espadon (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "斗气光焰",
          "tr": "flammes d'aura de combat",
          "note": "Flammes émanant de l'aura (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "流火刃",
          "tr": "Sans-Cœur : lame de feu courant",
          "note": "Technique mêlant Igni et lame d'air (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "神职人员野兽",
          "tr": "Bête du clergé",
          "note": "Monstre géant du pont de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "黄刃",
          "tr": "lame jaune",
          "note": "Palier d'esprit du katana (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "气刃突刺",
          "tr": "Poussée de la lame spirituelle",
          "note": "Estoc de lame d'esprit du katana (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "太刀技法",
          "tr": "Technique du katana",
          "note": "Style de combat du katana (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "白刃",
          "tr": "lame blanche",
          "note": "Palier d'esprit du katana (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "猎人武器",
          "tr": "Arme de chasseur",
          "note": "Équipement du chasseur (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "蓝蘑菇",
          "tr": "Champignon bleu",
          "note": "Champignon récoltable (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "秘药",
          "tr": "Max Potion",
          "note": "Potion de soin ultime (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "蛮颚龙的火炎袋",
          "tr": "Poche à flammes d'Anjanath",
          "note": "Organe à combustible d'Anjanath (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "古代树",
          "tr": "Arbre ancien",
          "note": "Arbre géant de la forêt ancienne (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "轻弩炮",
          "tr": "Light Bowgun",
          "note": "Arme de tir légère (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "爆弹枪",
          "tr": "Bolter",
          "note": "Arme à projectiles des Astartes (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "重弩炮",
          "tr": "Heavy Bowgun",
          "note": "Arme de tir lourde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "旧大陆",
          "tr": "Ancien Monde",
          "note": "Terre d'origine de la guilde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "棘刺",
          "tr": "piques",
          "note": "Pointes défensives d'un monstre (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "破棘灭尽旋·天",
          "tr": "Spirale d'éradication brise-pique : Ciel",
          "note": "Attaque signature imitant le Nergigante (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "真·蓄力斩",
          "tr": "vraie entaille chargée",
          "note": "Coup chargé du grand espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "强·蓄力斩",
          "tr": "entaille chargée puissante",
          "note": "Coup chargé du grand espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "蓄力斩",
          "tr": "entaille chargée",
          "note": "Coup chargé du grand espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "闪光虫笼",
          "tr": "cage à insectes aveuglants",
          "note": "Cage à insectes aveuglants (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙玉",
          "tr": "Cristal de veine de dragon",
          "note": "Minerai draconique rare (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "古龙宝玉",
          "tr": "Joyau dragon ancien",
          "note": "Gemme rare d'Elder Dragon (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "狩猎猫",
          "tr": "Palico de chasse",
          "note": "Félin compagnon de chasse (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙排",
          "tr": "Steak de dragon",
          "note": "Viande grillée de cantine (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "重弩",
          "tr": "Heavy Bowgun",
          "note": "Arme de tir lourde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "轻弩",
          "tr": "Light Bowgun",
          "note": "Arme de tir légère (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "随机传送术",
          "tr": "sorte de téléportation aléatoire",
          "note": "Sort de déplacement instantané (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "毒妖鸟",
          "tr": "Pukei-Pukei",
          "note": "Wyvern cracheur de poison (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "强化器官知识",
          "tr": "Connaissance améliorée des organes",
          "note": "Savoir anatomique étendu (Warhammer 40K, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "学派知识",
          "tr": "Connaissances scolaires",
          "note": "Savoir de l'École de l'Ours (The Witcher, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "套装效果",
          "tr": "connaissances de l'École",
          "note": "Effet d'armure complète (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "怪物精髓",
          "tr": "bonus d'ensemble",
          "note": "Matériau rare de monstre (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "调查点数",
          "tr": "Points d'enquête",
          "note": "Monnaie de la Commission (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "古龙之血",
          "tr": "sang de dragon ancien",
          "note": "Matériau rare d'Elder Dragon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "风漂龙",
          "tr": "Legiana",
          "note": "Wyvern des cimes enneigées (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "登龙剑",
          "tr": "Spirit Helm Breaker",
          "note": "Frappe descendante du katana (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "蛮颚龙",
          "tr": "Anjanath",
          "note": "Theropode agressif territorial (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "二期团团长",
          "tr": "Second Fleet Master",
          "note": "Forgeron chauve de la deuxième flotte (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "元气饮料",
          "tr": "Boisson énergisante",
          "note": "Boisson anti-sommeil (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "植生研究所",
          "tr": "Centre de recherche botanique",
          "note": "Serre de culture d'Astera (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "武器与山猫亭",
          "tr": "La cantine",
          "note": "Taverne d'Astera tenue par le Chef (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "二名怪物",
          "tr": "monstre Deviant",
          "note": "Monstre variante nommée (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "雌火龙套装",
          "tr": "armure Rathian",
          "note": "Armure forgée en cuir de Rathian (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "古龙种",
          "tr": "Dragon ancien",
          "note": "Catégorie supérieure du bestiaire (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "古代树森林",
          "tr": "Forêt ancienne",
          "note": "Jungle primaire du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "星辰据点",
          "tr": "Astera",
          "note": "Camp principal de la Commission (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "火药草",
          "tr": "herbe à poudre",
          "note": "Plante à poudre de base (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "泥鱼龙",
          "tr": "Jyuratodus",
          "note": "Wyvern des marécages boueux (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "第四期团",
          "tr": "Quatrième flotte",
          "note": "Expédition de chercheurs (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙人族",
          "tr": "Wyverian",
          "note": "Peuple ancien à longue vie (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "冷饮",
          "tr": "Boisson fraîche",
          "note": "Boisson anti-chaleur du désert (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "烈爪",
          "tr": "Griffes féroces",
          "note": "Nom deviant du premier Anjanath (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "击龙枪",
          "tr": "Dragonator",
          "note": "Arme de siège héroïque (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "瘴气之谷",
          "tr": "Rotten Vale",
          "note": "Vallée d'os de l'ouest (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "行翼龙",
          "tr": "Wingdrake",
          "note": "Petit dragon volant en bande (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "迪斯卡托尔",
          "tr": "Teostra",
          "note": "Nom complet du dieu braise (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "炎王龙",
          "tr": "Teostra",
          "note": "Elder Dragon de feu (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "团徽",
          "tr": "Insigne de guilde",
          "note": "Emblème de la Commission (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "大蚁冢",
          "tr": "Wildspire Waste",
          "note": "Désert à termitières géantes (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "大蚁冢荒地",
          "tr": "Wildspire Waste",
          "note": "Désert à termitières géantes (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "大衮神殿",
          "tr": "Temple de Dagon",
          "note": "Ruines du dieu poisson (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "烈爪蛮颚龙的分泌腺",
          "tr": "glande de l'Anjanath Griffes féroces",
          "note": "Organe à combustible du deviant (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "新大陆",
          "tr": "Nouveau Monde",
          "note": "Terre d'outre-mer de la guilde (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙牙",
          "tr": "Dent de dragon",
          "note": "Vestige de monstre (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙血",
          "tr": "Sang de dragon",
          "note": "Matériau de monstre polyvalent (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "麒麟苍角",
          "tr": "Corne d'azur Qilin",
          "note": "Corne rare du cheval divin (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "龙属性",
          "tr": "Élément d'affinité draconique",
          "note": "Énergie anti-Elder Dragon (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "空中蓄力斩",
          "tr": "entaille chargée aérienne",
          "note": "Coup chargé du grand espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "铁山靠",
          "tr": "tacle d'épaule",
          "note": "Choc d'épaule d'arts martiaux (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "兽龙种",
          "tr": "Wyverne brute",
          "note": "Espèce de wyvern terrestre (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "山谷掠夺族",
          "tr": "Plunderers",
          "note": "Tribu féline pillarde de la vallée (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "附钢甲片皮手套",
          "tr": "Gantelets en cuir plaqué acier",
          "note": "Gants de chasseur artisanal (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "苍角",
          "tr": "corne azur Kirin",
          "note": "Corne rare du cheval divin (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "圣颂腺体",
          "tr": "glande d'hymne sacré",
          "note": "Organe vocal du Mizutsune (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "龙鳞",
          "tr": "Écaille de dragon",
          "note": "Matériau de monstre polyvalent (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "掠夺刀",
          "tr": "Plunderblade",
          "note": "Outil Palico de la tribu pillarde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "龙皮",
          "tr": "Peau de dragon",
          "note": "Matériau de monstre polyvalent (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "精髓",
          "tr": "Essence",
          "note": "Substance rare du monstre (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "无心流·大切断",
          "tr": "Sans-Cœur : Grande coupure",
          "note": "École Sans-Cœur, coupe majeure (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "红刃状态",
          "tr": "état de lame rouge",
          "note": "Palier maximal d'esprit du katana (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "龙病",
          "tr": "Le mal du dragon",
          "note": "Maladie propagée par les anciens (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "气刃大回旋",
          "tr": "Spirit Roundslash",
          "note": "Coup circulaire de lame d'esprit (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "斗气",
          "tr": "aura de combat",
          "note": "Énergie martiale du corps (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "轰龙",
          "tr": "Tigrex",
          "note": "Wyvern rugissant prédateur (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "咆哮龙",
          "tr": "Tigrex",
          "note": "Wyvern rugissant prédateur (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "兽人",
          "tr": "Lynian",
          "note": "Race féline des Felynes (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "龙属性能量",
          "tr": "Énergie draconique",
          "note": "Force de l'élément dragon (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "古龙",
          "tr": "dragon ancien",
          "note": "Catégorie supérieure du bestiaire (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "电光一闪",
          "tr": "éclair fulgurant",
          "note": "Assaut électrique fulgurant (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "浊流·灭",
          "tr": "Torrent vicié : Annihilation",
          "note": "Souffle destructeur d'un ancien (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "other"
        },
        {
          "raw": "新大陸",
          "tr": "Nouveau Monde",
          "note": "Terre d'outre-mer de la guilde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "調查團據點",
          "tr": "camp de la Commission de recherche",
          "note": "Camp de base de la Commission (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "新大陸生物圖鑒",
          "tr": "Guide des créatures du Nouveau Monde",
          "note": "Inventaire faunique de l'expédition (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "預兆蜻蜓",
          "tr": "Libellule de Présage",
          "note": "Insecte annonciateur de dangers (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "草食龍",
          "tr": "Aptonoth",
          "note": "Herbivore placide en troupeau (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "導蟲",
          "tr": "Scoutflies",
          "note": "Essaim guidant le chasseur (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "蠻顎龍",
          "tr": "Anjanath",
          "note": "Theropode agressif territorial (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "古龍",
          "tr": "Dragon Ancien",
          "note": "Catégorie supérieure du bestiaire (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "行翼龍",
          "tr": "Wingdrake",
          "note": "Petit dragon volant en bande (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "酸翼龍",
          "tr": "wingdrake acide",
          "note": "Wingdrake charognard de lave (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "古龍渡",
          "tr": "Migration des Dragons Anciens",
          "note": "Période de migration des anciens (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "飛散核桃",
          "tr": "Noix Explosive",
          "note": "Noix à fragments explosifs (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "毒妖鳥",
          "tr": "Pukei-Pukei",
          "note": "Wyvern cracheur de poison (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "滅盡龍",
          "tr": "Nergigante",
          "note": "Elder Dragon éliminateur d'anciens (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "內魯基伽特",
          "tr": "Nergigante",
          "note": "Nom complet du Nergigante (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "濁流·滅",
          "tr": "Torrent vicié : Annihilation",
          "note": "Souffle destructeur d'un ancien (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "輕身術呼吸法",
          "tr": "Respiration de Légèreté",
          "note": "Respiration martiale de légèreté (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "破棘滅盡旋·天",
          "tr": "Spirale d'éradication brise-pique : Ciel",
          "note": "Attaque signature imitant le Nergigante (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "空中蓄力斬",
          "tr": "entaille chargée aérienne",
          "note": "Coup chargé du grand espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "調查團",
          "tr": "Commission de recherche",
          "note": "Expédition d'étude du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "金獅子",
          "tr": "Rajang",
          "note": "Bête simiesque foudroyante (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "新大陸調查團",
          "tr": "Commission de recherche du Nouveau Monde",
          "note": "Expédition d'étude du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "生態研究所",
          "tr": "Institut d'Études Écologiques",
          "note": "Bureau d'études des monstres (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "電光一閃",
          "tr": "Éclair Fulgurant",
          "note": "Assaut électrique fulgurant (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "technique"
        },
        {
          "raw": "破壞神的化身",
          "tr": "Incarnation du Dieu de la Destruction",
          "note": "Surnom terrifiant du Rajang (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "金色羅刹",
          "tr": "Rakshasa doré",
          "note": "Surnom du Rajang en furie (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "瘴氣之谷",
          "tr": "Rotten Vale",
          "note": "Vallée d'os de l'ouest (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "艾露貓",
          "tr": "Felyne",
          "note": "Race de félins compagnons (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "痹賊龍",
          "tr": "wyverne paralytique",
          "note": "Créature paralysante du bestiaire (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "轟龍",
          "tr": "Tigrex",
          "note": "Wyvern rugissant prédateur (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "隨從貓契約",
          "tr": "contrat de Palico",
          "note": "Pacte liant un Palico (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "狩獵貓",
          "tr": "Palico de chasse",
          "note": "Félin compagnon de chasse (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "星辰據點",
          "tr": "Astera",
          "note": "Camp principal de la Commission (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "橡果貓鎧甲",
          "tr": "Armure de Chat au Gland",
          "note": "Recette d'armure féline en gland (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "覆面騎士盔",
          "tr": "heaume de chevalier masqué",
          "note": "Recette de heaume félin masqué (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "大袞神殿",
          "tr": "Temple de Dagon",
          "note": "Ruines du dieu poisson (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "陸珊瑚台地",
          "tr": "Coral Highlands",
          "note": "Cimes coralliennes du nord-est (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "古代樹森林",
          "tr": "Forêt ancienne",
          "note": "Jungle primaire du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "古龍種",
          "tr": "Espèce de Dragon Ancien",
          "note": "Catégorie supérieure du bestiaire (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "掠奪刀",
          "tr": "Plunderblade",
          "note": "Outil Palico de la tribu pillarde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "瘴氣",
          "tr": "Miasme",
          "note": "Brume toxique de la vallée (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "other"
        },
        {
          "raw": "德特爾",
          "tr": "Dettler",
          "note": "Tribu féline indigène du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "山谷掠奪族",
          "tr": "Plunderers",
          "note": "Tribu féline pillarde de la vallée (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "organization"
        },
        {
          "raw": "大痹賊龍",
          "tr": "grande wyverne paralytique",
          "note": "Créature paralysante du bestiaire (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "龍人族",
          "tr": "Wyverian",
          "note": "Peuple ancien à longue vie (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "泡狐龍",
          "tr": "Mizutsune",
          "note": "Wyvern lézard bulleur d'eau (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "雌火龍",
          "tr": "Rathian",
          "note": "Wyvern reine des terres (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "舊大陸",
          "tr": "Ancien Monde",
          "note": "Terre d'origine de la guilde (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "操蟲棍",
          "tr": "Insect Glaive",
          "note": "Arme de chasse à insecte (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "炎王龍",
          "tr": "Teostra",
          "note": "Elder Dragon de feu (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "大蟻塚荒地",
          "tr": "Wildspire Waste",
          "note": "Désert à termitières géantes (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "大凶豺龍",
          "tr": "Great Jagras",
          "note": "Chef des meutes de Jagras (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "再生殼",
          "tr": "Carapace de Régénération",
          "note": "Carapace à régénération rapide (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "寶玉",
          "tr": "Joyau",
          "note": "Gemme rare de monstre (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "尖爪",
          "tr": "Griffe Pointue",
          "note": "Serre pointue récoltable (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "元氣飲料",
          "tr": "Boisson Énergisante",
          "note": "Boisson anti-sommeil (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "古修雷特王城",
          "tr": "citadelle de Schrade",
          "note": "Capitale déchue du royaume de Schrade (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "黑龍槍",
          "tr": "Lance du Dragon Noir",
          "note": "Relique anti-dragon noir (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "大地龍脈",
          "tr": "Everstream",
          "note": "Flux d'énergie du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "禦神體",
          "tr": "Corps du Dieu Gardien",
          "note": "Objet sacré abritant un dieu (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "脈衝彎刀",
          "tr": "Sabre à Impulsions",
          "note": "Lame à ondes de choc (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "飛雷龍",
          "tr": "Tobi-Kadachi",
          "note": "Wyvern écureuil des forêts (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "超解",
          "tr": "Super décharge élémentaire (SAED)",
          "note": "Décharge élémentaire ultime (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "傳統染色球",
          "tr": "Sphères de peinture traditionnelles",
          "note": "Outil de marquage de monstres (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "公會",
          "tr": "Guilde",
          "note": "Organisation des chasseurs (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "牙龍種",
          "tr": "wyverne à crocs",
          "note": "Espèce de wyvern à crocs (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "投射器",
          "tr": "Slinger",
          "note": "Lance-pierres du chasseur (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "回旋鏢",
          "tr": "Boomerang",
          "note": "Arme de jet du Palico (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "盾斧",
          "tr": "Charge Blade",
          "note": "Arme hybride lame et bouclier (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "超高出力屬性解放斬",
          "tr": "Super Amped Elemental Discharge (SAED)",
          "note": "Décharge élémentaire ultime (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "聖頌腺體",
          "tr": "glande d'hymne sacré",
          "note": "Organe vocal du Mizutsune (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "布洛克萊昂大森林",
          "tr": "Forêt de Brokilone",
          "note": "Forêt sacrée des dryades de Brokilone (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "location"
        },
        {
          "raw": "飛龍",
          "tr": "Wyvernes",
          "note": "Wyvernes volantes du bestiaire (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "獸人",
          "tr": "Lynian",
          "note": "Race féline des Felynes (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "龍病",
          "tr": "Mal du Dragon",
          "note": "Maladie propagée par les anciens (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "鬥氣",
          "tr": "aura de combat",
          "note": "Énergie martiale du corps (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "轟龍咆哮",
          "tr": "rugissement de Tigrex",
          "note": "Cri assourdissant du Tigrex (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "古龍之血",
          "tr": "sang de dragon ancien",
          "note": "Matériau rare d'Elder Dragon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "蒼角",
          "tr": "corne azur Kirin",
          "note": "Corne rare du cheval divin (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "獵人公會",
          "tr": "Guilde des Chasseurs",
          "note": "Organisation des chasseurs (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "organization"
        },
        {
          "raw": "冷飲",
          "tr": "Boisson Fraîche",
          "note": "Boisson anti-chaleur du désert (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "工坊區",
          "tr": "Quartier des Ateliers",
          "note": "Zone de forge d'Astera (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "location"
        },
        {
          "raw": "早複護石",
          "tr": "Amulette de Régénération Précoce",
          "note": "Charme accélérant la guérison (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "火藥草",
          "tr": "herbe à poudre",
          "note": "Plante à poudre de base (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "輕弩",
          "tr": "Light Bowgun",
          "note": "Arme de tir légère (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "凶豺龍",
          "tr": "Jagras",
          "note": "Petit prédateur de meute (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "鸕鶿男爵",
          "tr": "Baron Cormoran",
          "note": "Aristocrate maudit en cormoran (The Witcher, roman).",
          "verdict": "garder",
          "cat": "title"
        },
        {
          "raw": "烈爪蠻顎龍",
          "tr": "Anjanath Griffes féroces",
          "note": "Anjanath deviant, premier 二名 (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "麒麟蒼角",
          "tr": "corne azur Kirin",
          "note": "Corne rare du cheval divin (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "黑龍",
          "tr": "dragon noir",
          "note": "Surnom du Fatalis de Schrade (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "藍蘑菇",
          "tr": "Champignon bleu",
          "note": "Champignon récoltable (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "神職人員野獸",
          "tr": "Bête du clergé",
          "note": "Monstre géant du pont de Yharnam (Bloodborne, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "氣刃大回旋",
          "tr": "Spirit Roundslash",
          "note": "Coup circulaire de lame d'esprit (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "野風",
          "tr": "vent sauvage",
          "note": "Brise traversant les terres (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "水冷彈",
          "tr": "Munition à refroidissement hydrique",
          "note": "Munition refroidissante d'arquebuse (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "獸人種",
          "tr": "Lynian (race)",
          "note": "Race féline des Felynes (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "鬥氣技巧",
          "tr": "techniques d'aura de combat",
          "note": "Arts martiaux de l'aura de combat (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "龍槍",
          "tr": "lance du dragon",
          "note": "Arme héroïque du royaume de Schrade (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "title"
        },
        {
          "raw": "鬥氣光焰",
          "tr": "flammes d'aura de combat",
          "note": "Flammes émanant de l'aura (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "火龍套裝",
          "tr": "Armure de Rathalos",
          "note": "Armure forgée en cuir de Rathalos (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "鬥氣爆發",
          "tr": "Explosion d'aura de combat",
          "note": "Débordement d'aura de combat (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "鐵山靠",
          "tr": "tacle d'épaule",
          "note": "Choc d'épaule d'arts martiaux (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "氣光",
          "tr": "éclat d'aura",
          "note": "Éclat lumineux de l'aura (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "回復蜜蟲",
          "tr": "Abeille-Miel Régénératrice",
          "note": "Insecte butineur rédempteur (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "蓄力斬",
          "tr": "entaille chargée",
          "note": "Coup chargé du grand espadon (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "地脈能量",
          "tr": "énergie des veines terrestres",
          "note": "Énergie des veines terrestres (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "龍屬性",
          "tr": "Élément Dragon",
          "note": "Énergie anti-Elder Dragon (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "滅盡龍的寶玉",
          "tr": "Gemme de Nergigante",
          "note": "Gemme rare du tueur d'anciens (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "雄火龍",
          "tr": "Rathalos",
          "note": "Wyvern roi des cieux (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "鬥氣硬化",
          "tr": "durcissement d'aura",
          "note": "Armure d'aura défensive (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "投射器鉤鎖",
          "tr": "grappin du Slinger",
          "note": "Grappin du lance-pierres (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technology"
        },
        {
          "raw": "龍屬性能量",
          "tr": "énergie élémentaire dragon",
          "note": "Force de l'élément dragon (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "technology"
        },
        {
          "raw": "飛龍種",
          "tr": "wyverne volante",
          "note": "Espèce de wyvern volante (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "閃光蟲",
          "tr": "Flashfly",
          "note": "Insecte produisant l'éclat (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "回復藥",
          "tr": "Potion de Récupération",
          "note": "Breuvage de soin standard (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "item"
        },
        {
          "raw": "秘藥",
          "tr": "Max Potion",
          "note": "Potion de soin ultime (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "item"
        },
        {
          "raw": "紅刃狀態",
          "tr": "état de lame rouge",
          "note": "Palier maximal d'esprit du katana (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "technique"
        },
        {
          "raw": "龍血",
          "tr": "sang de dragon",
          "note": "Matériau de monstre polyvalent (Monster Hunter, roman).",
          "verdict": "corriger",
          "cat": "species"
        },
        {
          "raw": "獨角獸",
          "tr": "Licorne",
          "note": "Cheval divin, surnom du Kirin (Monster Hunter, roman).",
          "verdict": "garder",
          "cat": "species"
        },
        {
          "raw": "熊學派宗師級盔甲",
          "tr": "Armure de grand maître de l'École de l'Ours",
          "note": "Armure ultime du sorceleur ours (The Witcher, roman).",
          "verdict": "corriger",
          "cat": "item"
        }
      ],
      "characters": [
        {
          "raw": "内鲁基伽特",
          "tr": "Nergigante",
          "note": "Elder Dragon éliminateur d'anciens (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "加菲",
          "tr": "Garfield",
          "note": "Palico de Wind, gourmand (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "小杰克",
          "tr": "Petit Jack",
          "note": "Chasseur novice guide de Lann (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "总司令",
          "tr": "Commander",
          "note": "Chef charismatique de la Commission (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "蜜露",
          "tr": "Honeydew",
          "note": "Chatte Grimalkyne de la Rotten Vale (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "天廻龙",
          "tr": "Shagaru Magala",
          "note": "Elder Dragon divin ailé (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "远古蛇王龙",
          "tr": "Dalamadur",
          "note": "Serpent colossal légendaire (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "艾登",
          "tr": "Aiden",
          "note": "Chasseur vétéran du premier film (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "泰奥·迪斯卡托尔",
          "tr": "Teostra",
          "note": "Elder Dragon de feu (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "烈爪蛮颚龙",
          "tr": "Grands Jagras enragés",
          "note": "Anjanath deviant, premier 二名 (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "灭尽龙",
          "tr": "Nergigante",
          "note": "Elder Dragon éliminateur d'anciens (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "金狮子",
          "tr": "Rajang",
          "note": "Bête simiesque foudroyante (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "德特尔",
          "tr": "Dettler",
          "note": "Tribu féline indigène du Nouveau Monde (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "艾露猫",
          "tr": "Felyne",
          "note": "Race de félins compagnons (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "雌火龙",
          "tr": "Rathian",
          "note": "Wyvern reine des terres (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "雄火龙",
          "tr": "Rathalos",
          "note": "Wyvern roi des cieux (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "绒布球",
          "tr": "Boule de velours",
          "note": "Chatte calico exploratrice (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "麒麟",
          "tr": "Kirin",
          "note": "Elder Dragon éclair, cheval céleste (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "小傑克",
          "tr": "Petit Jack",
          "note": "Chasseur novice guide de Lann (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "總司令",
          "tr": "Commander",
          "note": "Chef charismatique de la Commission (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "大团长",
          "tr": "Field Team Leader",
          "note": "Chef des équipes de terrain d'Astera (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "破坏神的化身",
          "tr": "Incarnation du Dieu de la Destruction",
          "note": "Surnom terrifiant du Rajang (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "絨布球",
          "tr": "Boule de velours",
          "note": "Chatte calico exploratrice (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "大團長",
          "tr": "Field Team Leader",
          "note": "Chef des équipes de terrain d'Astera (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "遠古蛇王龍",
          "tr": "Dalamadur",
          "note": "Serpent colossal légendaire (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "原野大師",
          "tr": "Maître des Plaines",
          "note": "Experte en survie de la première flotte (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "豆丁龍人族老頭",
          "tr": "Vieux Wyverian",
          "note": "Savant wyverien de petite taille (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "所長",
          "tr": "Directeur",
          "note": "Chef des recherches écologiques (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "龍人族的操蟲棍獵人",
          "tr": "Chasseur Wyverian à l'Insect Glaive",
          "note": "Légende wyveriane de la première flotte (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "傑克",
          "tr": "Jack",
          "note": "Ancêtre du petit Jack, homonymie (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "二期團團長",
          "tr": "Second Fleet Master",
          "note": "Forgeron chauve de la deuxième flotte (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Male"
        },
        {
          "raw": "蓋伊",
          "tr": "Guy",
          "note": "Wyverian chasseur errant de la 1re flotte (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "銀眼女王",
          "tr": "Reine aux Yeux d'Argent",
          "note": "Titre d'Eithné, reine de Brokilone (The Witcher, roman).",
          "verdict": "garder",
          "gender": "Female"
        },
        {
          "raw": "料理長",
          "tr": "Chef cuisinier",
          "note": "Chef wyverien de la Cantine (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Undecided"
        },
        {
          "raw": "小老頭",
          "tr": "Petit Vieux",
          "note": "Savant wyverien de petite taille (Monster Hunter, roman).",
          "verdict": "garder",
          "gender": "Male"
        },
        {
          "raw": "激昂金獅子",
          "tr": "Furious Rajang",
          "note": "Rajang enragé à la crinière dorée (Monster Hunter, roman).",
          "verdict": "corriger",
          "gender": "Undecided"
        },
        {
          "raw": "波頓",
          "tr": "Bolton",
          "note": "Maison traîtresse de Fort Terreur (Game of Thrones, roman).",
          "verdict": "garder",
          "gender": "Male"
        }
      ]
    }
  ],
  "aSuivre": [
    "Import : le CSV corrigé (bouton de téléchargement) s'importe dans l'appli ; l'import écrase les 7017 traductions et notes restantes, aucune action manuelle. Les 62 fiches supprimées ne sont plus dans le CSV : si elles persistent côté appli après import, c'est une entrée auto de l'appli à supprimer manuellement dans son glossaire.",
    "Correctif v2.17 (19/11/2026, signalement de Shenn) : 15 fiches renotées après relecture du contexte d'apparition (règle : la note s'écrit toujours après avoir lu le passage, jamais d'attribution par défaut). Declan (德克兰) et Sir Herbert (赫伯特爵士) sont des figures d'un souvenir de dix mille ans des Emperor's Children, pas des compagnons de Lann ; 熊老 = Jeor Mormont, le Vieil Ours, lord Commandant de la Garde de Nuit ; Kevin, sire Zak, Yannick, 与一郎/与次郎, Dodge, Divon, Pengke, Eratos, Neville : rôles réels notés (insurgés et garnison de Vergen, garde et escorte de Cintra, milice des Treize Cerisiers, patrouille naine des Monts Amell,etc.). 3 traductions corrigées : Vieil Ours, Sir Herbert, Herbert Stammelford. Comptes inchangés : 7017 fiches, 3826 corriger + 3191 garder.",
    "Nettoyage v2.16 (17/11/2026, demande de Shenn) : plus de titres en Personnages. 62 fiches 'titre+nom' redondantes supprimées (le personnage existe déjà à son nom nu : Sorceleur de Lann, Roi Robert, Dame Galadriel, Empereur Emhyr, Princesse Ciri...) ; 33 fiches déplacées de Personnages vers Termes en catégorie 'title' (Reine, Empereur, Sœur, Duc Chasseur, duc Bronibor, Grand Roi Gwyn, seigneur Morteflamme...) ; les épithètes canon restent en Personnages (Dame du Lac, Roi de la Nuit, Seigneur des Cendres, Roi sans Nom, Sorcière d'Izalith), ainsi que les pièges vérifiés (淑女/女士 = la louve Lady de Sansa, 帝皇 = Empereur de l'Humanité 40K).",
    "Correctif v2.15 (17/11/2026, nuit) : la méthode contexte puis canon a été repassée sur les fiches notées 'honnêtes' : Royal Vizima = Bière Royale de Wyzima (canon : Champion de Wyzima, bière légère de TW1/TW3) ; Lobo = Robb Stark (罗伯 translittéré en Lobo par le traducteur FR) ; Perchefreux = Perchoir du Corbeau (乌鸦窝, rendu Perche-freux) ; le Limier = aussi Sandor Clegane (GoT) ; Strenger = futur Baron-Sanglier ; erreur du marathon corrigée : 罗伯 = loup de Letina + Robb Stark, pas Vieux Robert (Sekiro, sous-chaîne de 羅伯特).",
    "Scan v2 (17/11/2026) : l'appli a re-scanné les 200 premiers chapitres, en français dans l'EPUB (jamais couverts par le scan chinois d'origine) : 231 fiches nouvelles notées et traduites ; 6846 anciennes intactes, 14 corrections v2.13 présentes dans l'export ; 2 fiches disparues (Lan Exeter, Sanno Gongen) ré-appendées.",
    "Audit v2.13 (16/11 au soir) : lecture du contexte des chapitres pour les 210 signalements franchise-vs-chapitre ; 14 fiches renotées (Tommen, Bard, potions Maribor/Raffard, katakan, Tokoyo, Lunastra, harnais du Kirin...) ; 196 signalements acquittés (compétences transverses, crossovers, faux matchs).",
    "7079/7079 fiches notées au marathon (rôle puis franchise en fin de note) ; v2.16 : 62 retirées + 33 déplacées, reste 7017 entrées en ligne (1846 Personnages + 5171 Termes). Champs type/gender/category modifiés uniquement par v2.16 (titre -> Termes, catégorie title) ; v2.17 : 15 notes réécrites d'après le contexte + 3 tr corrigés ; raw et chapitre jamais modifiés.",
    "Artefacts IA du glossaire d'origine (termes absents du texte, ex. 亚空间航行, 扬鞭烈马号) : notés honnêtement « entrée générée » plutôt qu'inventés.",
    "Roman terminé dans l'EPUB fusionné (2753 chap.) : pas de mise à jour attendue sauf nouvel export de l'appli."
  ]
};
