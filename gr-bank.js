export const GR_QUESTIONS = [
{id:"GR-001",title:"Proper time কেন invariant?",topic:"Spacetime & SR",level:"Foundation",type:"Conceptual",question:"একটি massive particle-এর worldline বরাবর proper time-এর সংজ্ঞা দাও। আলাদা inertial observer ভিন্ন coordinate time মাপলেও proper time কেন একই?",solution:`Proper time হলো কণাটির সঙ্গে চলা ঘড়িতে মাপা সময়। Minkowski spacetime-এ (-+++) signature নিলে timelike path-এর জন্য
\\[
ds^2=\\eta_{\\mu\\nu}dx^\\mu dx^\\nu=-c^2d\\tau^2.
\\]
অতএব \\(d\\tau=\\sqrt{-ds^2}/c\\)। Lorentz transformation-এ interval \\(ds^2\\) invariant, তাই \\(d\\tau\\) এবং worldline বরাবর তার integral \\(\\Delta\\tau=\\int d\\tau\\) invariant। Coordinate time frame-নির্ভর; proper time worldline-এর নিজস্ব পরিমাপ।`},
{id:"GR-002",title:"চার-বেগের norm প্রমাণ",topic:"Four-vectors",level:"Undergraduate",type:"Derivation",question:"চার-বেগ \\(u^\\mu=dx^\\mu/d\\tau\\)-এর norm কেন \\(u^\\mu u_\\mu=-c^2\\)?",solution:`Proper time-এর সংজ্ঞা:
\\[
\\eta_{\\mu\\nu}dx^\\mu dx^\\nu=-c^2d\\tau^2.
\\]
উভয় পাশে \\(d\\tau^2\\) দিয়ে ভাগ করলে
\\[
\\eta_{\\mu\\nu}\\frac{dx^\\mu}{d\\tau}\\frac{dx^\\nu}{d\\tau}=-c^2.
\\]
যেহেতু \\(u^\\mu=dx^\\mu/d\\tau\\), তাই
\\[
\\boxed{u^\\mu u_\\mu=-c^2}.
\\]
এটি massive particle-এর চার-বেগ timelike হওয়ার invariant বক্তব্য।`},
{id:"GR-003",title:"Christoffel symbol নির্ণয়",topic:"Covariant Derivative",level:"Graduate",type:"Derivation",question:"Metric compatibility ও torsion-free শর্ত থেকে Levi-Civita connection-এর Christoffel symbol নির্ণয় করো।",solution:`Metric compatibility:
\\[
\\partial_\\lambda g_{\\mu\\nu}=g_{\\rho\\nu}\\Gamma^\\rho_{\\lambda\\mu}+g_{\\mu\\rho}\\Gamma^\\rho_{\\lambda\\nu}.
\\]
সূচক অদলবদল করে পাওয়া দুটি সমীকরণ যোগ-বিয়োগ করি। Torsion-free শর্তে \\(\\Gamma^\\rho_{\\mu\\nu}=\\Gamma^\\rho_{\\nu\\mu}\\)। ফলে
\\[
2g_{\\lambda\\rho}\\Gamma^\\rho_{\\mu\\nu}
=\\partial_\\mu g_{\\nu\\lambda}+\\partial_\\nu g_{\\mu\\lambda}-\\partial_\\lambda g_{\\mu\\nu}.
\\]
Inverse metric দিয়ে \\(\\lambda\\) index তুললে
\\[
\\boxed{\\Gamma^\\sigma_{\\mu\\nu}=\\frac12g^{\\sigma\\lambda}(\\partial_\\mu g_{\\nu\\lambda}+\\partial_\\nu g_{\\mu\\lambda}-\\partial_\\lambda g_{\\mu\\nu})}.
\\]
এটি unique metric-compatible, torsion-free connection।`},
{id:"GR-004",title:"Geodesic equation-এর উৎপত্তি",topic:"Geodesics",level:"Graduate",type:"Derivation",question:"Parallel transport শর্ত থেকে affinely parameterized geodesic equation বের করো।",solution:`Geodesic-এর tangent \\(u^\\mu=dx^\\mu/d\\lambda\\)। Affine parameter-এর জন্য tangent নিজ বরাবর parallel transported:
\\[
u^\\nu\\nabla_\\nu u^\\mu=0.
\\]
Covariant derivative প্রসারিত করলে
\\[
u^\\nu\\partial_\\nu u^\\mu+\\Gamma^\\mu_{\\nu\\rho}u^\\nu u^\\rho=0.
\\]
এখানে \\(u^\\nu\\partial_\\nu=d/d\\lambda\\), তাই
\\[
\\boxed{\\frac{d^2x^\\mu}{d\\lambda^2}+\\Gamma^\\mu_{\\nu\\rho}\\frac{dx^\\nu}{d\\lambda}\\frac{dx^\\rho}{d\\lambda}=0}.
\\]
Massive particle-এর proper time affine parameter; null path-এর proper time নেই, তাই অন্য affine parameter লাগে।`},
{id:"GR-005",title:"Riemann tensor কী পরিমাপ করে?",topic:"Curvature",level:"Graduate",type:"Conceptual",question:"Covariant derivative-এর commutator দিয়ে Riemann curvature tensor-এর অর্থ ব্যাখ্যা করো।",solution:`একটি vector-কে infinitesimal closed loop ঘুরিয়ে parallel transport করলে curvature থাকলে vector সাধারণত আগের অবস্থায় ফেরে না। এই স্থানীয় পরিবর্তন Riemann tensor দিয়ে মাপা হয়। একটি প্রচলিত convention:
\\[
(\\nabla_\\mu\\nabla_\\nu-\\nabla_\\nu\\nabla_\\mu)V^\\rho=R^\\rho{}_{\\sigma\\mu\\nu}V^\\sigma.
\\]
এখানে \\(R^\\rho{}_{\\sigma\\mu\\nu}\\) হলো Riemann tensor। Sign convention বইভেদে উল্টো হতে পারে; তাই MTW-তে ব্যবহৃত convention-এর সঙ্গে তুলনা জরুরি।`},
{id:"GR-006",title:"Einstein field equation-এর অর্থ",topic:"Einstein Equation",level:"Undergraduate",type:"Conceptual",question:"Einstein field equation-এর প্রতিটি পদের ভৌত অর্থ ব্যাখ্যা করো।",solution:`\\[
G_{\\mu\\nu}+\\Lambda g_{\\mu\\nu}=\\frac{8\\pi G}{c^4}T_{\\mu\\nu}.
\\]
এখানে \\(G_{\\mu\\nu}=R_{\\mu\\nu}-\\tfrac12Rg_{\\mu\\nu}\\) Einstein tensor; \\(R_{\\mu\\nu}\\) Ricci tensor, \\(R\\) Ricci scalar, \\(g_{\\mu\\nu}\\) metric এবং \\(\\Lambda\\) cosmological constant। \\(T_{\\mu\\nu}\\) stress-energy tensor—energy density, momentum density, pressure ও stress ধারণ করে। বাম পাশ geometry, ডান পাশ matter-energy; \\(8\\pi G/c^4\\) coupling constant।`},
{id:"GR-007",title:"Bianchi identity থেকে conservation",topic:"Conservation Laws",level:"Advanced",type:"Derivation",question:"ধ্রুবক cosmological constant-এর ক্ষেত্রে contracted Bianchi identity থেকে stress-energy conservation প্রমাণ করো।",solution:`Einstein equation:
\\[
G^{\\mu\\nu}+\\Lambda g^{\\mu\\nu}=\\kappa T^{\\mu\\nu},\quad \\kappa=8\\pi G/c^4.
\\]
Covariant divergence নিলে
\\[
\\nabla_\\mu G^{\\mu\\nu}+\\Lambda\\nabla_\\mu g^{\\mu\\nu}=\\kappa\\nabla_\\mu T^{\\mu\\nu}.
\\]
Contracted Bianchi identity বলে \\(\\nabla_\\mu G^{\\mu\\nu}=0\\); metric compatibility বলে \\(\\nabla_\\mu g^{\\mu\\nu}=0\\)। তাই
\\[
\\boxed{\\nabla_\\mu T^{\\mu\\nu}=0}.
\\]
এটি local covariant conservation law; এটি নিজে থেকেই global conserved energy নিশ্চিত করে না।`},
{id:"GR-008",title:"Schwarzschild radius ও horizon",topic:"Black Holes",level:"Advanced",type:"Conceptual",question:"Schwarzschild metric-এ Schwarzschild radius-এর অর্থ কী? Coordinate singularity ও curvature singularity আলাদা করো।",solution:`Schwarzschild line element:
\\[
ds^2=-\\left(1-\\frac{2GM}{c^2r}\\right)c^2dt^2+\\left(1-\\frac{2GM}{c^2r}\\right)^{-1}dr^2+r^2d\\Omega^2.
\\]
এখানে \\(r_s=2GM/c^2\\)। \\(r=r_s\\)-এ Schwarzschild coordinate-এ metric coefficient singular দেখায়, কিন্তু উপযুক্ত coordinate-এ horizon-এ metric regular করা যায়—এটি coordinate singularity। \\(r=0\\)-এ curvature invariant diverge করে; সেটি প্রকৃত curvature singularity।`},
{id:"GR-009",title:"Christoffel শূন্য হলেও curvature থাকতে পারে?",topic:"Equivalence Principle",level:"Graduate",type:"Conceptual",question:"একটি point-এ \\(\\Gamma^\\mu_{\\alpha\\beta}=0\\) করা গেলেই কি spacetime flat? ব্যাখ্যা করো।",solution:`না। উপযুক্ত local inertial coordinates-এ একটি নির্দিষ্ট point \\(p\\)-এ Christoffel symbol শূন্য করা যায়:
\\[
\\Gamma^\\mu_{\\alpha\\beta}(p)=0.
\\]
কিন্তু Riemann tensor একটি tensor; coordinate transformation দিয়ে nonzero curvature মুছে ফেলা যায় না। তাই \\(R^\\mu{}_{\\nu\\alpha\\beta}(p)\\ne0\\) হতে পারে। Connection-এর মান point-এ coordinate choice-নির্ভর; curvature intrinsic জ্যামিতিক তথ্য।`}
];
