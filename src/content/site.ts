export const SITE = {
  name: "The Center for Energy Medicine",
  tagline: "Integrative & Functional Medicine",
  doctor: "Dr. Aruna Bakhru, M.D., F.A.C.P.",
  phone: "(845) 463-1044",
  phoneHref: "tel:+18454631044",
  city: "Poughkeepsie, NY",
  email: "thecenterforenergymedicine@gmail.com",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
  { label: "Books", href: "/books" },
  { label: "Media", href: "/media" },
  { label: "Forms & Policies", href: "/forms" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const SOCIALS = [
  { label: "Twitter", href: "https://twitter.com/EnergyMedDoc" },
  { label: "Facebook", href: "https://www.facebook.com/Center-for-Energy-Medicine-586979734749755/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aruna-bakhru-m-d-f-a-c-p-81462a17" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UC9OnQE4hBMLAas76JddbmiA" },
];

export const SERVICES = {
  energy: {
    title: "Energy Medicine",
    items: [
      "Meridian Stress Assessment",
      "Emotional Stress Integration",
      "Homeopathy & Flower Remedies",
      "Guided Imagery & EFT Tapping",
      "Sound Therapy & Chakra Balancing",
      "Bach Flowers & Australian Bush Flowers",
      "Aromatherapy & Essential Oils",
      "Crystals and Gemstones",
    ],
  },
  wellbeing: {
    title: "Health and Wellbeing",
    items: [
      "Nutritional Medicine & IV Infusions",
      "Functional Medicine Lab Testing",
      "Toxicity & Heavy Metal Testing",
      "Bioidentical Hormone Therapy",
      "Environmental Allergy Treatment",
      "Food Sensitivity Testing",
      "Gut Restoration & Detoxification",
      "Metabolic Weight Management",
    ],
  },
};

// Each slide carries its own photo, in the same order as the original site's slideshow
// (slide2, slide1, slide3, slide5), so the words always sit over the right picture.
export const HERO_SLIDES = [
  {
    image: "/images/efffe8742f.jpg", // original slide2.jpg
    eyebrow: "Energy Medicine",
    title: "You are more than just your physical body",
    text: "Health lives in the realm of energy. When the field is balanced, the body can heal.",
  },
  {
    image: "/images/bfb0d89d54.jpg", // original slide1.jpg
    eyebrow: "Mind · Body · Energy",
    title: "The most powerful pharmacy in the world is your mind",
    text: "Thought patterns shape wellness. We help you find the ones holding you back and replace them with healing ones.",
  },
  {
    image: "/images/4d543b5c48.jpg", // original slide3.jpg
    eyebrow: "Think About It",
    title: "Can you touch… or feel… or see… the mind? Why not?",
    text: "The mind can’t be touched, felt, or seen, yet it shapes every part of your health.",
  },
  {
    image: "/images/472c1e0ada.jpg", // original slide5.jpg
    eyebrow: "Integrative Care",
    title: "Because the mind is in the realm of energy",
    text: "Board-certified internal medicine, woven together with homeopathy, nutrition, herbal medicine, and emotional stress integration.",
  },
];

export const PRODUCTS = [
  { name: "Vivix", desc: "Cellular rejuvenation blend", img: "/images/fce07071f6.jpg", href: "https://us.shaklee.com/site/arunabakhru/Nutrition/Targeted-Solutions/Aging-Well/Vivix%C2%AE/p/21500?categoryCode=" },
  { name: "Vitalizer", desc: "Complete daily nutrition", img: "/images/vitalizer.png", href: "https://us.shaklee.com/site/arunabakhru/Nutrition/Essential-Nutrition/Multivitamins/Vitalizer%E2%84%A2-Gold/p/20284?categoryCode=1" },
  { name: "Personal Care", desc: "Clean skin & body care", img: "/images/a0b3042b0a.jpg", href: "https://us.shaklee.com/site/arunabakhru/Personal-Care/c/400" },
  { name: "Healthy Home", desc: "Non-toxic household", img: "/images/ef9d4dd748.jpg", href: "https://us.shaklee.com/site/arunabakhru/Green-Home/c/500" },
  { name: "Essential Oils", desc: "Pure therapeutic oils", img: "/images/65d9a8e8b3.jpg", href: "https://www.youngliving.com/en_US/products/essential-oils/singles?sponsorid=792585&enrollerid=792585&utm_campaign=s5_79510" },
  { name: "Thorne Foundational Stack", desc: "Foundational nutrients", img: "/images/a4080a8b09.png", href: "https://s.thorne.com/PP3LQ" },
  { name: "Hair Care", desc: "Healthy hair nutrition", img: "/images/2879ca8e14.jpg", href: "https://www.youngliving.com/us/en/category/hair-care?sort=%7B%22sort%22%3A%5B%7B%22field%22%3A%22sort_string_name%22%2C%22direction%22%3A%22ASC%22%7D%2C%7B%22field%22%3A%22sort_number_price%22%2C%22direction%22%3A%22ASC%22%7D%5D%7D" },
  { name: "Oral Care", desc: "Natural oral health", img: "/images/e23ef88ce8.jpg", href: "https://www.youngliving.com/us/en/category/dental-care?sort=%7B%22sort%22%3A%5B%7B%22field%22%3A%22sort_string_name%22%2C%22direction%22%3A%22ASC%22%7D%2C%7B%22field%22%3A%22sort_number_price%22%2C%22direction%22%3A%22ASC%22%7D%5D%7D" },
  { name: "Healthy Weight", desc: "Sustainable weight wellness", img: "/images/7e671c2627.jpg", href: "https://us.shaklee.com/site/arunabakhru/Nutrition/Healthy-Weight/c/300" },
];

export const BRAND_BANNERS = [
  { name: "Thorne", img: "/images/c6638762ed.png", href: "https://www.thorne.com/u/arunabakrumd" },
  { name: "Meology", img: "/images/88575658e9.png", href: "https://meology.shaklee.com/?lang=en_US&country=US&site=arunabakhru" },
  { name: "Young Living", img: "/images/a33e107fc4.jpg", href: "https://www.youngliving.com/us/en/referral/792585" },
];

export const OPPORTUNITIES = [
  { name: "Shaklee Distributor Benefits", href: "https://us.shaklee.com/site/arunabakhru/distributor-benefits" },
  { name: "Young Living Opportunity", href: "https://www.youngliving.com/en_US/opportunity/products?sponsorid=792585&enrollerid=792585&utm_campaign=s5_79510" },
];

export const BOOKS_INTRO = {
  kicker: "Now Available",
  title: "Nutrition and Integrative Medicine for Clinicians",
};

// Both books edited by Dr. Bakhru. The newest comes first.
export const BOOKS = [
  {
    badge: "New · Volume 2",
    title: "Nutrition and Integrative Medicine for Clinicians: Volume 2",
    text: "Mystery illnesses can be helped, and this book lays the groundwork for it. Building on its predecessor, this essential peer-reviewed resource helps practitioners evaluate illnesses that are difficult to diagnose and put patients on a healthy path to recovery.",
    cover: "/images/291bb9816f.jpg",
    href: "https://www.amazon.com/Nutrition-Integrative-Medicine-Clinicians-Two/dp/0367428954/?tag=httpwwwthecen-20",
    cta: "Order on Amazon",
  },
  {
    badge: "Volume 1",
    title: "Nutrition and Integrative Medicine: A Primer for Clinicians",
    text: "While medical professionals continue to practice traditional allopathic medicine, the public has turned toward nutritional and integrative medical therapies, especially for addressing the proliferation of chronic diseases.",
    cover: "/images/c04acf7477.jpg",
    href: "https://www.amazon.com/dp/1498759483?tag=httpwwwthecen-20",
    cta: "Order on Amazon",
  },
];

export const QA = {
  kicker: "Taylor & Francis Editor Q&A",
  title: "A conversation with Dr. Aruna Bakhru",
  text: "CRC Press sat down with Dr. Bakhru, editor of Nutrition and Integrative Medicine: A Primer for Clinicians, to discuss why the public has turned toward nutritional and integrative therapies while medicine holds to its traditional course.",
};

export const WELCOME = {
  title: "Welcome to the Center for Energy Medicine",
  paragraphs: [
    "Dr. Aruna Bakhru blends board-certified internal medicine with the energy field model of healing. Using meridian stress assessment to find hidden patterns in the body's energy field, she restores balance with homeopathy, flower remedies, nutrition, herbal medicine, essential oils, and chakra remedies.",
    "She also uses emotional stress integration to uncover the thought patterns interfering with wellness, then guided imagery to help patients break free of limiting beliefs. Her practice includes a special focus on environmental medicine: the 21st-century illnesses and allergies caused by everyday chemical exposures.",
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "Since I have been seeing Dr. Bakhru regularly, I have gradually been feeling better. Not just physically but I have a feeling of well-being. For as long as I can remember I never felt well. No matter what doctor I would go to, there was never anything they could find wrong with me. Thanks to Dr. Bakhru we have discovered many food allergies. Now I stay away from these foods and take the remedies provided, I feel so much better and believe I am on my way to a better life.",
    name: "Patient",
  },
  {
    quote:
      "I have had such a great experience with the energy medicine that I brought my 19 year old son to see Dr. Bakhru because of some rage issues. After the session he was a different person. He immediately opened up to me about some past issues that were weighing heavy on his mind. He went alone to his second session and requested that she help him quit smoking. It is 10 weeks later and he still has not picked up a cigarette and hasn't had any cravings. He has more energy and his outlook on life is better. Energy Medicine provides answers. I would, and do, recommend this to everyone.",
    name: "Grateful Parent",
  },
  {
    quote:
      "My daughter had a long history of illness since the day after she was born. We began working with Dr. Bakhru using numerous remedies and gradually she began to open up, become more affectionate, and finally more confident. This past month she announced she was going to try out for the school musical. This is a child with a beautiful voice who had refused to sing in front of her family, let alone an audience! She did it, and lo and behold, she is the lead now. We see that light at the end of the tunnel.",
    name: "K. B., Holistic Nutritionist",
  },
  {
    quote:
      "While working on my doctorate in Holistic Nutrition, I knew I still had deep scars from a very traumatic childhood affecting my health. I was amazed that Dr. Bakhru, on the very first visit, zeroed in not only on the fact that something traumatic had occurred but the exact age it occurred and what it had done to me on a deep emotional level. The changes have been wonderful and have had a powerful effect on my professional life as well as personal life.",
    name: "K. B., Holistic Nutritionist",
  },
  {
    quote:
      "I am 18 years old and had been suffering from fibromyalgia, candida, chronic severe migraines, allergies, anxiety, acid reflux, and insomnia since I was 10. For 8 long years the answers from good doctors were 'it's all in your head' or 'there's nothing we can do for you.' I have been going for energy testing with Dr. Bakhru since November and I am not bedridden anymore. My skin has amazingly cleared up and my confidence has been almost completely restored. Nothing and no doctor could help me for the longest time. Now my life is changing day by day.",
    name: "C. G.",
  },
  {
    quote:
      "Thank you for seeing me yesterday, the session was incredible. Trying to explain to people the metamorphosis that takes place in that chair is impossible.",
    name: "M. K.",
  },
];

export const ABOUT = {
  title: "About Dr. Aruna Bakhru",
  intro:
    "After completing her Bachelor's degree in Medicine and Surgery from Lady Hardinge Medical College, University of Delhi, India, she completed her residency at University of Maryland Capital Region Medical Center, Maryland, U.S.A. She is in private practice in Poughkeepsie, NY.",
  paragraphs: [
    "Although she also has a conventional internal medicine practice, her real passion lies in integrating conventional medicine with the energy field model. Using meridian stress assessment readings to find hidden patterns in a person's energy field, she restores balance with homeopathy, flower remedies, nutrition, herbal medicine, essential oils, and even chakra remedies.",
    "She also uses emotional stress integration to find abnormal thought patterns that interfere with wellness, then guided imagery to help the patient break free of limiting thought patterns.",
    "Additionally, she has a deep interest in environmental medicine: treating the 21st-century illnesses and allergies caused by exposure to the chemicals we use in everyday life.",
  ],
  credentials: [
    "Board Certified in Internal Medicine",
    "Fellow of the American College of Physicians, awarded for professional accomplishment, personal integrity, and superior competence in Internal Medicine",
    "Listed in the millennium edition of Marquis Who's Who in America",
    "Listed in Who's Who in Medicine and Healthcare and Who's Who in the World",
    "Editor, Nutrition and Integrative Medicine for Clinicians (CRC Press)",
  ],
};

export const POLICIES = [
  "It is the patient's responsibility to get a referral from this office PRIOR to a visit to a participating specialist. No referrals will be given after the appointment has occurred. All referrals to other providers require 5 business days to be processed.",
  "All forms which require completion and signature by Dr. Bakhru require 5 business days to process. There is a $10 form fee, payable when you pick up the form.",
  "Phone calls to Dr. Bakhru will be returned only if the caller leaves a specific request or question. Calls are returned at Dr. Bakhru's convenience and availability. If you use call blocking, please disable it so she can return your call.",
  "This office will contact patients when referrals and forms are ready for pickup. Please do not call repeatedly; it slows the office and takes Dr. Bakhru away from patients.",
  "Under no circumstances may any patient enter the examination area without an appointment and the approval of Dr. Bakhru or the office manager, per HIPAA regulations and patient confidentiality.",
  "Prescriptions and refills must be obtained during regular business hours, in person. Please do not wait until your last pill to schedule an appointment.",
];

export const INFO_SHEETS = [
  { name: "Wellness Profile Questionnaire", file: "wellness_questionnaire.pdf" },
  { name: "Guidelines for Hemorrhoidal Care", file: "hemorrhoidal_care.pdf" },
  { name: "Head Injuries", file: "head_injuries.pdf" },
  { name: "Coping with Heartburn & Reflux", file: "coping_with_heartburn.pdf" },
  { name: "State Domestic Violence Programs", file: "state_domestic_violence_programs.pdf" },
  { name: "How Diabetes Affects the Body", file: "how_diebetes_affects_the_body.pdf" },
  { name: "Steps for Using Your Inhaler", file: "steps_for_using_your_inhaler.pdf" },
  { name: "Breast Self-Examination", file: "breat_self_examination.pdf" },
  { name: "Depression Self-Rating Test", file: "depression_self_rating_test.pdf" },
  { name: "Mood Questionnaire (Nine-Symptom Checklist)", file: "mood_questionnaire.pdf" },
  { name: "Guide to Desensitizing a Room", file: "guide_desensitizing_room.pdf" },
  { name: "Fast Food: What's In It for You?", file: "fast_food_whats_in_it.pdf" },
  { name: "Vitamin Safety Index", file: "safety_index.pdf" },
  { name: "Balancing Your Fats brochure", file: "balancing_your_fats.pdf" },
  { name: "Basic Shoe Fitting Guidelines", file: "basic_shoefitting_guidelines.pdf" },
  { name: "Exercises for Cervical Strain", file: "excercises_for_cervical_strain.pdf" },
  { name: "Exercises for Low Back Pain", file: "excercises_for_low_back_pain.pdf" },
  { name: "Sample Extension and Posture Exercises", file: "sample_extension_and_posture_exercises.pdf" },
  { name: "Stretches for Plantar Fascitis", file: "stretches_for_plantar_fascitis.pdf" },
  { name: "Kegel Exercises", file: "kegal_excercises.pdf" },
  { name: "Types of Dietary Fiber", file: "types_of_dietary_fiber.pdf" },
  { name: "High Protein, Low Carb Plan for Hypoglycemia", file: "plan_for_spontaneous_hypoglycemia.pdf" },
  { name: "Low-Cholesterol Food Guidelines", file: "low_cholesterol_food_guidelines.pdf" },
  { name: "Diet for Premenstrual Syndrome", file: "diet_for_pms.pdf" },
  { name: "Potassium Content of Everyday Foods", file: "potassium_content_foods.pdf" },
  { name: "Purine Control", file: "purine_control.pdf" },
  { name: "Oxalate Control", file: "oxilate_control.pdf" },
  { name: "Foods High in Sodium", file: "foods_high_in_sodium.pdf" },
  { name: "You Can Quit Smoking: Consumer Guide", file: "you_can_quit_smoking.pdf" },
  { name: "Declaration of a Smoke-Free Home", file: "declaration_smoke_free_home.pdf" },
  { name: "Practical Tips for Good Sleep Hygiene", file: "practical_tips_good_sleep.pdf" },
  { name: "The Great Outdoors: Preventing Tick Bites", file: "the_great_outdoors.pdf" },
  { name: "Preventing Lyme Disease", file: "preventing_lyme_disease.pdf" },
  { name: "Avoiding Ticks", file: "avoiding_ticks.pdf" },
  { name: "Understanding Hypertension, LVH, & Stroke", file: "understanding_hypertension.pdf" },
  { name: "Hemoccult Testing Instructions", file: "three_days_prior_to_hemoccult_testing.pdf" },
  { name: "Doctor Order Slip", file: "your_doctor_has_ordered.pdf" },
];

export const FORM_DOCS = [
  { name: "Office Policies", file: "office_policies.pdf" },
  { name: "Patient Registration Form", file: "patientregistrationform.pdf" },
  { name: "Notice of Privacy Practices", file: "notice_of_privacy.pdf" },
  { name: "Insurance Authorization & Payment", file: "insurance_authorization_payment.pdf" },
  { name: "Agreement to Pay Medical Costs", file: "agreement_to_pay_medical_costs.pdf" },
  { name: "Non-Covered Services Release", file: "uncovered_services_release.pdf" },
  { name: "Medicare Authorization & Release", file: "medicare_authorization_payment_release.pdf" },
  { name: "Medical Records Release", file: "medical_records_release.pdf" },
  { name: "Informed Consent Agreement", file: "informed_consent_agreement.pdf" },
  { name: "Disclosure of Protected Health Information", file: "disclosure_of_protected_health_information.pdf" },
  { name: "Health Questionnaire", file: "health_questionnaire.pdf" },
  { name: "New York Living Will", file: "newyork_living_will.pdf" },
];

// Dr. Bakhru's own online store (shown at the top of the shop section on the home page).
export const FULLSCRIPT = {
  name: "Fullscript",
  href: "https://us.fullscript.com/s/abakhru-md/shop",
  img: "/images/fullscript-banner.jpg",
};
