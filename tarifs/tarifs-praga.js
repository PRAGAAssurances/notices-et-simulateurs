// ============================================================================
//  TARIFS PRAGA ASSURANCES — FICHIER UNIQUE POUR TOUS LES SIMULATEURS
// ============================================================================
//  Ce fichier est lu par : SUP-PRAGA, PRAGASENIOR, Agent Général,
//  la fiche de liquidation-réversion, le simulateur MALI
//  et le simulateur Prévoyance Stagiaires.
//
//  AJOUTER UNE NOUVELLE ANNÉE (ex. 2028) :
//    1. Dans chaque rubrique ci-dessous, copier le bloc de l'année la plus récente
//       (de « 2027: { » jusqu'à la ligne « }, » qui le ferme).
//    2. Le coller juste en dessous, remplacer 2027 par 2028.
//    3. Remplacer les montants par les nouveaux (point décimal : 12.5 et non 12,5).
//    4. Mettre à jour « miseAJour » ci-dessous.
//    5. Avant ou juste après la mise en ligne, ouvrir la page de contrôle :
//       https://pragaassurances.github.io/notices-et-simulateurs/controle.html
//
//  Une année absente d'une rubrique = « tarifs non encore disponibles »
//  dans le simulateur concerné (aucun calcul faux).
//
//  RÈGLES D'ÉCRITURE : ne pas supprimer les virgules en fin de ligne, ni les
//  accolades { } et crochets [ ]. Le texte après // est un commentaire libre.
// ============================================================================

