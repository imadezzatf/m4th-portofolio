export const ABOUT = {
  paragraphs: [
    " I build things for the web and enjoy figuring things out along the way.",
    "This is my little corner of the internet. A place to share what I make, what I'm learning, and the things that keep me curious.",
    "I believe good things take time. So I'm here to learn, build, and get a little better with each step.",
    "Take your time here. Hide this text with the eye button or press H, then drag around to explore.",
  ],
  links: [
    { label: 'email', href: 'https://mail.google.com/mail/?view=cm&to=imadezzatf@gmail.com' },
    { label: 'github', href: 'https://github.com/imadezzatf' },
  ],
}

export const PROJECTS = {
  sub: 'some notable things i have built!',
  items: [
    {
      title: 'cosmos portfolio',
      desc: 'This very website. A 3D universe built with React Three Fiber, where every page is its own scene.',
      tags: ['react', 'three.js', 'vite'],
      link: 'https://github.com/imadezzatf/m4th-portofolio',
      // video: diputar saat di-hover. poster = gambar yang tampil sebelum diputar
      media: { type: 'image', src: '/media/cosmos.webp' },
    },
    {
      title: 'habit tracker app',
      desc: 'A minimal habit tracker with streaks, gentle reminders, and a weekly summary.',
      tags: ['react native', 'firebase'],
      link: '',
      // gambar biasa
      media: { type: 'image', src: '/media/app-tracker.webp' },
    },
    {
      title: 'weather dashboard',
      desc: 'A clean dashboard that turns a messy weather API into a quick glance.',
      tags: ['javascript', 'rest api'],
      link: '',
      media: { type: 'image', src: '/media/cabinet/weather.webp' },
      // tanpa media: kartu tampil tanpa gambar
    },
    {
      title: 'fedora gnome setup',
      desc: 'A quick look at my Fedora Linux desktop running GNOME, with a clean and minimal setup.',
      tags: ['fedora', 'gnome', 'linux'],
      link: '',
      media: { type: 'video', src: '/media/linux-web.mp4', poster: '/media/linux-poster.webp' },
    },
  ],
}

