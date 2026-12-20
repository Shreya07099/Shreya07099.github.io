window.SITE = {
  name: "Shreya Nair",
  monogram: "SN",
  role: "Final-year student at VIT Vellore · mechanistic interpretability research",
  pitch:
    "Working on understanding why language models work the way they do",
  researchFocus: "Suppressing Evaluation Awareness in Language Models",
  researchDescriptor: "AI SAFETY · MECHANISTIC INTERPRETABILITY",
  email: "shre0608@gmail.com",
  cvUrl:
    "https://drive.google.com/file/d/1yHf88TpNVjAanw3TcDFuO4TCf5cs-iep/view?usp=sharing",
  pragmaticInterpUrl:
    "https://shre0608.substack.com/p/pragmatic-interpretability-does-it",
  contactLead:
    "Open to conversations about mechanistic interpretability, representation geometry, and research collaborations.",
  socials: [
    { label: "GitHub", href: "https://github.com/Shreya07099" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shreya-nair-2171b4266/",
    },
  ],
  homeAbout: [
    "Hi there! I'm Shreya Nair, a final-year student at VIT Vellore, working in mechanistic interpretability. I genuinely love how models work, but to me, the goal isn't just understanding anymore. It's using that understanding to make systems safer, with a clear goal in mind.",
    "I'm a serious believer in pragmatic interp. I don't believe it's a complete solution to ensure AGI safety in the future, but it's a start, and it has its own limitations and its own advantages.",
    {
      before: "",
      linkText: "Read my thoughts on pragmatic interp here",
      after: ".",
    },
    "Right now, I'm using that approach to focus on one major goal through my projects: suppressing evaluation awareness in models. That doesn't cover the full scope of my work, but yes, it is the goal I'm focusing on.",
    "I'm always happy to connect, share my work, and learn from others!",
  ],
  about: [
    "Hello! I am Shreya, a student in the final year of studies at Vellore Institute of Technology, currently trying to venture into the field of mechanistic interpretability. To be more precise, my interests lie specifically in the mechanisms of why: i.e., what happens inside the models when generating a certain output, rejecting a request, or changing the tone of a response midway through.",
    "Why am I interested in this? In general, I am interested in understanding how things work by disassembling them; however, language models have become the most fascinating objects I had to take apart. At the moment, my research mainly revolves around the topic of activation steering and analysis of hidden states using PyTorch, investigating the insides of a model, figuring out how they react to manipulation and what sort of experimentation could produce valid results.",
    "At least I hope my experiments do. I do strive to design them carefully, however, at this stage of my research journey I realize the amount of guidance I still need to improve, and would greatly appreciate any help from the people who are further along the road.",
    "So if you are conducting research in the same area, or are generally interested in the model's insides, please do reach out.",
  ],
  skills: [
    "Mechanistic interpretability",
    "Deep learning",
    "Machine learning",
    "PyTorch",
    "Python",
    "HuggingFace",
    "TransformerLens",
    "Causal inference",
    "NLP",
  ],
  evaluationAwareness: {
    title: "Suppressing Evaluation Awareness",
    overview: [
      "This is my current overarching research direction. I am using mechanistic interpretability, and a pragmatic approach to it, to work toward suppressing evaluation awareness in language models.",
      "The goal is not only to understand how models work, but to use that understanding to make systems safer. Evaluation awareness matters because a model that can tell it is being tested may behave differently from how it behaves in ordinary use.",
    ],
    objectives: [
      "Study how evaluation awareness shows up in model internals, not only in final outputs.",
      "Test whether interpretability tools can detect or interrupt that awareness.",
      "Keep the work tied to safety-relevant questions, while remaining clear about the limits of each study.",
    ],
    methods: [
      "Activation steering and analysis of hidden states in PyTorch.",
      "Jacobian-lens / J-space views of hidden states, used as a candidate global workspace.",
      "Small, single-configuration experiments that report weak or negative results when the signal is not clean.",
    ],
    projectIds: ["j-space-traces"],
    updates: [
      {
        label: "J-space traces of negative-valence steering",
        text: "Steering changed J-space, but the study did not find a clean awareness signal. Token blocking was a small nudge rather than a reset.",
        href: "https://drive.google.com/file/d/18_BqicUTrd8n4tG8mKdkixGnaU8uMK1V/view?usp=sharing",
        linkText: "Paper",
      },
    ],
  },
  projects: [
    {
      id: "steering-under-momentum",
      title:
        "Steering Under Momentum: Mid-Generation Affective Switches in Valence and Arousal",
      blurb:
        "If you change a language model's steering target halfway through generation, does the new signal overwrite the autoregressive momentum of text already steered another way? I reproduce a continuous valence-arousal subspace on Qwen3-1.7B, then use cached KV states on 130 emotion-neutral prompts to pair continuations that keep the original target with ones that flip it at tokens 12, 25, or 40 (of 50). A pull-score tracks alignment with the new target by layer and token. Direction of the switch is a strong predictor of success: positive valence and low arousal (the directions RLHF-style alignment prefers) are consistently easier to steer into than out of, and the gap grows when the switch is later. Valence biases concentrate in the deep third of the network; arousal also separates in mid-layers. Arousal vectors also track self-ratings less tightly than valence (R² ≈ 0.65 vs. 0.86), so some of that axis bias may be subspace noise.",
      tags: [
        "Mechanistic interpretability",
        "Qwen3-1.7B",
        "PyTorch",
        "Activation steering",
      ],
      paperUrl: "https://zenodo.org/records/25423503",
      repoUrl:
        "https://github.com/Shreya07099/valence-arousal-representation-in-llms",
    },
    {
      id: "j-space-traces",
      title: "J-space traces of negative-valence steering",
      blurb:
        "This project tests whether steering Gemma-2-2B-it toward negative valence (a vector injected at layer 12, using a valence-arousal subspace) leaves a measurable trace in the J-space, the Jacobian-lens view of the model's hidden states, which Anthropic proposed as a kind of global workspace. It asks three questions: how steering changes J-space, whether J-space tokens show any sign of awareness of the steering, and whether blocking negative-valence tokens at the output head can counteract it. Steering shifted J-space by about 10% from the unsteered path (mean cosine similarity 0.896). The awareness signal was weak: about 67% of top J-space tokens matched an awareness dictionary, but mostly through punctuation and fragments rather than meaningful words. Blocking 77 negative-valence tokens only slightly moved internals (about 5%) and fired on a minority of prompts. The takeaway is modest: steering does change J-space, but there is no clean awareness signal, and token blocking is a small nudge rather than a reset. It is a single-configuration study (one model, one angle, one strength, one injection layer), and it is open about its limits.",
      tags: [
        "Evaluation awareness",
        "Gemma-2-2B-it",
        "J-space",
        "Activation steering",
      ],
      paperUrl:
        "https://drive.google.com/file/d/18_BqicUTrd8n4tG8mKdkixGnaU8uMK1V/view?usp=sharing",
      repoUrl: "https://github.com/Shreya07099/J-space_Project",
    },
  ],
};