window.PRAGA_TARIFS = {

  miseAJour: "30/11/2026",
  // --------------------------------------------------------------------------
  // 1. RÉFÉRENTIEL RÉGLEMENTAIRE (une ligne par année)
  //    pass           : plafond annuel de la Sécurité Sociale (€)
  //    plafondRCO     : plafond RCO des agents généraux (€), aussi appelé plafond du
  //                     régime PRAGA (Agent Général et Prévoyance Stagiaires)
  //    valeurPointRCO : valeur du point RCO (€)
  //    Une valeur pas encore connue peut être laissée de côté : on la complète
  //    dès sa publication (ex. 2027 ci-dessous).
  // --------------------------------------------------------------------------
  referentiel: {
    2024: { plafondRCO: 570340 },
    2025: { plafondRCO: 601709 },
    2026: { pass: 48060, plafondRCO: 625777, valeurPointRCO: 0.4123 },
    2027: { plafondRCO: 649557 },   // PASS et valeur du point 2027 à compléter dès publication
  },

  // --------------------------------------------------------------------------
  // 2. FICHE DE LIQUIDATION — RÉVERSION (taux en %)
  //    Le PASS et la valeur du point sont pris dans le référentiel de la même année.
  //    Si l'année en cours manque, la fiche reprend la dernière année disponible
  //    et l'indique clairement.
  // --------------------------------------------------------------------------
  ficheReversion: {
    2026: { tauxReversion: 66, tauxRCS: 4.80, tauxRE: 0.31 },
  },

  // --------------------------------------------------------------------------
  // 3. AGENT GÉNÉRAL — PRAGA 100 %, Rente de conjoint survivant, Rente éducation
  //    anneePlafondRCO : année du plafond RCO retenu (montant lu dans le référentiel)
  //                      — à compter de 2027 : année N-1
  //    anneePASS       : année du PASS servant au forfait 1ère année des nouveaux agents
  //                      — à compter de 2027 : année N-1
  //    plancher        : cotisation minimale annuelle des agents en activité
  //                      (forfait global des 3 contrats), ou null s'il n'y en a pas
  //    taux en % ; tauxEffectif = taux réellement appliqué (contractuel × appel, arrondi)
  // --------------------------------------------------------------------------
  agentGeneral: {
    2026: {
      anneePlafondRCO: 2026,
      anneePASS: 2026,
      plancher: null,
      contrats: [
        { nom: "PRAGA 100 %",                   tauxContractuel: 0.32, tauxAppel: 78, tauxEffectif: 0.25 },
        { nom: "Rente de conjoint survivant",   tauxContractuel: 0.11, tauxAppel: 100, tauxEffectif: 0.11 },
        { nom: "Rente éducation",               tauxContractuel: 0.06, tauxAppel: 100, tauxEffectif: 0.06 },
      ],
    },
    2027: {
      anneePlafondRCO: 2026,
      anneePASS: 2026,
      plancher: { montant: 450, anneeReference: 2025 },
      contrats: [
        { nom: "PRAGA 100 %",                   tauxContractuel: 0.32, tauxAppel: 78, tauxEffectif: 0.25 },
        { nom: "Rente de conjoint survivant",   tauxContractuel: 0.11, tauxAppel: 100, tauxEffectif: 0.11 },
        { nom: "Rente éducation",               tauxContractuel: 0.06, tauxAppel: 100, tauxEffectif: 0.06 },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 4. SUP-PRAGA — cotisations ANNUELLES TTC par bénéficiaire : [ option 200 %, option 300 % ]
  //    parAge     : à compter de 2027, un tarif par âge (âge = année d'effet − année de naissance)
  //                 enfant : enfant à charge jusqu'à 21 ans ; parAge : 21 à 89 ans ; plus90 : 90 ans et plus
  //    parTranche : ancien mode (jusqu'en 2026), 10 tranches d'âge dans l'ordre indiqué
  // --------------------------------------------------------------------------
  supPraga: {
    parAge: {
      2027: {
        enfant: [211.32, 475.68],
        parAge: {
          21: [221.52, 488.64], 22: [225.12, 493.08], 23: [228.72, 497.52], 24: [232.32, 501.96], 25: [235.92, 507.48],
          26: [239.28, 523.2], 27: [242.52, 539.4], 28: [246, 556.08], 29: [249.36, 573.36], 30: [252.96, 591.12],
          31: [256.44, 609.48], 32: [260.04, 628.32], 33: [263.64, 647.76], 34: [267.36, 667.92], 35: [270.12, 684.96],
          36: [273.36, 691.08], 37: [276.72, 697.32], 38: [279.96, 703.56], 39: [283.32, 709.92], 40: [286.8, 716.28],
          41: [290.16, 722.76], 42: [293.64, 729.24], 43: [297.24, 735.84], 44: [300.84, 742.44], 45: [303, 748.32],
          46: [311.28, 770.04], 47: [319.68, 792.36], 48: [328.2, 815.4], 49: [337.08, 839.04], 50: [346.2, 863.4],
          51: [355.56, 888.36], 52: [365.16, 914.16], 53: [375, 940.68], 54: [385.2, 967.92], 55: [394.8, 989.28],
          56: [400.8, 998.16], 57: [406.8, 1007.16], 58: [412.8, 1016.28], 59: [419.04, 1025.4], 60: [425.28, 1034.64],
          61: [431.76, 1043.88], 62: [437.28, 1049.52], 63: [438.36, 1052.64], 64: [439.44, 1055.76], 65: [440.52, 1059],
          66: [441.72, 1062.12], 67: [442.8, 1063.8], 68: [449.4, 1076.52], 69: [456.12, 1089.48], 70: [462.96, 1102.56],
          71: [469.92, 1115.76], 72: [475.68, 1124.04], 73: [487.56, 1130.76], 74: [499.68, 1137.48], 75: [512.16, 1144.32],
          76: [525, 1151.16], 77: [523.56, 1158.84], 78: [529.32, 1165.8], 79: [535.2, 1172.76], 80: [541.08, 1179.84],
          81: [546.96, 1186.92], 82: [553.08, 1194], 83: [559.08, 1201.2], 84: [565.2, 1208.4], 85: [571.44, 1215.72],
          86: [581.16, 1220.64], 87: [592.8, 1245.12], 88: [599.28, 1269.96], 89: [605.88, 1295.4],
        },
        plus90: [612.48, 1321.32],
      },
    },
    parTranche: {
      2026: [
        [195.62, 441.27],   // Enfant à charge (jusqu'à 21 ans)
        [218.45, 469.84],   // 21 à 30 ans
        [250.16, 634.22],   // 31 à 40 ans
        [280.6, 692.92],   // 41 à 50 ans
        [365.57, 915.99],   // 51 à 59 ans
        [404.9, 971.76],   // 60 à 64 ans
        [409.97, 984.97],   // 65 à 69 ans
        [440.41, 1040.74],   // 70 à 74 ans
        [484.8, 1073.02],   // 75 à 79 ans
        [538.07, 1130.27],   // 80 ans et plus
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 5. PRAGASENIOR — cotisations MENSUELLES TTC (le simulateur fait × 12 et la proratisation)
  //    Âge = année d'effet − année de naissance ; une ligne par âge (min = max),
  //    la dernière ligne couvre « et plus » (max: 200).
  //    moins62    : formule 100 %, adhérent principal de moins de 62 ans (tarif individuel)
  //    plus62_100 : formule 100 %, adhérent principal de 62 ans et plus (tarif familial)
  //    options    : surcotisations mensuelles des options 200 % et 300 %
  // --------------------------------------------------------------------------
  pragaSenior: {
    2026: {
      moins62: [
        { min: 0, max: 17, mensuelle: 28.17 },
        { min: 18, max: 18, mensuelle: 28.17 },
        { min: 19, max: 19, mensuelle: 28.17 },
        { min: 20, max: 20, mensuelle: 28.17 },
        { min: 21, max: 21, mensuelle: 31.23 },
        { min: 22, max: 22, mensuelle: 31.23 },
        { min: 23, max: 23, mensuelle: 31.23 },
        { min: 24, max: 24, mensuelle: 31.23 },
        { min: 25, max: 25, mensuelle: 31.23 },
        { min: 26, max: 26, mensuelle: 31.23 },
        { min: 27, max: 27, mensuelle: 31.23 },
        { min: 28, max: 28, mensuelle: 31.23 },
        { min: 29, max: 29, mensuelle: 31.23 },
        { min: 30, max: 30, mensuelle: 31.23 },
        { min: 31, max: 31, mensuelle: 34.29 },
        { min: 32, max: 32, mensuelle: 34.29 },
        { min: 33, max: 33, mensuelle: 34.29 },
        { min: 34, max: 34, mensuelle: 34.29 },
        { min: 35, max: 35, mensuelle: 34.29 },
        { min: 36, max: 36, mensuelle: 34.29 },
        { min: 37, max: 37, mensuelle: 34.29 },
        { min: 38, max: 38, mensuelle: 34.29 },
        { min: 39, max: 39, mensuelle: 34.29 },
        { min: 40, max: 40, mensuelle: 34.29 },
        { min: 41, max: 41, mensuelle: 37.66 },
        { min: 42, max: 42, mensuelle: 37.66 },
        { min: 43, max: 43, mensuelle: 37.66 },
        { min: 44, max: 44, mensuelle: 37.66 },
        { min: 45, max: 45, mensuelle: 37.66 },
        { min: 46, max: 46, mensuelle: 37.66 },
        { min: 47, max: 47, mensuelle: 37.66 },
        { min: 48, max: 48, mensuelle: 37.66 },
        { min: 49, max: 49, mensuelle: 37.66 },
        { min: 50, max: 50, mensuelle: 37.66 },
        { min: 51, max: 51, mensuelle: 54.49 },
        { min: 52, max: 52, mensuelle: 54.49 },
        { min: 53, max: 53, mensuelle: 54.49 },
        { min: 54, max: 54, mensuelle: 54.49 },
        { min: 55, max: 55, mensuelle: 54.49 },
        { min: 56, max: 56, mensuelle: 54.49 },
        { min: 57, max: 57, mensuelle: 54.49 },
        { min: 58, max: 58, mensuelle: 54.49 },
        { min: 59, max: 59, mensuelle: 54.49 },
        { min: 60, max: 60, mensuelle: 54.49 },
        { min: 61, max: 61, mensuelle: 54.49 },
        { min: 62, max: 62, mensuelle: 54.49 },
        { min: 63, max: 63, mensuelle: 54.49 },
        { min: 64, max: 64, mensuelle: 54.49 },
        { min: 65, max: 65, mensuelle: 68.58 },
        { min: 66, max: 66, mensuelle: 68.58 },
        { min: 67, max: 67, mensuelle: 68.58 },
        { min: 68, max: 68, mensuelle: 68.58 },
        { min: 69, max: 69, mensuelle: 68.58 },
        { min: 70, max: 70, mensuelle: 68.88 },
        { min: 71, max: 71, mensuelle: 68.88 },
        { min: 72, max: 72, mensuelle: 68.88 },
        { min: 73, max: 73, mensuelle: 68.88 },
        { min: 74, max: 74, mensuelle: 68.88 },
        { min: 75, max: 75, mensuelle: 78.07 },
        { min: 76, max: 76, mensuelle: 78.07 },
        { min: 77, max: 77, mensuelle: 78.07 },
        { min: 78, max: 78, mensuelle: 78.07 },
        { min: 79, max: 79, mensuelle: 78.07 },
        { min: 80, max: 200, mensuelle: 75.62 },
      ],
      plus62_100: [
        { min: 51, max: 51, mensuelle: 57.38 },
        { min: 52, max: 52, mensuelle: 58.64 },
        { min: 53, max: 53, mensuelle: 59.93 },
        { min: 54, max: 54, mensuelle: 61.25 },
        { min: 55, max: 55, mensuelle: 62.6 },
        { min: 56, max: 56, mensuelle: 63.98 },
        { min: 57, max: 57, mensuelle: 65.38 },
        { min: 58, max: 58, mensuelle: 66.82 },
        { min: 59, max: 59, mensuelle: 68.29 },
        { min: 60, max: 60, mensuelle: 70 },
        { min: 61, max: 61, mensuelle: 71.75 },
        { min: 62, max: 62, mensuelle: 73.54 },
        { min: 63, max: 63, mensuelle: 75.38 },
        { min: 64, max: 64, mensuelle: 77.27 },
        { min: 65, max: 65, mensuelle: 79.2 },
        { min: 66, max: 66, mensuelle: 81.18 },
        { min: 67, max: 67, mensuelle: 83.21 },
        { min: 68, max: 68, mensuelle: 85.29 },
        { min: 69, max: 69, mensuelle: 87.42 },
        { min: 70, max: 70, mensuelle: 89.6 },
        { min: 71, max: 71, mensuelle: 91.84 },
        { min: 72, max: 72, mensuelle: 94.14 },
        { min: 73, max: 73, mensuelle: 96.49 },
        { min: 74, max: 74, mensuelle: 98.91 },
        { min: 75, max: 75, mensuelle: 101.38 },
        { min: 76, max: 76, mensuelle: 103.91 },
        { min: 77, max: 77, mensuelle: 106.51 },
        { min: 78, max: 78, mensuelle: 109.17 },
        { min: 79, max: 79, mensuelle: 111.9 },
        { min: 80, max: 80, mensuelle: 114.7 },
        { min: 81, max: 81, mensuelle: 117.57 },
        { min: 82, max: 82, mensuelle: 120.51 },
        { min: 83, max: 83, mensuelle: 123.52 },
        { min: 84, max: 84, mensuelle: 126.61 },
        { min: 85, max: 85, mensuelle: 129.77 },
        { min: 86, max: 86, mensuelle: 133.02 },
        { min: 87, max: 87, mensuelle: 136.34 },
        { min: 88, max: 88, mensuelle: 139.75 },
        { min: 89, max: 89, mensuelle: 143.25 },
        { min: 90, max: 200, mensuelle: 146.83 },
      ],
      options: [
        { min: 0, max: 20, m200: 16.3, m300: 36.71 },
        { min: 21, max: 21, m200: 17.1, m300: 37.71 },
        { min: 22, max: 22, m200: 17.37, m300: 38.05 },
        { min: 23, max: 23, m200: 17.65, m300: 38.39 },
        { min: 24, max: 24, m200: 17.93, m300: 38.74 },
        { min: 25, max: 25, m200: 18.2, m300: 39.15 },
        { min: 26, max: 26, m200: 18.46, m300: 40.37 },
        { min: 27, max: 27, m200: 18.72, m300: 41.62 },
        { min: 28, max: 28, m200: 18.98, m300: 42.91 },
        { min: 29, max: 29, m200: 19.24, m300: 44.24 },
        { min: 30, max: 30, m200: 19.51, m300: 45.61 },
        { min: 31, max: 31, m200: 19.79, m300: 47.02 },
        { min: 32, max: 32, m200: 20.06, m300: 48.48 },
        { min: 33, max: 33, m200: 20.35, m300: 49.99 },
        { min: 34, max: 34, m200: 20.63, m300: 51.53 },
        { min: 35, max: 35, m200: 20.85, m300: 52.85 },
        { min: 36, max: 36, m200: 21.1, m300: 53.33 },
        { min: 37, max: 37, m200: 21.35, m300: 53.81 },
        { min: 38, max: 38, m200: 21.61, m300: 54.29 },
        { min: 39, max: 39, m200: 21.87, m300: 54.78 },
        { min: 40, max: 40, m200: 22.13, m300: 55.27 },
        { min: 41, max: 41, m200: 22.39, m300: 55.77 },
        { min: 42, max: 42, m200: 22.66, m300: 56.27 },
        { min: 43, max: 43, m200: 22.93, m300: 56.78 },
        { min: 44, max: 44, m200: 23.21, m300: 57.29 },
        { min: 45, max: 45, m200: 23.38, m300: 57.74 },
        { min: 46, max: 46, m200: 24.01, m300: 59.42 },
        { min: 47, max: 47, m200: 24.66, m300: 61.14 },
        { min: 48, max: 48, m200: 25.33, m300: 62.91 },
        { min: 49, max: 49, m200: 26.01, m300: 64.74 },
        { min: 50, max: 50, m200: 26.71, m300: 66.62 },
        { min: 51, max: 51, m200: 27.44, m300: 68.55 },
        { min: 52, max: 52, m200: 28.18, m300: 70.54 },
        { min: 53, max: 53, m200: 28.94, m300: 72.58 },
        { min: 54, max: 54, m200: 29.72, m300: 74.69 },
        { min: 55, max: 55, m200: 30.46, m300: 76.33 },
        { min: 56, max: 56, m200: 30.92, m300: 77.02 },
        { min: 57, max: 57, m200: 31.39, m300: 77.71 },
        { min: 58, max: 58, m200: 31.86, m300: 78.41 },
        { min: 59, max: 59, m200: 32.33, m300: 79.12 },
        { min: 60, max: 60, m200: 32.82, m300: 79.83 },
        { min: 61, max: 61, m200: 33.31, m300: 80.55 },
        { min: 62, max: 62, m200: 33.74, m300: 80.98 },
        { min: 63, max: 63, m200: 33.83, m300: 81.22 },
        { min: 64, max: 64, m200: 33.91, m300: 81.47 },
        { min: 65, max: 65, m200: 33.99, m300: 81.71 },
        { min: 66, max: 66, m200: 34.08, m300: 81.96 },
        { min: 67, max: 67, m200: 34.16, m300: 82.08 },
        { min: 68, max: 68, m200: 34.68, m300: 83.07 },
        { min: 69, max: 69, m200: 35.2, m300: 84.06 },
        { min: 70, max: 70, m200: 35.72, m300: 85.07 },
        { min: 71, max: 71, m200: 36.26, m300: 86.09 },
        { min: 72, max: 72, m200: 36.7, m300: 86.73 },
        { min: 73, max: 73, m200: 37.62, m300: 87.25 },
        { min: 74, max: 74, m200: 38.56, m300: 87.77 },
        { min: 75, max: 75, m200: 39.52, m300: 88.3 },
        { min: 76, max: 76, m200: 40.51, m300: 88.83 },
        { min: 77, max: 77, m200: 40.4, m300: 89.42 },
        { min: 78, max: 78, m200: 40.84, m300: 89.96 },
        { min: 79, max: 79, m200: 41.29, m300: 90.5 },
        { min: 80, max: 80, m200: 41.75, m300: 91.04 },
        { min: 81, max: 81, m200: 42.21, m300: 91.58 },
        { min: 82, max: 82, m200: 42.67, m300: 92.13 },
        { min: 83, max: 83, m200: 43.14, m300: 92.69 },
        { min: 84, max: 84, m200: 43.62, m300: 93.24 },
        { min: 85, max: 85, m200: 44.1, m300: 93.8 },
        { min: 86, max: 86, m200: 44.84, m300: 94.19 },
        { min: 87, max: 87, m200: 45.74, m300: 96.07 },
        { min: 88, max: 88, m200: 46.24, m300: 97.99 },
        { min: 89, max: 89, m200: 46.75, m300: 99.95 },
        { min: 90, max: 200, m200: 47.26, m300: 101.95 },
      ],
    },
    2027: {
      moins62: [
        { min: 0, max: 17, mensuelle: 30.45 },
        { min: 18, max: 18, mensuelle: 30.45 },
        { min: 19, max: 19, mensuelle: 30.45 },
        { min: 20, max: 20, mensuelle: 30.45 },
        { min: 21, max: 21, mensuelle: 33.76 },
        { min: 22, max: 22, mensuelle: 33.76 },
        { min: 23, max: 23, mensuelle: 33.76 },
        { min: 24, max: 24, mensuelle: 33.76 },
        { min: 25, max: 25, mensuelle: 33.76 },
        { min: 26, max: 26, mensuelle: 33.76 },
        { min: 27, max: 27, mensuelle: 33.76 },
        { min: 28, max: 28, mensuelle: 33.76 },
        { min: 29, max: 29, mensuelle: 33.76 },
        { min: 30, max: 30, mensuelle: 33.76 },
        { min: 31, max: 31, mensuelle: 37.07 },
        { min: 32, max: 32, mensuelle: 37.07 },
        { min: 33, max: 33, mensuelle: 37.07 },
        { min: 34, max: 34, mensuelle: 37.07 },
        { min: 35, max: 35, mensuelle: 37.07 },
        { min: 36, max: 36, mensuelle: 37.07 },
        { min: 37, max: 37, mensuelle: 37.07 },
        { min: 38, max: 38, mensuelle: 37.07 },
        { min: 39, max: 39, mensuelle: 37.07 },
        { min: 40, max: 40, mensuelle: 37.07 },
        { min: 41, max: 41, mensuelle: 40.71 },
        { min: 42, max: 42, mensuelle: 40.71 },
        { min: 43, max: 43, mensuelle: 40.71 },
        { min: 44, max: 44, mensuelle: 40.71 },
        { min: 45, max: 45, mensuelle: 40.71 },
        { min: 46, max: 46, mensuelle: 40.71 },
        { min: 47, max: 47, mensuelle: 40.71 },
        { min: 48, max: 48, mensuelle: 40.71 },
        { min: 49, max: 49, mensuelle: 40.71 },
        { min: 50, max: 50, mensuelle: 40.71 },
        { min: 51, max: 51, mensuelle: 58.91 },
        { min: 52, max: 52, mensuelle: 58.91 },
        { min: 53, max: 53, mensuelle: 58.91 },
        { min: 54, max: 54, mensuelle: 58.91 },
        { min: 55, max: 55, mensuelle: 58.91 },
        { min: 56, max: 56, mensuelle: 58.91 },
        { min: 57, max: 57, mensuelle: 58.91 },
        { min: 58, max: 58, mensuelle: 58.91 },
        { min: 59, max: 59, mensuelle: 58.91 },
        { min: 60, max: 60, mensuelle: 58.91 },
        { min: 61, max: 61, mensuelle: 58.91 },
        { min: 62, max: 62, mensuelle: 58.91 },
        { min: 63, max: 63, mensuelle: 58.91 },
        { min: 64, max: 64, mensuelle: 58.91 },
        { min: 65, max: 65, mensuelle: 74.13 },
        { min: 66, max: 66, mensuelle: 74.13 },
        { min: 67, max: 67, mensuelle: 74.13 },
        { min: 68, max: 68, mensuelle: 74.13 },
        { min: 69, max: 69, mensuelle: 74.13 },
        { min: 70, max: 70, mensuelle: 74.46 },
        { min: 71, max: 71, mensuelle: 74.46 },
        { min: 72, max: 72, mensuelle: 74.46 },
        { min: 73, max: 73, mensuelle: 74.46 },
        { min: 74, max: 74, mensuelle: 74.46 },
        { min: 75, max: 75, mensuelle: 84.39 },
        { min: 76, max: 76, mensuelle: 84.39 },
        { min: 77, max: 77, mensuelle: 84.39 },
        { min: 78, max: 78, mensuelle: 84.39 },
        { min: 79, max: 79, mensuelle: 84.39 },
        { min: 80, max: 200, mensuelle: 81.75 },
      ],
      plus62_100: [
        { min: 51, max: 51, mensuelle: 60.25 },
        { min: 52, max: 52, mensuelle: 61.57 },
        { min: 53, max: 53, mensuelle: 62.93 },
        { min: 54, max: 54, mensuelle: 64.31 },
        { min: 55, max: 55, mensuelle: 65.73 },
        { min: 56, max: 56, mensuelle: 67.17 },
        { min: 57, max: 57, mensuelle: 68.65 },
        { min: 58, max: 58, mensuelle: 70.16 },
        { min: 59, max: 59, mensuelle: 71.71 },
        { min: 60, max: 60, mensuelle: 73.5 },
        { min: 61, max: 61, mensuelle: 75.34 },
        { min: 62, max: 62, mensuelle: 77.22 },
        { min: 63, max: 63, mensuelle: 79.15 },
        { min: 64, max: 64, mensuelle: 81.13 },
        { min: 65, max: 65, mensuelle: 83.16 },
        { min: 66, max: 66, mensuelle: 85.24 },
        { min: 67, max: 67, mensuelle: 87.37 },
        { min: 68, max: 68, mensuelle: 89.55 },
        { min: 69, max: 69, mensuelle: 91.79 },
        { min: 70, max: 70, mensuelle: 94.08 },
        { min: 71, max: 71, mensuelle: 96.44 },
        { min: 72, max: 72, mensuelle: 98.85 },
        { min: 73, max: 73, mensuelle: 101.32 },
        { min: 74, max: 74, mensuelle: 103.85 },
        { min: 75, max: 75, mensuelle: 106.45 },
        { min: 76, max: 76, mensuelle: 109.11 },
        { min: 77, max: 77, mensuelle: 111.84 },
        { min: 78, max: 78, mensuelle: 114.63 },
        { min: 79, max: 79, mensuelle: 117.5 },
        { min: 80, max: 80, mensuelle: 120.44 },
        { min: 81, max: 81, mensuelle: 123.45 },
        { min: 82, max: 82, mensuelle: 126.53 },
        { min: 83, max: 83, mensuelle: 129.7 },
        { min: 84, max: 84, mensuelle: 132.94 },
        { min: 85, max: 85, mensuelle: 136.26 },
        { min: 86, max: 86, mensuelle: 139.67 },
        { min: 87, max: 87, mensuelle: 143.16 },
        { min: 88, max: 88, mensuelle: 146.74 },
        { min: 89, max: 89, mensuelle: 150.41 },
        { min: 90, max: 200, mensuelle: 154.17 },
      ],
      options: [
        { min: 0, max: 20, m200: 17.61, m300: 39.64 },
        { min: 21, max: 21, m200: 18.46, m300: 40.72 },
        { min: 22, max: 22, m200: 18.76, m300: 41.09 },
        { min: 23, max: 23, m200: 19.06, m300: 41.46 },
        { min: 24, max: 24, m200: 19.36, m300: 41.83 },
        { min: 25, max: 25, m200: 19.66, m300: 42.29 },
        { min: 26, max: 26, m200: 19.94, m300: 43.6 },
        { min: 27, max: 27, m200: 20.21, m300: 44.95 },
        { min: 28, max: 28, m200: 20.5, m300: 46.34 },
        { min: 29, max: 29, m200: 20.78, m300: 47.78 },
        { min: 30, max: 30, m200: 21.08, m300: 49.26 },
        { min: 31, max: 31, m200: 21.37, m300: 50.79 },
        { min: 32, max: 32, m200: 21.67, m300: 52.36 },
        { min: 33, max: 33, m200: 21.97, m300: 53.98 },
        { min: 34, max: 34, m200: 22.28, m300: 55.66 },
        { min: 35, max: 35, m200: 22.51, m300: 57.08 },
        { min: 36, max: 36, m200: 22.78, m300: 57.59 },
        { min: 37, max: 37, m200: 23.06, m300: 58.11 },
        { min: 38, max: 38, m200: 23.33, m300: 58.63 },
        { min: 39, max: 39, m200: 23.61, m300: 59.16 },
        { min: 40, max: 40, m200: 23.9, m300: 59.69 },
        { min: 41, max: 41, m200: 24.18, m300: 60.23 },
        { min: 42, max: 42, m200: 24.47, m300: 60.77 },
        { min: 43, max: 43, m200: 24.77, m300: 61.32 },
        { min: 44, max: 44, m200: 25.07, m300: 61.87 },
        { min: 45, max: 45, m200: 25.25, m300: 62.36 },
        { min: 46, max: 46, m200: 25.94, m300: 64.17 },
        { min: 47, max: 47, m200: 26.64, m300: 66.03 },
        { min: 48, max: 48, m200: 27.35, m300: 67.95 },
        { min: 49, max: 49, m200: 28.09, m300: 69.92 },
        { min: 50, max: 50, m200: 28.85, m300: 71.95 },
        { min: 51, max: 51, m200: 29.63, m300: 74.03 },
        { min: 52, max: 52, m200: 30.43, m300: 76.18 },
        { min: 53, max: 53, m200: 31.25, m300: 78.39 },
        { min: 54, max: 54, m200: 32.1, m300: 80.66 },
        { min: 55, max: 55, m200: 32.9, m300: 82.44 },
        { min: 56, max: 56, m200: 33.4, m300: 83.18 },
        { min: 57, max: 57, m200: 33.9, m300: 83.93 },
        { min: 58, max: 58, m200: 34.4, m300: 84.69 },
        { min: 59, max: 59, m200: 34.92, m300: 85.45 },
        { min: 60, max: 60, m200: 35.44, m300: 86.22 },
        { min: 61, max: 61, m200: 35.98, m300: 86.99 },
        { min: 62, max: 62, m200: 36.44, m300: 87.46 },
        { min: 63, max: 63, m200: 36.53, m300: 87.72 },
        { min: 64, max: 64, m200: 36.62, m300: 87.98 },
        { min: 65, max: 65, m200: 36.71, m300: 88.25 },
        { min: 66, max: 66, m200: 36.81, m300: 88.51 },
        { min: 67, max: 67, m200: 36.9, m300: 88.65 },
        { min: 68, max: 68, m200: 37.45, m300: 89.71 },
        { min: 69, max: 69, m200: 38.01, m300: 90.79 },
        { min: 70, max: 70, m200: 38.58, m300: 91.88 },
        { min: 71, max: 71, m200: 39.16, m300: 92.98 },
        { min: 72, max: 72, m200: 39.64, m300: 93.67 },
        { min: 73, max: 73, m200: 40.63, m300: 94.23 },
        { min: 74, max: 74, m200: 41.64, m300: 94.79 },
        { min: 75, max: 75, m200: 42.68, m300: 95.36 },
        { min: 76, max: 76, m200: 43.75, m300: 95.93 },
        { min: 77, max: 77, m200: 43.63, m300: 96.57 },
        { min: 78, max: 78, m200: 44.11, m300: 97.15 },
        { min: 79, max: 79, m200: 44.6, m300: 97.73 },
        { min: 80, max: 80, m200: 45.09, m300: 98.32 },
        { min: 81, max: 81, m200: 45.58, m300: 98.91 },
        { min: 82, max: 82, m200: 46.09, m300: 99.5 },
        { min: 83, max: 83, m200: 46.59, m300: 100.1 },
        { min: 84, max: 84, m200: 47.1, m300: 100.7 },
        { min: 85, max: 85, m200: 47.62, m300: 101.31 },
        { min: 86, max: 86, m200: 48.43, m300: 101.72 },
        { min: 87, max: 87, m200: 49.4, m300: 103.76 },
        { min: 88, max: 88, m200: 49.94, m300: 105.83 },
        { min: 89, max: 89, m200: 50.49, m300: 107.95 },
        { min: 90, max: 200, m200: 51.04, m300: 110.11 },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 6. MALI — PRAGA 100 % tarif familial (simulateur interne du service Gestion)
  //    Cotisation annuelle = rente d'invalidité annuelle × tauxContractuel × tauxAppel
  //    Taux en %. Ces taux ne changent pas d'une année à l'autre : inutile d'ajouter
  //    une année tant qu'ils restent identiques (le simulateur reprend la dernière
  //    année renseignée). En cas de changement, ajouter une ligne pour l'année concernée.
  // --------------------------------------------------------------------------
  mali: {
    2026: { tauxContractuel: 2.80, tauxAppel: 78 },
    2027: { tauxContractuel: 2.80, tauxAppel: 78 },
  },

  // --------------------------------------------------------------------------
  // 7. ÂGE D'OUVERTURE DES DROITS À LA RETRAITE RCO (barème CAVAMAC)
  //    Utilisé par le simulateur MALI : la rente d'invalidité est versée jusqu'au
  //    dernier jour du trimestre civil au cours duquel l'assuré atteint cet âge.
  //    du / au : dates de naissance (AAAA-MM-JJ), bornes incluses ; ans + mois : âge.
  // --------------------------------------------------------------------------
  ageRetraiteRCO: [
    { du: "1955-01-01", au: "1961-08-31", ans: 62, mois: 0 },
    { du: "1961-09-01", au: "1961-12-31", ans: 62, mois: 3 },
    { du: "1962-01-01", au: "1962-12-31", ans: 62, mois: 6 },
    { du: "1963-01-01", au: "1963-12-31", ans: 62, mois: 9 },
    { du: "1964-01-01", au: "1964-12-31", ans: 63, mois: 0 },
    { du: "1965-01-01", au: "1965-12-31", ans: 63, mois: 3 },
    { du: "1966-01-01", au: "1966-12-31", ans: 63, mois: 6 },
    { du: "1967-01-01", au: "1967-12-31", ans: 63, mois: 9 },
    { du: "1968-01-01", au: "2099-12-31", ans: 64, mois: 0 },   // 1968 et générations suivantes
  ],

  // --------------------------------------------------------------------------
  // 8. PRÉVOYANCE STAGIAIRES (simulateur interne du service Gestion)
  //    Plafond du régime PRAGA = plafond RCO de l'année, lu dans le référentiel (rubrique 1).
  //    Base Décès / IAD = 8/12 du plafond ;
  //    base Invalidité permanente / ITT et ITT = 10 % de la base Décès / IAD.
  //    taux     : taux annuels TTC en %. Repris d'une année sur l'autre tant qu'ils ne
  //               changent pas : n'ajouter une année qu'en cas de changement.
  //    Prime = durée du stage en jours × cotisation annuelle ÷ 365 (année du début du stage).
  // --------------------------------------------------------------------------
  prevoyanceStagiaires: {
    taux: {
      2024: { decesIad: 0.19, invaliditeItt: 0.34, itt: 0.09 },
    },
  },

};
