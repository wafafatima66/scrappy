// Blog posts. To add one, add an object to POSTS (newest first). Nothing else needs changing:
// the blog list, the post page, the sitemap and the page's search data all read from here.

export type Block =
  | { t: "p"; x: string }
  | { t: "h2"; x: string }
  | { t: "ul"; x: string[] }
  | { t: "ol"; x: string[] }
  | { t: "tip"; x: string }
  | { t: "src"; label: string; href: string }
  | { t: "cta" }; // the "try Patchlet" box

export interface Post {
  slug: string; // the address: /blog/<slug>/
  title: string; // also the page's search title, keep it under about 60 characters
  description: string; // the search result text, about 150 characters
  date: string; // YYYY-MM-DD
  updated?: string;
  tags: string[];
  body: Block[];
}

export const POSTS: Post[] = [
  {
    slug: "daily-journaling-habit-that-sticks",
    title: "How to start a daily journaling habit that sticks",
    description: "Most journals are dropped within weeks. Here is how long a habit really takes, and six small steps that make daily journaling easier to keep.",
    date: "2026-12-19",
    tags: ["Journaling", "Habits"],
    body: [
      { t: "p", x: "Almost everyone has started a journal and stopped a few weeks later. That is rarely a lack of discipline. It usually means the goal was too big: a full page every night, perfect handwriting, deep thoughts on demand. The fix is to make the habit small, easy and a little bit fun." },
      { t: "h2", x: "How long does a habit take to form?" },
      { t: "p", x: "A well-known study from University College London followed people building a new daily habit. On average it took about 66 days for the behaviour to feel automatic, but the range was huge, from 18 days to 254 days, depending on the person and the habit. The researchers also found that missing a single day did not materially affect the process." },
      { t: "p", x: "Two things follow from that. Give yourself months, not weeks. And if you skip a day, simply carry on the next day instead of starting over." },
      { t: "src", label: "Read a summary of the study on PsyBlog", href: "https://www.spring.org.uk/2023/01/form-a-habit.php" },
      { t: "h2", x: "Six small steps that make it stick" },
      { t: "ol", x: [
        "Make it tiny. One page, five minutes. You can always do more, but the minimum should feel almost too easy to skip.",
        "Attach it to something you already do. After your morning coffee, on the bus home, or right before you brush your teeth. A fixed cue beats good intentions.",
        "Remove the blank-page problem. Starting is the hardest part. A ready-made layout with spaces for your photos and a few prompts such as “highlight of the day” gives you something to fill in instead of something to invent.",
        "Make it enjoyable. If journaling feels like homework you will avoid it. Tape, stickers, doodles and photos turn it into a small creative break.",
        "Track a streak, but forgive misses. A visible streak is motivating. Just treat a missed day as a pause, not a failure.",
        "Look back once a week. Flip through the last seven pages. Seeing your own days laid out is the reward that keeps you going.",
      ] },
      { t: "h2", x: "Why a visual journal can be easier to keep" },
      { t: "p", x: "Writing paragraphs every day is a lot. A visual page lets you capture a day with a photo, a ticket, a doodle and three words. That is quick, and it is often more personal than a paragraph. You also end up with something you actually enjoy flipping through." },
      { t: "tip", x: "Not sure what to write? Use three lines: one thing that happened, one thing you are grateful for, and one thing you want to do tomorrow." },
      { t: "cta" },
    ],
  },
  {
    slug: "digital-scrapbooking-for-beginners",
    title: "Digital scrapbooking for beginners: your first page in 10 minutes",
    description: "No glue, no scissors, no design skills. A simple step-by-step guide to making your first digital scrapbook page on your phone, plus tips to make it look good.",
    date: "2026-12-19",
    tags: ["Scrapbooking", "How-to"],
    body: [
      { t: "p", x: "Digital scrapbooking is the same idea as paper scrapbooking, with photos, paper, tape, stamps and handwriting arranged on a page, but it all happens on your phone or tablet. There is nothing to buy, nothing to clean up, and you can undo any mistake." },
      { t: "h2", x: "What you need" },
      { t: "ul", x: [
        "A phone or tablet",
        "Three to five photos from a day you want to remember",
        "Ten minutes",
      ] },
      { t: "h2", x: "Your first page, step by step" },
      { t: "ol", x: [
        "Pick a starting point. Choose a ready-made layout, such as an everyday vlog, a photo booth strip or a friendship collage, or start from plain paper.",
        "Add your photos. With a layout, tap an empty frame and choose a photo. If you choose several at once, they fill the empty frames in order.",
        "Add paper and tape. Washi tape across the corner of a photo makes it look stuck down. A torn paper edge behind a photo adds depth.",
        "Write something. A date, a few words, a quote you heard that day. Handwriting-style fonts feel warm, typewriter fonts feel like a diary.",
        "Add a few finishing touches. A stamp, a ticket, a doodle or a sticker, but only a few. Stop before the page feels crowded.",
        "Save or share. Save the page as an image to your gallery, share it with a friend, or keep it in your book and flip back through it later.",
      ] },
      { t: "h2", x: "Five tips to make it look good" },
      { t: "ul", x: [
        "Leave some empty space. A page with breathing room looks more designed than one filled edge to edge.",
        "Stick to two or three colours. Pick colours from your photos and repeat them in your tape and paper.",
        "Layer things. Overlap a photo, a strip of tape and a note, instead of placing everything side by side.",
        "Tilt things slightly. A small rotation makes a page feel hand-made.",
        "Mix one texture in. Torn paper, lace or a paper grain keeps a digital page from looking flat.",
      ] },
      { t: "tip", x: "Do not aim for a perfect page. A scrapbook is about remembering, not winning a design award." },
      { t: "cta" },
    ],
  },
  {
    slug: "everyday-vlog-page-ideas",
    title: "10 everyday vlog page ideas for your scrapbook journal",
    description: "Ten simple page ideas for a daily scrapbook journal, from a day-in-my-life timeline to a photo booth strip, with what to put on each one.",
    date: "2026-12-19",
    tags: ["Ideas", "Scrapbooking"],
    body: [
      { t: "p", x: "A day-by-day scrapbook is easier when you already know what kind of page you are making. Here are ten ideas for an everyday vlog journal. Each one works with a few photos and a handful of words." },
      { t: "ol", x: [
        "A day in my life. Divide the page into morning, noon, evening and night. Add one photo and one line for each.",
        "Photo booth strip. Four photos in a column, like a photo booth strip, with a date and a note about who you were with.",
        "Six little moments. A grid of six photos from your week, each with a one-word caption.",
        "Friendship page. A collage of photos with a friend, with a few of your favourite inside jokes written around them.",
        "Food diary. Photos of what you ate that day, with a star rating and a note on where you had it.",
        "Trip day. A photo, a ticket or a stamp from the place, and a line about the best moment.",
        "Mood and weather tracker. Draw the weather, circle your mood, and add one sentence about why.",
        "Gratitude page. Three things you are grateful for, each with a small doodle or a photo.",
        "Study or work log. What you finished, what is left, and one thing you learned.",
        "Letter to future me. A page of advice or hopes to read again in a year.",
      ] },
      { t: "h2", x: "Make them quick" },
      { t: "p", x: "Pick one idea per week and repeat it, so you are not choosing from scratch every day. Using the same layout also makes your book look consistent when you flip through it." },
      { t: "tip", x: "Patchlet has ready-made layouts for several of these, including everyday vlog, photo booth strip, six moments, friendship collage and a day in my life, with empty photo frames you tap to fill." },
      { t: "cta" },
    ],
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

// rough reading time, in minutes
export function readMinutes(p: Post): number {
  const words = p.body
    .map((b) => (b.t === "ul" || b.t === "ol" ? b.x.join(" ") : b.t === "cta" ? "" : b.t === "src" ? b.label : b.x))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
