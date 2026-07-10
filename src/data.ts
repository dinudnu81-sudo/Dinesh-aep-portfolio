import { Project, ProcessStep, Specialization, Experience, Education, Credit } from './types';

export const SPECIALIZATIONS: Specialization[] = [
  // Creative Tools
  {
    id: 'ae',
    title: 'After Effects',
    category: 'tools',
    description: 'Advanced 3D compositing, VFX, kinetic typography, dynamic tracking, and intricate motion-design systems.',
    iconName: 'Sparkles',
    proficiency: 95,
    examples: ['Custom HUD overlays', 'Lyrical typography particles', '3D camera projection matches']
  },
  {
    id: 'pr',
    title: 'Premiere Pro',
    category: 'tools',
    description: 'Expert-level timeline organization, pacing, offline editing, audio-syncing, and multicam synchronization.',
    iconName: 'Sliders',
    proficiency: 98,
    examples: ['High-tempo pacing', 'Seamless dialogue cuts', 'Rhythmic sound design sync']
  },
  {
    id: 'dr',
    title: 'DaVinci Resolve',
    category: 'tools',
    description: 'Professional color grading, custom nodes, HDR wheels, noise reduction, tracking power windows, and film emulation.',
    iconName: 'Contrast',
    proficiency: 92,
    examples: ['Teal & Orange cinematic grade', 'Film-print emulations', 'Face tracking glow masks']
  },
  {
    id: 'ps',
    title: 'Photoshop',
    category: 'tools',
    description: 'Asset preparation, matte painting, digital manipulation, style frames, and visual layout drafting.',
    iconName: 'Layers',
    proficiency: 90,
    examples: ['Seamless background cleaning', 'VFX matte backplates', 'Custom poster thumbnail designs']
  },
  // Creative Services
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    category: 'services',
    description: 'Breathing life into vector elements, typography, and logos, ensuring fluid motion paths and perfect easing.',
    iconName: 'Compass',
    proficiency: 94,
    examples: ['Animated logo idents', 'Dynamic infobox templates', 'Promotional product 3D compositions']
  },
  {
    id: 'lyrical',
    title: 'Lyrical Video Editing',
    category: 'services',
    description: 'Translating auditory poetry into dynamic typography overlays, paced exactly to the rhythmic heartbeats of music.',
    iconName: 'Music',
    proficiency: 97,
    examples: ['Syncopated visual transitions', 'Particle-based letters', 'Acoustic tempo pacing']
  },
  {
    id: 'wedding',
    title: 'Wedding Films',
    category: 'services',
    description: 'Crafting premium, timeless love stories. Capturing candid emotional expressions and coloring them in warm, golden champagne tones.',
    iconName: 'Heart',
    proficiency: 93,
    examples: ['Elegant highlight teasers', 'Speeches-driven montages', 'Luxury cinematic grading']
  },
  {
    id: 'talking-head',
    title: 'Talking Head Videos',
    category: 'services',
    description: 'Transforming technical or professional monologues into highly engaging content with snappy zooms, icons, and text callouts.',
    iconName: 'Video',
    proficiency: 95,
    examples: ['Dynamic B-roll layering', 'Sleek animated subtitles', 'Clear sound design cues']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'lyrical-edits',
    title: 'Lyrical Echoes',
    category: 'Lyrical Edits',
    year: '2026',
    duration: '2:45 Min',
    client: 'Symphony Records',
    role: 'Lead Video Editor & Typographer',
    videoUrl: 'https://player.vimeo.com/video/76979871?h=8272b3a38a&color=DFD3C3&title=0&byline=0&portrait=0',
    previewGifUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200',
    description: 'A poetic fusion of hand-drawn typography, soft optical flares, and slow-shutter frames synced to an ambient indie track.',
    detailedDescription: 'The objective was to create a visceral lyric video for a rising indie artist. Instead of generic text overlays, every word was treated as a physical entity living within the composition, responding to the low frequencies of the bass and the crisp timbre of the vocals.',
    challenges: [
      'Creating dynamic type tracking that remains highly legible while mimicking chaotic atmospheric wind.',
      'Achieving smooth frame rate blends to transition from high-speed performance cuts into dreamy slow-motion intervals.'
    ],
    solutions: [
      'Developed custom expressions in After Effects to auto-distort and drift letters based on audio waveform peaks.',
      'Employed DaVinci Resolve Optical Flow estimation to generate synthetic intermediate frames for ultra-fluid 120fps dream loops.'
    ],
    toolsUsed: ['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Photoshop'],
    beforeImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd6a?auto=format&fit=crop&q=80&w=1200', // flat cold raw
    afterImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200', // glowing warm grade
    timelineSnapshot: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'wedding-films',
    title: 'Champagne Sunsets',
    category: 'Wedding Films',
    year: '2026',
    duration: '4:12 Min',
    client: 'Evelyn & Julian',
    role: 'Cinematographer & Colorist',
    videoUrl: 'https://player.vimeo.com/video/224288950?color=DFD3C3&title=0&byline=0&portrait=0',
    previewGifUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200',
    description: 'A luxury wedding film capturing intimate whispers and candid smiles, polished with deep warm undertones and glowing lights.',
    detailedDescription: 'Set on the coast during twilight, this luxury wedding film weaves a story based entirely on the emotional couple speeches. The visuals are color-graded to emphasize romantic, warm, timeless gold tones with soft, vintage film texture.',
    challenges: [
      'Blending harsh coastal midday glare with the incredibly soft, low-contrast sunset twilight.',
      'Managing noisy audio from outdoor wind gusts during the primary vows recording.'
    ],
    solutions: [
      'Mapped custom 3D LUTs inside DaVinci Resolve to carefully balance highlights and recover clipped sky details in the RAW footage.',
      'Utilized spectral repair tools in Adobe Audition to isolate and attenuate low-frequency wind rumbling while keeping vocals pristine.'
    ],
    toolsUsed: ['Premiere Pro', 'DaVinci Resolve', 'Adobe Audition'],
    beforeImage: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200', // dull raw
    afterImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200', // champagne warm glowing
    timelineSnapshot: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'motion-graphics',
    title: 'Ethereal Geometry',
    category: 'Motion Graphics',
    year: '2026',
    duration: '1:15 Min',
    client: 'Aether Lab',
    role: 'VFX & Motion Designer',
    videoUrl: 'https://player.vimeo.com/video/348234309?color=DFD3C3&title=0&byline=0&portrait=0',
    previewGifUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    description: 'Sleek 3D vector shapes and delicate gold filaments interacting in a weightless glass environment.',
    detailedDescription: 'A technical yet highly elegant motion graphics ident created for a premium architectural studio. The film utilizes glassmorphic layers, refraction, and dynamic light sweeps to represent the concepts of light, structure, and physical form.',
    challenges: [
      'Rendering realistic refractive glass overlays inside a standard 2.5D After Effects workspace.',
      'Creating intricate elastic easing curves that feel physically authentic.'
    ],
    solutions: [
      'Used displacement maps driven by 16-bit noise gradients to dynamically warp background plates behind moving glass layers.',
      'Hand-crafted custom bezier speed curves using Value Graph editing to guarantee absolute smoothness during rapid accelerations.'
    ],
    toolsUsed: ['After Effects', 'Photoshop', 'DaVinci Resolve'],
    beforeImage: 'https://images.unsplash.com/photo-1618005198143-d528bee4692e?auto=format&fit=crop&q=80&w=1200', // wireframe/flat
    afterImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200', // finished glass render
    timelineSnapshot: 'https://images.unsplash.com/photo-1574717024453-3f172cd444d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'motion-graphics-2',
    title: 'Chroma Flux',
    category: 'Motion Graphics',
    year: '2026',
    duration: '2:00 Min',
    client: 'Spectral Sound',
    role: 'Lead Motion Designer',
    videoUrl: 'https://player.vimeo.com/video/510344558?color=DFD3C3&title=0&byline=0&portrait=0',
    previewGifUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200',
    description: 'A high-contrast study of fluid light, glowing typography trails, and perfect kinetic physics.',
    detailedDescription: 'Chroma Flux is a premium audio-reactive motion graphics showcase. Inspired by the principles of light spectrums, it features seamless transitions between vector-based geometric systems and rich, fluid typography that reacts dynamically to the low-end frequencies of electronic synths.',
    challenges: [
      'Maintaining precise 60 FPS viewport playback during dense particle and vector fluid simulation renders.',
      'Perfect sync between subtle visual tremors and the granular synthesis in the audio stems.'
    ],
    solutions: [
      'Implemented custom expressions linking geometric scale and light intensity to high-frequency thresholds.',
      'Utilized specialized color channels and layer effects inside After Effects to simulate authentic analog lens aberrations.'
    ],
    toolsUsed: ['After Effects', 'Premiere Pro', 'DaVinci Resolve'],
    beforeImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1200',
    afterImage: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200',
    timelineSnapshot: 'https://images.unsplash.com/photo-1574717024453-3f172cd444d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'movie-trailers',
    title: 'Midnight Overture',
    category: 'Movie Trailers',
    year: '2026',
    duration: '1:45 Min',
    client: 'Blackwood Pictures',
    role: 'Trailer Editor & Sound Designer',
    videoUrl: 'https://player.vimeo.com/video/442750697?color=DFD3C3&title=0&byline=0&portrait=0',
    previewGifUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=1200',
    description: 'An adrenaline-fueled, high-concept trailer for a neo-noir thriller, using sharp audio cuts and dark film-grain grades.',
    detailedDescription: 'The trailer is designed around "Midnight Overture", a neo-noir psychological thriller. Pacing is key: we start with slow cinematic breathing room, building tension incrementally, leading to a frantic, heartbeat-paced montage punctuated by deep sub-bass impacts.',
    challenges: [
      'Pacing a trailer without standard narration, depending entirely on visual context and sound effects.',
      'Achieving deep, atmospheric bass rumble that sounds pristine across low-end phone speakers as well as luxury headphones.'
    ],
    solutions: [
      'Choreographed edits exactly to visual "slams" and reverse-sweeps, creating immediate physical response on each beat.',
      'Wrote custom multi-band compression profiles to dynamically clip sub-basses while preserving crisp mid-range transients.'
    ],
    toolsUsed: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    beforeImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1200', // cold flat flat
    afterImage: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=1200', // high contrast neon grade
    timelineSnapshot: 'https://images.unsplash.com/photo-1574717024453-3f172cd444d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'talking-heads',
    title: 'The Digital Mind',
    category: 'Talking Head Videos',
    year: '2026',
    duration: '8:30 Min',
    client: 'Novem Tech',
    role: 'Editor & Social Strategist',
    videoUrl: 'https://player.vimeo.com/video/100902001?color=DFD3C3&title=0&byline=0&portrait=0',
    previewGifUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800',
    thumbnailUrl: 'https://images.unsplash.com/photo-1590608897129-79da98d15969?auto=format&fit=crop&q=80&w=1200',
    description: 'An educational series edited to maximize retention with custom infographics, pop-in labels, and seamless B-roll flow.',
    detailedDescription: 'For this luxury tech documentary, the goal was to keep the audience pinned for over eight minutes. We bypassed typical boring talking-head structures, introducing stylized multi-camera compositions, dynamic overlays, and a curated cinematic soundtrack.',
    challenges: [
      'Splicing together hundreds of micro-hesitations in dialogue without creating obvious visual "jump-cuts".',
      'Keeping the viewer mentally locked onto complex technical topics.'
    ],
    solutions: [
      'Engineered seamless scale-shifts (3% punches) and placed custom light-leaks on transition frames to smooth edit seams.',
      'Created elegant glassmorphic graphic cards that slide out from the speaker\'s side, clarifying high-level concepts in real-time.'
    ],
    toolsUsed: ['Premiere Pro', 'After Effects', 'Photoshop'],
    beforeImage: 'https://images.unsplash.com/photo-1610116306796-6ebd3051c330?auto=format&fit=crop&q=80&w=1200', // bland workspace
    afterImage: 'https://images.unsplash.com/photo-1590608897129-79da98d15969?auto=format&fit=crop&q=80&w=1200', // high end golden grading
    timelineSnapshot: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1200'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: 'Concept',
    description: 'Storyboards & narrative maps.',
    details: 'Every piece of film starts on paper. We map out the emotional rhythm, matching lyrical beats or key statements to visual themes before importing a single clip.',
    iconName: 'Compass'
  },
  {
    id: 2,
    title: 'Raw Footage',
    description: 'Sifting through raw content.',
    details: 'Finding the gold in the dust. We organize thousands of RAW files, establishing metadata structures, matching camera angles, and syncing independent high-fidelity audio streams.',
    iconName: 'FileVideo',
    beforeLabel: 'Flat log profile (Uncoloured)',
    afterLabel: 'Color Balanced Rec709',
    beforeMedia: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600',
    afterMedia: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    title: 'Timeline',
    description: 'Constructing the structural backbone.',
    details: 'This is where pacing lives. We build the rough cut, trimming empty frames, establishing tight dialogue flow, and aligning primary narrative pivots.',
    iconName: 'SlidersHorizontal'
  },
  {
    id: 4,
    title: 'Motion Graphics',
    description: 'Layering active secondary design.',
    details: 'Injecting dynamic energy. We layer custom After Effects templates, dynamic text, track coordinates, and visual illustrations to elevate storytelling.',
    iconName: 'Sparkles'
  },
  {
    id: 5,
    title: 'Typography',
    description: 'Elegant words on screen.',
    details: 'Lyrical video typography. We curate high-end fonts and animate them syllable by syllable, ensuring absolute legibility and visual grace.',
    iconName: 'Type'
  },
  {
    id: 6,
    title: 'Color Grade',
    description: 'Establishing chromatic mood.',
    details: 'Manipulating human feeling through color. We construct custom node trees in DaVinci Resolve, balancing contrast and painting frames with rich ivory, warm champagne, and deep velvet shadows.',
    iconName: 'Palette',
    beforeLabel: 'Standard Rec709 Neutral',
    afterLabel: 'Luxury Cinematic Grade',
    beforeMedia: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600',
    afterMedia: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 7,
    title: 'Sound Design',
    description: 'Immersive auditory architecture.',
    details: 'Sound is 50% of the screen. We layer atmospheric winds, sub-impacts, mechanical risers, and vocal spectral enhancements to make each cut punch.',
    iconName: 'Volume2'
  },
  {
    id: 8,
    title: 'Final Edit',
    description: 'The polished cinematic masterpiece.',
    details: 'The final export. Film-grain, light-leaks, letterboxing, metadata injection, and targeted compressions for platforms like YouTube, Reels, or theater screens.',
    iconName: 'Film'
  }
];

export const EXPERIENCE_LIST: Experience[] = [
  {
    role: 'Freelance Video Editor & Motion Designer',
    company: 'Dinesh Visuals',
    period: '2026 — Present',
    description: 'Providing high-end editorial, motion design, and color grading services directly to global clients, weddings, and premium brands.',
    bulletPoints: [
      'Worked with 5+ premium creators and brands to reconstruct their visual pipelines, leading to a major increase in audience engagement.',
      'Sourced and compiled archival and modern assets, directing pacing, rhythm, and typography for lyrical and wedding films.',
      'Constructed complete, automated After Effects style templates to ensure speedy workflows without sacrificing artistic elegance.'
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: 'B.Com Computer Applications',
    institution: 'Currently Pursuing',
    period: 'Ongoing',
    details: 'Developing strong foundational skills in visual interface programming, computer networks, data analysis, and media distribution logistics.'
  }
];

export const CREDITS: Credit[] = [
  { role: 'Directed by', name: 'Dinesh' },
  { role: 'Edited by', name: 'Dinesh' },
  { role: 'Motion Design', name: 'Dinesh' },
  { role: 'Color Grading', name: 'Dinesh' },
  { role: 'Creative Direction', name: 'Dinesh' }
];
