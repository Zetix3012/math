export interface Formula {
  name: string;
  formula: string;
  description: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KeyPoint {
  title: string;
  content: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  keyPoints: KeyPoint[];
  formulas: Formula[];
  quiz: QuizQuestion[];
}

export const chapters: Chapter[] = [
  {
    id: "exponentielle",
    number: 1,
    title: "Fonction Exponentielle",
    icon: "📈",
    color: "from-violet-500 to-purple-600",
    gradient: "bg-gradient-to-br from-violet-500/10 to-purple-600/10",
    description:
      "La fonction exponentielle de base e : propriétés, dérivée, limites, croissance comparée et applications.",
    keyPoints: [
      {
        title: "Définition de la fonction exponentielle",
        content:
          "La fonction exponentielle, notée exp ou eˣ, est l'unique fonction dérivable sur ℝ telle que f'(x) = f(x) et f(0) = 1. Le nombre e = exp(1) ≈ 2,718. La fonction exp est strictement positive : pour tout x ∈ ℝ, eˣ > 0. Elle est strictement croissante sur ℝ.",
      },
      {
        title: "Propriétés algébriques",
        content:
          "Pour tous réels a et b : eᵃ × eᵇ = eᵃ⁺ᵇ | eᵃ / eᵇ = eᵃ⁻ᵇ | (eᵃ)ⁿ = eⁿᵃ | e⁰ = 1 | e⁻ˣ = 1/eˣ. La fonction exponentielle transforme les sommes en produits.",
      },
      {
        title: "Dérivée et variations",
        content:
          "La dérivée de eˣ est eˣ elle-même : (eˣ)' = eˣ. Plus généralement, (eᵘ⁽ˣ⁾)' = u'(x) × eᵘ⁽ˣ⁾. La fonction est toujours croissante car sa dérivée est toujours positive. La courbe est toujours au-dessus de l'axe des abscisses.",
      },
      {
        title: "Limites et croissance comparée",
        content:
          "lim(x→+∞) eˣ = +∞ | lim(x→-∞) eˣ = 0. Croissance comparée : lim(x→+∞) eˣ/xⁿ = +∞ (l'exponentielle l'emporte sur tout polynôme). lim(x→-∞) xⁿ × eˣ = 0. lim(x→+∞) eˣ/x = +∞.",
      },
      {
        title: "Équations et inéquations",
        content:
          "eᵃ = eᵇ ⟺ a = b | eᵃ > eᵇ ⟺ a > b (car exp est croissante). Pour résoudre eˣ = k : si k > 0, alors x = ln(k) ; si k ≤ 0, pas de solution. L'équation eˣ = 1 donne x = 0.",
      },
    ],
    formulas: [
      {
        name: "Dérivée de eˣ",
        formula: "(eˣ)' = eˣ",
        description: "La fonction exponentielle est sa propre dérivée",
      },
      {
        name: "Dérivée de eᵘ",
        formula: "(eᵘ)' = u' × eᵘ",
        description: "Formule de dérivation composée avec exp",
      },
      {
        name: "Produit d'exponentielles",
        formula: "eᵃ × eᵇ = eᵃ⁺ᵇ",
        description: "Les exposants s'additionnent",
      },
      {
        name: "Quotient d'exponentielles",
        formula: "eᵃ / eᵇ = eᵃ⁻ᵇ",
        description: "Les exposants se soustraient",
      },
      {
        name: "Puissance d'exponentielle",
        formula: "(eᵃ)ⁿ = eⁿᵃ",
        description: "L'exposant se multiplie",
      },
      {
        name: "Croissance comparée",
        formula: "lim(x→+∞) eˣ / xⁿ = +∞",
        description: "L'exponentielle croît plus vite que tout polynôme",
      },
    ],
    quiz: [
      {
        question: "Quelle est la dérivée de f(x) = e²ˣ ?",
        options: ["e²ˣ", "2e²ˣ", "2xeˣ", "e²"],
        correctIndex: 1,
        explanation:
          "On applique (eᵘ)' = u' × eᵘ avec u(x) = 2x, donc u'(x) = 2. Ainsi f'(x) = 2 × e²ˣ = 2e²ˣ.",
      },
      {
        question: "Quelle est la limite de eˣ quand x tend vers -∞ ?",
        options: ["+∞", "-∞", "0", "1"],
        correctIndex: 2,
        explanation:
          "Quand x → -∞, eˣ → 0 (l'exponentielle tend vers 0 à gauche). La droite y = 0 est asymptote horizontale.",
      },
      {
        question: "Simplifier e³ × e⁻⁵ :",
        options: ["e⁻²", "e⁻¹⁵", "e⁸", "e²"],
        correctIndex: 0,
        explanation:
          "eᵃ × eᵇ = eᵃ⁺ᵇ, donc e³ × e⁻⁵ = e³⁺⁽⁻⁵⁾ = e⁻².",
      },
      {
        question: "L'équation eˣ = -2 a :",
        options: ["Une solution x = ln(-2)", "Deux solutions", "Aucune solution", "Une solution x = -2"],
        correctIndex: 2,
        explanation:
          "L'exponentielle est toujours strictement positive (eˣ > 0 pour tout x). Elle ne peut jamais être égale à un nombre négatif.",
      },
      {
        question: "Que vaut e⁰ ?",
        options: ["0", "1", "e", "Indéfini"],
        correctIndex: 1,
        explanation:
          "Par définition, e⁰ = 1. C'est une propriété fondamentale de la fonction exponentielle : exp(0) = 1.",
      },
    ],
  },
  {
    id: "logarithme",
    number: 2,
    title: "Fonction Logarithme Népérien",
    icon: "🔢",
    color: "from-blue-500 to-indigo-600",
    gradient: "bg-gradient-to-br from-blue-500/10 to-indigo-600/10",
    description:
      "Le logarithme népérien : définition, propriétés, dérivée, limites et lien avec l'exponentielle.",
    keyPoints: [
      {
        title: "Définition du logarithme népérien",
        content:
          "La fonction logarithme népérien, notée ln, est définie sur ]0 ; +∞[. C'est la fonction réciproque de l'exponentielle : y = ln(x) ⟺ x = eʸ. Autrement dit, ln(eˣ) = x pour tout x ∈ ℝ et e^(ln(x)) = x pour tout x > 0.",
      },
      {
        title: "Propriétés algébriques",
        content:
          "Pour a, b > 0 : ln(a × b) = ln(a) + ln(b) | ln(a/b) = ln(a) - ln(b) | ln(aⁿ) = n × ln(a) | ln(1) = 0 | ln(e) = 1 | ln(1/a) = -ln(a) | ln(√a) = ½ × ln(a). Le logarithme transforme les produits en sommes.",
      },
      {
        title: "Dérivée de ln",
        content:
          "(ln(x))' = 1/x pour x > 0. Plus généralement, (ln(u))' = u'/u (pour u(x) > 0). Cette formule est fondamentale pour le calcul de primitives. Le signe de la dérivée : 1/x > 0 pour x > 0, donc ln est strictement croissante.",
      },
      {
        title: "Limites",
        content:
          "lim(x→+∞) ln(x) = +∞ | lim(x→0⁺) ln(x) = -∞. Croissance comparée : lim(x→+∞) ln(x)/x = 0 (ln croît moins vite que x). lim(x→0⁺) x × ln(x) = 0. lim(x→+∞) ln(x)/xⁿ = 0 pour tout n ≥ 1.",
      },
      {
        title: "Équations et inéquations",
        content:
          "ln(a) = ln(b) ⟺ a = b (avec a, b > 0) | ln(a) > ln(b) ⟺ a > b (car ln croissante). Pour résoudre ln(x) = k : x = eᵏ. Attention au domaine de définition : ln(x) n'existe que pour x > 0 !",
      },
    ],
    formulas: [
      {
        name: "Dérivée de ln(x)",
        formula: "(ln x)' = 1/x",
        description: "Pour x > 0",
      },
      {
        name: "Dérivée de ln(u)",
        formula: "(ln u)' = u'/u",
        description: "Pour u(x) > 0, formule composée",
      },
      {
        name: "Logarithme d'un produit",
        formula: "ln(a × b) = ln(a) + ln(b)",
        description: "Transforme le produit en somme",
      },
      {
        name: "Logarithme d'un quotient",
        formula: "ln(a/b) = ln(a) − ln(b)",
        description: "Transforme le quotient en différence",
      },
      {
        name: "Logarithme d'une puissance",
        formula: "ln(aⁿ) = n × ln(a)",
        description: "L'exposant passe en facteur",
      },
      {
        name: "Valeurs remarquables",
        formula: "ln(1) = 0 | ln(e) = 1",
        description: "Les deux valeurs à connaître absolument",
      },
    ],
    quiz: [
      {
        question: "Que vaut ln(e³) ?",
        options: ["e³", "3", "3e", "1/3"],
        correctIndex: 1,
        explanation:
          "ln(eˣ) = x, donc ln(e³) = 3. On peut aussi utiliser ln(aⁿ) = n × ln(a) : ln(e³) = 3 × ln(e) = 3 × 1 = 3.",
      },
      {
        question: "Simplifier ln(6) − ln(2) :",
        options: ["ln(4)", "ln(3)", "ln(8)", "3"],
        correctIndex: 1,
        explanation:
          "ln(a) − ln(b) = ln(a/b), donc ln(6) − ln(2) = ln(6/2) = ln(3).",
      },
      {
        question: "Quelle est la dérivée de f(x) = ln(3x + 1) ?",
        options: ["1/(3x+1)", "3/(3x+1)", "3ln(3x+1)", "(3x+1)/3"],
        correctIndex: 1,
        explanation:
          "On applique (ln u)' = u'/u avec u = 3x+1, u' = 3. Donc f'(x) = 3/(3x+1).",
      },
      {
        question: "Quel est le domaine de définition de ln(x) ?",
        options: ["ℝ", "ℝ*", "]0 ; +∞[", "[0 ; +∞["],
        correctIndex: 2,
        explanation:
          "Le logarithme népérien n'est défini que pour les réels strictement positifs : ]0 ; +∞[. ln(0) n'existe pas et ln d'un nombre négatif non plus.",
      },
      {
        question: "Quelle est la limite de ln(x)/x quand x → +∞ ?",
        options: ["1", "+∞", "0", "-∞"],
        correctIndex: 2,
        explanation:
          "C'est un résultat de croissance comparée : lim(x→+∞) ln(x)/x = 0. Le logarithme croît beaucoup moins vite que x.",
      },
    ],
  },
  {
    id: "composition-derivation",
    number: 3,
    title: "Composition et Dérivation",
    icon: "🔗",
    color: "from-emerald-500 to-teal-600",
    gradient: "bg-gradient-to-br from-emerald-500/10 to-teal-600/10",
    description:
      "Composition de fonctions, dérivation des fonctions composées et applications à l'étude de fonctions.",
    keyPoints: [
      {
        title: "Composition de fonctions",
        content:
          "La composée de f par g, notée g ∘ f (ou g(f(x))), consiste à appliquer f puis g. Exemple : si f(x) = 2x+1 et g(x) = x², alors g(f(x)) = g(2x+1) = (2x+1)². Attention : g ∘ f ≠ f ∘ g en général !",
      },
      {
        title: "Dérivée d'une fonction composée",
        content:
          "Si h(x) = g(f(x)), alors h'(x) = f'(x) × g'(f(x)). En notation : (g ∘ f)' = f' × (g' ∘ f). Exemple : pour h(x) = (3x+2)⁵, on a f(x) = 3x+2, g(u) = u⁵, donc h'(x) = 3 × 5(3x+2)⁴ = 15(3x+2)⁴.",
      },
      {
        title: "Formules de dérivation composée",
        content:
          "(uⁿ)' = n × u' × uⁿ⁻¹ | (eᵘ)' = u' × eᵘ | (ln u)' = u'/u | (√u)' = u'/(2√u) | (1/u)' = −u'/u². Ces formules généralisent les dérivées de base en remplaçant x par une fonction u(x).",
      },
      {
        title: "Tableau de variations d'une composée",
        content:
          "Pour étudier les variations de g(f(x)) : on étudie d'abord f, puis g. Si f et g sont de même sens de variation (toutes deux croissantes ou toutes deux décroissantes), alors g ∘ f est croissante. Si elles sont de sens contraires, g ∘ f est décroissante.",
      },
      {
        title: "Applications",
        content:
          "La composition intervient dans l'étude de fonctions du type e^(f(x)), ln(f(x)), (f(x))ⁿ, √(f(x)). Méthode : identifier u = f(x), dériver avec la formule composée, chercher le signe de la dérivée, dresser le tableau de variations.",
      },
    ],
    formulas: [
      {
        name: "Dérivée de uⁿ",
        formula: "(uⁿ)' = n × u' × uⁿ⁻¹",
        description: "Puissance d'une fonction",
      },
      {
        name: "Dérivée de eᵘ",
        formula: "(eᵘ)' = u' × eᵘ",
        description: "Exponentielle d'une fonction",
      },
      {
        name: "Dérivée de ln(u)",
        formula: "(ln u)' = u' / u",
        description: "Logarithme d'une fonction, u > 0",
      },
      {
        name: "Dérivée de √u",
        formula: "(√u)' = u' / (2√u)",
        description: "Racine carrée d'une fonction, u > 0",
      },
      {
        name: "Dérivée de 1/u",
        formula: "(1/u)' = −u' / u²",
        description: "Inverse d'une fonction, u ≠ 0",
      },
      {
        name: "Formule générale",
        formula: "(g ∘ f)' = f' × (g' ∘ f)",
        description: "Dérivée de la composée de g par f",
      },
    ],
    quiz: [
      {
        question: "Quelle est la dérivée de f(x) = (2x + 3)⁴ ?",
        options: ["4(2x+3)³", "8(2x+3)³", "2(2x+3)⁴", "(2x+3)³"],
        correctIndex: 1,
        explanation:
          "(uⁿ)' = n × u' × uⁿ⁻¹ avec u = 2x+3, u' = 2, n = 4. Donc f'(x) = 4 × 2 × (2x+3)³ = 8(2x+3)³.",
      },
      {
        question: "Quelle est la dérivée de f(x) = e^(x²) ?",
        options: ["e^(x²)", "2x × e^(x²)", "x² × eˣ", "2e^(x²)"],
        correctIndex: 1,
        explanation:
          "(eᵘ)' = u' × eᵘ avec u = x², u' = 2x. Donc f'(x) = 2x × e^(x²).",
      },
      {
        question: "Si f(x) = 3x − 1 et g(x) = x², que vaut g(f(2)) ?",
        options: ["25", "11", "35", "8"],
        correctIndex: 0,
        explanation:
          "f(2) = 3×2 − 1 = 5. Puis g(f(2)) = g(5) = 5² = 25.",
      },
      {
        question: "Quelle est la dérivée de f(x) = ln(x² + 1) ?",
        options: ["1/(x²+1)", "2x/(x²+1)", "2x × ln(x²+1)", "x²/(x²+1)"],
        correctIndex: 1,
        explanation:
          "(ln u)' = u'/u avec u = x²+1, u' = 2x. Donc f'(x) = 2x/(x²+1).",
      },
    ],
  },
  {
    id: "primitives",
    number: 4,
    title: "Primitives",
    icon: "∫",
    color: "from-orange-500 to-amber-600",
    gradient: "bg-gradient-to-br from-orange-500/10 to-amber-600/10",
    description:
      "Notion de primitive, tableau des primitives usuelles, recherche de primitives et conditions initiales.",
    keyPoints: [
      {
        title: "Définition d'une primitive",
        content:
          "On dit que F est une primitive de f sur un intervalle I si F'(x) = f(x) pour tout x ∈ I. Si F est une primitive de f, alors toutes les primitives de f sont de la forme F(x) + C, où C est une constante réelle. On en déduit que deux primitives d'une même fonction diffèrent d'une constante.",
      },
      {
        title: "Primitives des fonctions usuelles",
        content:
          "f(x) = xⁿ → F(x) = xⁿ⁺¹/(n+1) + C (n ≠ −1) | f(x) = 1/x → F(x) = ln|x| + C | f(x) = eˣ → F(x) = eˣ + C | f(x) = 1/x² → F(x) = −1/x + C | f(x) = 1/√x → F(x) = 2√x + C | f(x) = cos(x) → F(x) = sin(x) + C | f(x) = sin(x) → F(x) = −cos(x) + C.",
      },
      {
        title: "Primitives de fonctions composées",
        content:
          "f(x) = u'×eᵘ → F(x) = eᵘ + C | f(x) = u'/u → F(x) = ln|u| + C | f(x) = u'×uⁿ → F(x) = uⁿ⁺¹/(n+1) + C. La clé : repérer la forme u' × g(u) pour trouver la primitive G(u).",
      },
      {
        title: "Déterminer C avec une condition initiale",
        content:
          "Quand on connaît une valeur F(x₀) = y₀, on peut déterminer la constante C. Exemple : si F(x) = 2x³ + C et F(1) = 5, alors 2(1)³ + C = 5, donc C = 3, et F(x) = 2x³ + 3.",
      },
    ],
    formulas: [
      {
        name: "Primitive de xⁿ",
        formula: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C",
        description: "Pour n ≠ −1",
      },
      {
        name: "Primitive de 1/x",
        formula: "∫(1/x) dx = ln|x| + C",
        description: "Pour x ≠ 0",
      },
      {
        name: "Primitive de eˣ",
        formula: "∫eˣ dx = eˣ + C",
        description: "L'exponentielle est sa propre primitive",
      },
      {
        name: "Primitive de cos(x)",
        formula: "∫cos(x) dx = sin(x) + C",
        description: "Primitive du cosinus",
      },
      {
        name: "Primitive de sin(x)",
        formula: "∫sin(x) dx = −cos(x) + C",
        description: "Attention au signe !",
      },
      {
        name: "Primitive de u'/u",
        formula: "∫(u'/u) dx = ln|u| + C",
        description: "Reconnaître la forme dérivée/fonction",
      },
    ],
    quiz: [
      {
        question: "Quelle est une primitive de f(x) = 3x² ?",
        options: ["x³ + C", "6x + C", "x³/3 + C", "9x³ + C"],
        correctIndex: 0,
        explanation:
          "La primitive de xⁿ est xⁿ⁺¹/(n+1). Donc la primitive de 3x² est 3 × x³/3 = x³ + C.",
      },
      {
        question: "Quelle est une primitive de f(x) = e²ˣ ?",
        options: ["2e²ˣ + C", "e²ˣ/2 + C", "e²ˣ + C", "2xe²ˣ + C"],
        correctIndex: 1,
        explanation:
          "La primitive de eᵃˣ est eᵃˣ/a. Ici a = 2, donc la primitive de e²ˣ est e²ˣ/2 + C.",
      },
      {
        question: "Quelle est une primitive de f(x) = 1/x ?",
        options: ["x² + C", "ln(x) + C", "ln|x| + C", "−1/x² + C"],
        correctIndex: 2,
        explanation:
          "La primitive de 1/x est ln|x| + C (avec la valeur absolue car ln n'est défini que pour x > 0).",
      },
      {
        question: "Si F est une primitive de f et G aussi, alors :",
        options: ["F = G", "F − G = constante", "F × G = constante", "F + G = 0"],
        correctIndex: 1,
        explanation:
          "Deux primitives d'une même fonction diffèrent d'une constante : F(x) − G(x) = C.",
      },
    ],
  },
  {
    id: "integration",
    number: 5,
    title: "Intégration",
    icon: "📐",
    color: "from-rose-500 to-pink-600",
    gradient: "bg-gradient-to-br from-rose-500/10 to-pink-600/10",
    description:
      "Calcul intégral : intégrale d'une fonction, aire sous une courbe, propriétés et valeur moyenne.",
    keyPoints: [
      {
        title: "Définition de l'intégrale",
        content:
          "L'intégrale de f de a à b, notée ∫ₐᵇ f(x)dx, est la différence F(b) − F(a), où F est une primitive de f. On note aussi [F(x)]ₐᵇ = F(b) − F(a). C'est un nombre (pas une fonction).",
      },
      {
        title: "Interprétation géométrique : aires",
        content:
          "Si f ≥ 0 sur [a ; b], alors ∫ₐᵇ f(x)dx = aire entre la courbe, l'axe des abscisses et les droites x = a et x = b. Si f change de signe, l'intégrale est une somme algébrique d'aires (les aires sous l'axe comptent négativement).",
      },
      {
        title: "Propriétés de l'intégrale",
        content:
          "Linéarité : ∫(αf + βg) = α∫f + β∫g | Relation de Chasles : ∫ₐᵇ f + ∫ᵇᶜ f = ∫ₐᶜ f | ∫ₐᵃ f(x)dx = 0 | ∫ₐᵇ f = −∫ᵇₐ f. Si f ≥ 0 sur [a;b], alors ∫ₐᵇ f(x)dx ≥ 0.",
      },
      {
        title: "Valeur moyenne",
        content:
          "La valeur moyenne de f sur [a ; b] est μ = (1/(b−a)) × ∫ₐᵇ f(x)dx. C'est la hauteur du rectangle de même base [a;b] qui aurait la même aire que celle sous la courbe. Unité : même unité que f(x).",
      },
      {
        title: "Calcul d'aire entre deux courbes",
        content:
          "L'aire entre les courbes de f et g sur [a ; b] est : A = ∫ₐᵇ |f(x) − g(x)| dx. Si f ≥ g sur [a;b], alors A = ∫ₐᵇ (f(x) − g(x)) dx. Il faut bien déterminer quelle courbe est au-dessus.",
      },
    ],
    formulas: [
      {
        name: "Calcul d'intégrale",
        formula: "∫ₐᵇ f(x)dx = F(b) − F(a)",
        description: "F est une primitive de f",
      },
      {
        name: "Relation de Chasles",
        formula: "∫ₐᵇ f + ∫ᵇᶜ f = ∫ₐᶜ f",
        description: "On peut découper l'intervalle",
      },
      {
        name: "Linéarité",
        formula: "∫(αf + βg) = α∫f + β∫g",
        description: "L'intégrale est linéaire",
      },
      {
        name: "Valeur moyenne",
        formula: "μ = (1/(b−a)) × ∫ₐᵇ f(x)dx",
        description: "Moyenne de f sur [a ; b]",
      },
      {
        name: "Aire entre deux courbes",
        formula: "A = ∫ₐᵇ |f(x) − g(x)| dx",
        description: "En unités d'aire (u.a.)",
      },
    ],
    quiz: [
      {
        question: "Calculer ∫₀² 3x² dx :",
        options: ["6", "8", "12", "4"],
        correctIndex: 1,
        explanation:
          "Primitive de 3x² : F(x) = x³. ∫₀² 3x² dx = [x³]₀² = 2³ − 0³ = 8 − 0 = 8.",
      },
      {
        question: "Que représente ∫₁⁴ f(x) dx si f(x) ≥ 0 sur [1;4] ?",
        options: [
          "La dérivée de f",
          "L'aire sous la courbe de f entre x=1 et x=4",
          "La pente de f",
          "Le maximum de f",
        ],
        correctIndex: 1,
        explanation:
          "Quand f est positive, l'intégrale représente l'aire entre la courbe, l'axe des abscisses et les droites x = 1 et x = 4.",
      },
      {
        question: "La valeur moyenne de f(x) = 2x sur [0 ; 3] vaut :",
        options: ["3", "6", "9", "2"],
        correctIndex: 0,
        explanation:
          "μ = (1/(3−0)) × ∫₀³ 2x dx = (1/3) × [x²]₀³ = (1/3) × (9 − 0) = 3.",
      },
      {
        question: "∫ₐᵃ f(x) dx vaut :",
        options: ["f(a)", "F(a)", "1", "0"],
        correctIndex: 3,
        explanation:
          "∫ₐᵃ f(x) dx = F(a) − F(a) = 0. Quand les bornes sont identiques, l'intégrale est nulle.",
      },
    ],
  },
  {
    id: "equations-differentielles",
    number: 6,
    title: "Équations Différentielles",
    icon: "🔄",
    color: "from-cyan-500 to-blue-600",
    gradient: "bg-gradient-to-br from-cyan-500/10 to-blue-600/10",
    description:
      "Équations différentielles du 1er ordre y' = ay + b : résolution, solutions, conditions initiales et applications physiques.",
    keyPoints: [
      {
        title: "Définition",
        content:
          "Une équation différentielle est une équation dont l'inconnue est une fonction y et qui fait intervenir y et sa dérivée y'. En terminale STI2D, on étudie les équations du type y' = ay + b, où a et b sont des constantes réelles (a ≠ 0).",
      },
      {
        title: "Résolution de y' = ay",
        content:
          "Les solutions de y' = ay sont les fonctions y(t) = C × eᵃᵗ, où C est une constante réelle. Si a > 0, les solutions croissent exponentiellement. Si a < 0, les solutions tendent vers 0 (décroissance exponentielle).",
      },
      {
        title: "Résolution de y' = ay + b",
        content:
          "Les solutions de y' = ay + b sont y(t) = C × eᵃᵗ − b/a. La solution particulière constante est y₀ = −b/a. La solution générale est : y(t) = C × eᵃᵗ + (−b/a). Avec une condition initiale y(0) = y₀, on trouve C = y₀ − (−b/a) = y₀ + b/a.",
      },
      {
        title: "Condition initiale",
        content:
          "La condition initiale y(t₀) = y₀ permet de déterminer la constante C. On remplace t par t₀ et y par y₀ dans la solution générale, puis on résout pour C. Cela donne l'unique solution du problème.",
      },
      {
        title: "Applications physiques",
        content:
          "Circuit RC : charge/décharge d'un condensateur → u(t) = E(1 − e^(−t/RC)) ou u(t) = U₀ × e^(−t/RC). Décroissance radioactive : N(t) = N₀ × e^(−λt). Refroidissement de Newton : T(t) = T_ext + (T₀ − T_ext) × e^(−kt).",
      },
    ],
    formulas: [
      {
        name: "Solution de y' = ay",
        formula: "y(t) = C × eᵃᵗ",
        description: "C constante déterminée par la condition initiale",
      },
      {
        name: "Solution de y' = ay + b",
        formula: "y(t) = C × eᵃᵗ − b/a",
        description: "Solution générale avec second membre",
      },
      {
        name: "Solution particulière",
        formula: "y₀ = −b/a",
        description: "C'est la solution constante (asymptote)",
      },
      {
        name: "Constante de temps",
        formula: "τ = −1/a  (si a < 0)",
        description: "Temps caractéristique de l'évolution",
      },
      {
        name: "Charge condensateur",
        formula: "u(t) = E(1 − e^(−t/τ))",
        description: "τ = RC, circuit RC en charge",
      },
    ],
    quiz: [
      {
        question: "Quelle est la solution générale de y' = 3y ?",
        options: ["y = 3t + C", "y = C × e³ᵗ", "y = Ce⁻³ᵗ", "y = 3eᵗ"],
        correctIndex: 1,
        explanation:
          "Les solutions de y' = ay sont y(t) = C × eᵃᵗ. Ici a = 3, donc y(t) = C × e³ᵗ.",
      },
      {
        question: "La solution particulière constante de y' = −2y + 6 est :",
        options: ["y = 3", "y = −3", "y = 6", "y = −6"],
        correctIndex: 0,
        explanation:
          "La solution particulière constante est y₀ = −b/a = −6/(−2) = 3.",
      },
      {
        question: "Si y' = −y et y(0) = 5, alors y(t) = ?",
        options: ["5eᵗ", "5e⁻ᵗ", "−5eᵗ", "e⁻⁵ᵗ"],
        correctIndex: 1,
        explanation:
          "y(t) = C × e⁻ᵗ. Avec y(0) = 5 : C × e⁰ = C = 5. Donc y(t) = 5e⁻ᵗ.",
      },
      {
        question: "Dans un circuit RC, la constante de temps τ vaut :",
        options: ["R/C", "R × C", "C/R", "1/(R×C)"],
        correctIndex: 1,
        explanation:
          "La constante de temps d'un circuit RC est τ = R × C (en secondes, si R en Ohms et C en Farads).",
      },
    ],
  },
  {
    id: "nombres-complexes",
    number: 7,
    title: "Nombres Complexes",
    icon: "💠",
    color: "from-fuchsia-500 to-pink-600",
    gradient: "bg-gradient-to-br from-fuchsia-500/10 to-pink-600/10",
    description:
      "Nombres complexes : forme algébrique, module, argument, forme exponentielle et applications géométriques.",
    keyPoints: [
      {
        title: "Définition et forme algébrique",
        content:
          "Un nombre complexe z s'écrit z = a + ib, avec a = Re(z) (partie réelle), b = Im(z) (partie imaginaire), et i² = −1. L'ensemble des nombres complexes est noté ℂ. Deux complexes sont égaux ssi leurs parties réelles ET imaginaires sont égales.",
      },
      {
        title: "Conjugué et opérations",
        content:
          "Le conjugué de z = a + ib est z̄ = a − ib. Propriétés : z × z̄ = a² + b² = |z|² | z + z̄ = 2a | z − z̄ = 2ib. Opérations : (z₁ + z₂) = z₁ + z₂ pour l'addition, idem pour la multiplication.",
      },
      {
        title: "Module et argument",
        content:
          "Le module de z = a + ib est |z| = √(a² + b²), c'est la distance OM dans le plan complexe. L'argument de z (noté arg(z)) est l'angle θ tel que a = |z|cos(θ) et b = |z|sin(θ). La forme trigonométrique est z = |z|(cos θ + i sin θ).",
      },
      {
        title: "Forme exponentielle",
        content:
          "Notation d'Euler : e^(iθ) = cos θ + i sin θ. Tout complexe non nul s'écrit z = r × e^(iθ) avec r = |z| et θ = arg(z). Multiplication : r₁e^(iθ₁) × r₂e^(iθ₂) = r₁r₂ × e^(i(θ₁+θ₂)). Les modules se multiplient, les arguments s'ajoutent.",
      },
      {
        title: "Équations du second degré dans ℂ",
        content:
          "Pour az² + bz + c = 0 : calculer Δ = b² − 4ac. Si Δ > 0 : deux solutions réelles. Si Δ = 0 : une solution double. Si Δ < 0 : deux solutions complexes conjuguées z = (−b ± i√|Δ|) / (2a).",
      },
      {
        title: "Interprétation géométrique",
        content:
          "Le point M d'affixe z = a + ib a pour coordonnées (a, b). |z₁ − z₂| = distance entre les points M₁ et M₂. arg(z₁ − z₂) = angle que fait le vecteur M₂M₁ avec l'axe des abscisses.",
      },
    ],
    formulas: [
      {
        name: "Nombre imaginaire pur",
        formula: "i² = −1",
        description: "Définition fondamentale de i",
      },
      {
        name: "Module",
        formula: "|z| = √(a² + b²)",
        description: "Pour z = a + ib",
      },
      {
        name: "Formule d'Euler",
        formula: "e^(iθ) = cos θ + i sin θ",
        description: "Lien entre exponentielle et trigonométrie",
      },
      {
        name: "Produit de modules",
        formula: "|z₁ × z₂| = |z₁| × |z₂|",
        description: "Le module du produit = produit des modules",
      },
      {
        name: "Argument du produit",
        formula: "arg(z₁ × z₂) = arg(z₁) + arg(z₂)",
        description: "Les arguments s'ajoutent [2π]",
      },
      {
        name: "Discriminant négatif",
        formula: "z = (−b ± i√|Δ|) / (2a)",
        description: "Solutions complexes quand Δ < 0",
      },
    ],
    quiz: [
      {
        question: "Que vaut i² ?",
        options: ["1", "−1", "i", "−i"],
        correctIndex: 1,
        explanation:
          "Par définition, i² = −1. C'est la base de tout le calcul complexe.",
      },
      {
        question: "Quel est le module de z = 3 + 4i ?",
        options: ["7", "5", "25", "√7"],
        correctIndex: 1,
        explanation:
          "|z| = √(3² + 4²) = √(9 + 16) = √25 = 5.",
      },
      {
        question: "Le conjugué de z = 2 − 3i est :",
        options: ["−2 + 3i", "2 + 3i", "−2 − 3i", "3 − 2i"],
        correctIndex: 1,
        explanation:
          "Le conjugué de z = a + ib est z̄ = a − ib. Donc le conjugué de 2 − 3i est 2 + 3i.",
      },
      {
        question: "Sous forme exponentielle, e^(iπ) vaut :",
        options: ["1", "−1", "i", "−i"],
        correctIndex: 1,
        explanation:
          "e^(iπ) = cos(π) + i sin(π) = −1 + 0i = −1. C'est la célèbre identité d'Euler !",
      },
      {
        question: "L'équation z² + 4 = 0 a pour solutions :",
        options: ["z = ±2", "z = ±2i", "z = ±4i", "Pas de solution"],
        correctIndex: 1,
        explanation:
          "z² = −4. Donc z = ±√(−4) = ±2i (car √(−4) = i√4 = 2i).",
      },
    ],
  },
  {
    id: "trigonometrie",
    number: 8,
    title: "Fonctions Trigonométriques",
    icon: "🔵",
    color: "from-sky-500 to-blue-600",
    gradient: "bg-gradient-to-br from-sky-500/10 to-blue-600/10",
    description:
      "Fonctions sinus et cosinus : propriétés, dérivées, représentations graphiques et équations trigonométriques.",
    keyPoints: [
      {
        title: "Le cercle trigonométrique",
        content:
          "Le cercle trigonométrique est le cercle de centre O et de rayon 1. Un angle θ (en radians) correspond au point M(cos θ ; sin θ) sur ce cercle. Conversions : π rad = 180°. Les angles remarquables : 0, π/6, π/4, π/3, π/2, π...",
      },
      {
        title: "Fonctions sin et cos",
        content:
          "cos et sin sont définies sur ℝ, à valeurs dans [−1 ; 1]. Elles sont périodiques de période 2π : cos(x + 2π) = cos(x) et sin(x + 2π) = sin(x). cos est paire (cos(−x) = cos(x)) et sin est impaire (sin(−x) = −sin(x)).",
      },
      {
        title: "Dérivées des fonctions trigonométriques",
        content:
          "(cos x)' = −sin x | (sin x)' = cos x. Plus généralement : (cos(u))' = −u' × sin(u) et (sin(u))' = u' × cos(u). Ces formules sont essentielles pour l'étude de fonctions.",
      },
      {
        title: "Formules fondamentales",
        content:
          "cos²(x) + sin²(x) = 1 (pour tout x). Formules d'addition : cos(a+b) = cos a cos b − sin a sin b | sin(a+b) = sin a cos b + cos a sin b. Formules de duplication : cos(2x) = cos²x − sin²x = 2cos²x − 1 | sin(2x) = 2 sin x cos x.",
      },
      {
        title: "Équations trigonométriques",
        content:
          "cos(x) = cos(a) ⟺ x = a + 2kπ ou x = −a + 2kπ. sin(x) = sin(a) ⟺ x = a + 2kπ ou x = π − a + 2kπ. (k ∈ ℤ). Ne pas oublier les deux familles de solutions !",
      },
      {
        title: "Valeurs remarquables",
        content:
          "cos(0) = 1, sin(0) = 0 | cos(π/6) = √3/2, sin(π/6) = 1/2 | cos(π/4) = √2/2, sin(π/4) = √2/2 | cos(π/3) = 1/2, sin(π/3) = √3/2 | cos(π/2) = 0, sin(π/2) = 1 | cos(π) = −1, sin(π) = 0.",
      },
    ],
    formulas: [
      {
        name: "Dérivée de cos",
        formula: "(cos x)' = −sin x",
        description: "Attention au signe !",
      },
      {
        name: "Dérivée de sin",
        formula: "(sin x)' = cos x",
        description: "La dérivée du sinus est le cosinus",
      },
      {
        name: "Relation fondamentale",
        formula: "cos²x + sin²x = 1",
        description: "Toujours vraie, pour tout x",
      },
      {
        name: "Formule de duplication",
        formula: "cos(2x) = 2cos²x − 1",
        description: "Aussi = 1 − 2sin²x",
      },
      {
        name: "Sinus double angle",
        formula: "sin(2x) = 2 sin x cos x",
        description: "Formule de duplication du sinus",
      },
      {
        name: "Conversion degrés/radians",
        formula: "π rad = 180°",
        description: "Pour convertir : x° = x × π/180 rad",
      },
    ],
    quiz: [
      {
        question: "Que vaut cos(π) ?",
        options: ["0", "1", "−1", "π"],
        correctIndex: 2,
        explanation:
          "cos(π) = cos(180°) = −1. Le point correspondant sur le cercle trigonométrique est (−1, 0).",
      },
      {
        question: "Quelle est la dérivée de f(x) = sin(3x) ?",
        options: ["cos(3x)", "3cos(3x)", "−3cos(3x)", "3sin(3x)"],
        correctIndex: 1,
        explanation:
          "(sin u)' = u' cos u avec u = 3x, u' = 3. Donc f'(x) = 3cos(3x).",
      },
      {
        question: "La période de la fonction cos est :",
        options: ["π", "2π", "π/2", "4π"],
        correctIndex: 1,
        explanation:
          "Les fonctions cos et sin sont périodiques de période 2π : cos(x + 2π) = cos(x).",
      },
      {
        question: "cos²(x) + sin²(x) = ?",
        options: ["0", "2", "1", "cos(2x)"],
        correctIndex: 2,
        explanation:
          "C'est la relation fondamentale de la trigonométrie : cos²x + sin²x = 1, valable pour tout réel x.",
      },
      {
        question: "Combien vaut sin(π/6) ?",
        options: ["1/2", "√2/2", "√3/2", "1"],
        correctIndex: 0,
        explanation:
          "sin(π/6) = sin(30°) = 1/2. C'est une valeur remarquable à connaître par cœur.",
      },
    ],
  },
];