export const WRITING = {
  sub: 'notes, thoughts, and things i learned along the way.',
  items: [
    {
      slug: 'why-i-started-building-in-public',
      title: 'Why I started building in public',
      date: 'November 20, 2026',
      body: [
        "For a long time I waited until things were ready before showing them to anyone. Ready never came.",
        "So I tried the opposite: ship something small, imperfect, and tell people about it. The first few posts were embarrassing. They were also the first time anyone gave me feedback that actually helped.",
        "Building in public is not about an audience. It is about making it a little harder to quietly give up.",
        { type: 'image', src: '/media/cabinet/self.webp', caption: 'computer network' },

      ],
    },
    {
      slug: 'what-the-night-sky-taught-me',
      title: 'What the night sky taught me about patience',
      date: 'November 12, 2026',
      body: [
        "The light you see from a star tonight left it a very long time ago. You are looking at the past, and it is still beautiful.",
        "I think about that when a project feels slow. Most good things take a while to arrive, and you only see the light once it has travelled far enough.",
        "Keep going. Someone, somewhere, will see it when it gets there.",
      ],
    },
    {
      slug: 'learning-in-the-open',
      title: 'Learning in the open',
      date: 'November 5, 2026',
      body: [
        "You do not need to be an expert to start writing about something. You need a question and a little stubbornness.",
        "When I learn a new tool, I write down what confused me. Those notes turned out to be the most useful thing I have ever published, because they are written for the person I was last week.",
        { type: 'image', src: '/media/cabinet/book.webp', caption: 'notes on a book page' },
      ],
    },
    {
      slug: 'a-weekend-building-a-tiny-universe',
      title: 'A weekend building a tiny universe',
      date: 'November 22, 2026',
      body: [
        "I wanted a portfolio that did not feel like a portfolio. No grid of cards, no hero banner. Just somewhere that felt like a place. So I decided the website would be space.",

        { type: 'image', src: '/media/lptp.webp', caption: 'The setup: one laptop, too much coffee, and a very dark browser tab.' },

        { type: 'heading', text: 'Stars first' },
        "The first thing I got working was a black screen with a few thousand dots on it. It looked like nothing, and I was weirdly proud of it. Then I added a floor grid and a camera that glides when you click a menu item. Suddenly it felt like I was floating.",

        { type: 'heading', text: 'The bugs were the fun part' },
        "At one point a whole cluster of galaxies parked itself right on top of my menu. On my phone, the page wobbled sideways like it was trying to escape. The little eye button sat directly on top of the text. Every bug made the site a little less broken and a lot more mine.",

        { type: 'heading', text: 'One page, one corner of the universe' },
        "Every page ended up as its own scene. Gravitational lensing for about, a galaxy cluster with the Milky Way for projects, orbits for writing, and a solar system for cabinet. I put a small marker on Earth that says you live here, because I could not resist.",

        "None of this was finished in one go. It was an hour here, a late night there, and a lot of refreshing the page to see if the camera landed in the right place. If you are sitting on an idea you think is too big, start with the black screen and a few dots.",
      ],
    },

    {
      slug: 'why-i-love-building-with-claude',
      title: 'Why I love building with Claude',
      date: 'November 23, 2026',
      body: [
        "I have always been the kind of person who loves technology. AI, robotics, anything that makes a machine do something that feels a little like magic. That curiosity is the reason I started building things in the first place.",

        { type: 'heading', text: 'Ideas used to die in my notes app' },
        "I had a long list of projects I never started. Not because I did not care, but because the gap between the idea in my head and a working thing on the screen felt huge, and my free time is limited. A spare hour here and there does not add up to much when you have to figure everything out alone.",

        { type: 'heading', text: 'Then I started building with Claude' },
        "Now I describe what I want, and Claude helps me turn it into something real. This very website is proof. I said I wanted a 3D universe with galaxies, a solar system, and a camera that flies between pages, and a few evenings later it existed. When something looked off, I said so, and we fixed it together until it matched what I had imagined.",

        { type: 'video', src: '/media/cosmos-demo.mp4', caption: 'Five seconds of the site, built in my spare time.' },
        { type: 'heading', text: 'It makes me want to understand more, not less' },
        "What I like most is that I come out of it understanding more than I went in with. I read the code, I ask why something works, and I change things myself. It feels less like a shortcut and more like having a very patient teammate who never gets tired of my questions.",

        { type: 'heading', text: 'What I want to build next' },
        "AI and robotics are what pulled me into all of this, and they are where I want to go next. Software that thinks, machines that move. The distance between imagining something and building it keeps shrinking, and that is the most exciting part of this whole era for me.",

        "So if you have a list of ideas collecting dust somewhere, pick the smallest one and start tonight. You will be surprised how far an hour can go.",
      ],
    },
    {
      slug: 'nyore',
      title: 'sore kala itu dan pesek',
      date: 'November 24, 2026',
      body: [
        "ada hari-hari di mana terasa repetitif, dan gua kejebak di tengahnya.",
        "gabut dah",
        "untungnya ada kucing mukanya terplenger sedunia , bulunya tebel banget tp kalo mandi lgsg keliatan kurus beut. beliau lagi rebahan telentang. sbg babu yang baik gua garukin belakang telinganya dah tuh, keenakan jir. (terlihat dari ekspresinya)",
        { type: 'image', src: '/media/cabinet/cat.webp', caption: 'namanya pesek ges dia plenger bgt asli dah' },
      ],
    },
    {
      slug: 'Four-Panel Story',
      title: 'Four-Panel Story',
      date: 'November 29, 2026',
      body: [
        "Two people from completely different worlds are often brought together by one simple thing they both love.",
        "Within a small room and scattered sheets of paper, a quiet belief begins to take shape: perhaps we are not truly alone when we are trying to make something of our own.",
         { type: 'image', src: '/media/look.webp', },
        "But time always finds a way to test what we share, leading us down separate paths and leaving behind an emptiness that is difficult to put into words.",
        "In the end, we find ourselves sitting at the desk once again, continuing what was left unfinished—not to turn back time, but to preserve the memories that once grew there.",
        { type: 'image', src: '/media/struk.webp', caption: 'Sebuah cerita sederhana yang hangatnya tinggal lama setelah layar meredup' },
      ],
    },
  ],
}

export const CABINET = {
  sub: 'things i love to yap about. tap a song to play a snippet!!',
  items: [
    // kind: 'song' → sampul + potongan lagu otomatis dari iTunes (tulis "judul artis")
    // kind: 'film' → poster dari iTunes; link = halaman yang dibuka saat diklik
    { kind: 'song', title: 'Chocolate', by: 'The 1975', itunes: 'Chocolate The 1975' },
    {
      kind: 'film',
      title: 'Captain America: The Winter Soldier',
      by: 'Anthony & Joe Russo',
      cover: '/media/cabinet/captain.webp',
      link: 'https://en.wikipedia.org/wiki/Captain_America:_The_Winter_Soldier',
    },
    { kind: 'song', title: 'Cornerstone', by: 'Arctic Monkeys', itunes: 'Cornerstone Arctic Monkeys' },
    { kind: 'song', title: 'When It Rains', by: 'Paramore', itunes: 'When It Rains Paramore' },
    { kind: 'song', title: 'Back To Me', by: 'The Marias', itunes: 'Back To Me The Marias' },
    { kind: 'song', title: 'Untuk Perempuan Yang Sedang Di Pelukan', by: 'Payung Teduh', itunes: 'Untuk Perempuan Yang Sedang Di Pelukan Payung Teduh' },
    {
      kind: 'film',
      title: 'Project Hail Mary',
      by: 'Phil Lord & Christopher Miller',
      cover: '/media/cabinet/Project_Hail_Mary_poster.webp',
      link: 'https://en.wikipedia.org/wiki/Project_Hail_Mary_(film)',
    },
    {
      kind: 'film',
      title: 'Interstellar',
      by: 'Christopher Nolan',
      cover: '/media/cabinet/Interstellar_film_poster.webp',
      link: 'https://en.wikipedia.org/wiki/Interstellar_(film)',

    },
    {
      kind: 'film',
      title: 'Your Name',
      by: 'Makoto Shinkai',
      cover: '/media/cabinet/Your_Name_poster.webp',
      link: 'https://en.wikipedia.org/wiki/Your_Name'
    },
    { kind: 'song', title: 'LOVE DIVE', by: 'IVE', itunes: 'LOVE DIVE IVE' },
    { kind: 'song', title: 'How Sweet', by: 'NewJeans', itunes: 'How Sweet NewJeans' },
    { kind: 'song', title: 'Come Over', by: 'The Internet', itunes: 'Come Over The Internet' },
    { kind: 'song', title: 'the less i know the better', by: 'Tame Impala', itunes: 'the less i know the better Tame Impala' },
    { kind: 'song', title: 'supernova love', by: 'IVE', itunes: 'supernova love IVE' },
    { kind: 'song', title: 'Harvey', by: 'Her\'s', itunes: 'Harvey Her\'s' },
    {
      kind: 'film',
      title: 'The Last: Naruto the Movie',
      by: 'Tsuneo Kobayashi',
      cover: '/media/cabinet/TheLastNarutomovie.webp',
      link: 'https://en.wikipedia.org/wiki/The_Last:_Naruto_the_Movie',
    },
    {
      kind: 'film',
      title: 'Look Back',
      by: 'Tatsuki Fujimoto',
      cover: '/media/cabinet/Look_Back.webp',
      link: 'https://id.wikipedia.org/wiki/Look_Back_(film_2024)',
    },
    {
      kind: 'film',
      title: 'Dead Poets Society',
      by: 'Peter Weir',
      cover: '/media/cabinet/Dead_poets_society.webp',
      link: 'https://en.wikipedia.org/wiki/Dead_poets_society',
    },
    {
      kind: 'film',
      title: 'The Odyssey',
      by: 'Christopher Nolan',
      cover: '/media/cabinet/The_Odyssey-film_poster.webp',
      link: 'https://id.wikipedia.org/wiki/The_Odyssey_(film_2026)',
    },
    { kind: 'song', title: 'Telepatia', by: 'Kali Uchis', itunes: 'Telepatia Kali Uchis' },

    { kind: 'film', title: 'ao haru ride', by: 'Io Sakisaka', cover: '/media/cabinet/Ao_Haru_Ride.webp', link: 'https://id.wikipedia.org/wiki/Blue_Spring_Ride' },
  ],
}