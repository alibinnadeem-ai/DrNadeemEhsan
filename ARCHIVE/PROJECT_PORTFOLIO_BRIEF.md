# Dr. Nadeem Ehsan Portfolio Project Brief

## Project Snapshot

This project is a cinematic 3D portfolio website for Dr. Nadeem Ehsan, Ph.D., Pride of Performance. It should position him as a senior multidisciplinary leader across engineering management, entrepreneurship, defense technology, UAV and counter-UAV systems, real estate ownership, EPC consulting, research, academic leadership, and national-scale project execution.

The current workspace contains source notes, a previous JSX draft, cleaned ChatGPT requirements, social profile text, and image assets. The new website should use these files as the content base while avoiding duplicate copy, awkward UI labels, and any language that makes the site feel like an internal software dashboard.

## Files Analyzed

| File | Status | Use |
| --- | --- | --- |
| `chatgpt chat.txt` | Populated | Cleaned missing requirements, tone rules, links, biography notes, publications, Canis expansion notes, QA requirements. |
| `portfiliojsx.txt` | Populated | Existing React/Next JSX draft with hero, sections, Canis categories, ventures, lectures, gallery, research, awards, contact. Contains encoding artifacts and should not be treated as final. |
| `DrNadeemmd.txt` | Populated | Deployment/project-structure guidance for Next.js, Tailwind, public media, docs, and GoDaddy/Vercel style deployment. |
| `sociallinks.txt` | Populated | Popl/social profile scrape with profile labels, contact actions, and venture names. |
| Empty `.txt` files | Empty | Placeholder categories: About, Boards, Canis, Courses, Engagements, Highlights, LinkedIn, Business Portfolio, Research, Social Feed. |
| `assets/*.png` | Present | Image assets for the website. |

## Asset Inventory

| Asset | Size | Suggested Use |
| --- | --- | --- |
| `assets/image.png` | 1024 x 774 | Hero, profile, or leadership image. |
| `assets/image2.png` | 473 x 488 | Portrait/identity card or gallery tile. |
| `assets/image3.png` | 696 x 534 | Academic, speaking, or venture section image. |
| `assets/image4.png` | 1000 x 563 | Wide visual band, gallery, lecture, or venture section. |
| `assets/image5.png` | 895 x 1285 | Tall portrait/editorial image. |
| `assets/image6.png` | 474 x 270 | Compact gallery tile or lecture thumbnail. |
| `assets/image7.png` | 640 x 331 | Wide card image. |
| `assets/metropol.png` | 1080 x 13723 | Long Air Blue Mall / Metropole brochure-style visual. Use carefully inside a constrained scroll panel or cropped feature block. |

## Core Positioning

Dr. Nadeem Ehsan should be presented as:

- Dean, professor, mentor, and engineering management educator.
- Chairman of Canis Technology Solutions.
- Defense systems strategist with UAV and counter-UAV experience.
- Prior contributor to national UAV programs, including Shahpar, before Canis.
- Real estate developer, commercial property owner, EPC consultant, and investor.
- Founder/chairman/president across BNA Consultants, BNA Profiles, Bin Nadeem Trust, and related ventures.
- Author, researcher, speaker, and think tank contributor.
- Pride of Performance and Sitara-i-Imtiaz recipient.

## Voice and Tone Rules

Avoid the following on the public website:

- The word `CV`.
- Internal labels such as `proof points`, `image-led placement`, `Command UI`, `Presentation Style`, `Defense Systems Interface`, or `Live Venture Command Center`.
- Backend explanations or anything about how data is routed.
- Self-describing experience phrases like `Immersive Legacy`.
- Popups on page load.

Use language that feels senior, cinematic, natural, and portfolio-grade. The site should read like a polished public profile, not a software dashboard.

## Recommended Site Structure

1. Hero
   - Cinematic animated intro.
   - Portrait/identity image near the hero.
   - Tight positioning statement:
     `Engineering Management, Defense Technology, Infrastructure, Real Estate, Research and Entrepreneurship.`
   - CTAs: View Portfolio, Explore Defense Systems, Contact.

2. Profile
   - Explain the cross-disciplinary career.
   - Emphasize bridge between education and industry.
   - Include early military service, academic work, national UAV experience, consulting, and ventures.

3. Education
   - Keep all education cards together.
   - Do not strand certificate images below the section.
   - Include:
     - University of Michigan, PhD in Construction Engineering and Management, Project Management, Apr 1986 to Aug 1992.
     - University of Michigan, Master of Engineering in Construction Engineering, Mar 1985 to Apr 1986.
     - University of Michigan, Master of Science in Project Management, 1984 to 1985.
     - NUST / Military College of Engineering, BE Civil Engineering, 1981.

4. Academic Leadership
   - Sir Syed CASE Institute of Technology:
     - Dean of Academic Affairs, Jan 2016 to present.
     - Professor, 2004 to present.
     - Chairman, Dec 2005 to Dec 2015.

5. Construction and Commercial Property Portfolio
   - Google Tower, Shamsabad, Murree Road, Rawalpindi.
   - Khan Muhammad Multi-Storey Building, Waris Khan, Murree Road, Rawalpindi.
   - BNA GPO Plaza, opposite Madison Mall, Saddar GPO, Rawalpindi.
   - One The Mall, opposite AFIC, GT Road, Rawalpindi.
   - Air Blue Mall, 1 Mehfooz Road, Saddar, near Rawalpindi Railway Station.
   - Bin Nadeem Tower, Shams Colony, Golra Road, Islamabad.
   - Bin Nadeem Resort, Kuldana, Murree.
   - Bin Nadeem Farmhouse, Dhan Gali Road, Qutbal, near Fateh Jhang.

6. Air Blue Mall
   - Formerly Metropole Mall / Metropole Arcade.
   - Treat as flagship commercial venture.
   - Surface ownership, scale, location, retail planning, connectivity, parking, atriums, escalators, food court, controlled access, and power backup.
   - Use `assets/metropol.png` inside a constrained visual frame.

7. Defense Systems and Canis Technology Solutions
   - Heading should be `Defense Systems`, not `Defense Systems Interface`.
   - State that Dr. Nadeem Ehsan is Chairman of Canis Technology Solutions.
   - Shahpar should be shown as earlier national UAV background, not as a Canis product.
   - Canis portfolio should include UAV airframes, mission packages, payloads, ground stations, anti-drone countermeasures, detection devices, integrated systems, navigation decoy/spoofing systems, radar, and tracking/photoelectric systems.

8. Ventures
   - BNA Consultants.
   - Air Blue Mall / Metropole.
   - Canis Technology Solutions.
   - BNA Profiles / uPVC.
   - Bin Nadeem Trust.
   - Perri Drugs.
   - The Smile Factory.

9. Courses, Seminars and Talks
   - Intro to Engineering Project Management.
   - Seminar on Personality Development Part A.
   - Seminar on Personality Development Part B.
   - Compassion.
   - Use a cinematic horizontal strip with video links.

10. Research and Publications
   - Include selected prominent publications on first view.
   - Provide search/show-more behavior if implemented.
   - Preserve the larger publication list from `chatgpt chat.txt`.

11. Awards
   - Presidential Pride of Performance, 2003, Engineering.
   - Sitara-i-Imtiaz Military.
   - Goodrich Scholarship, University of Michigan, 1991.

12. Contact
   - Phone: +92 300 8540914.
   - Email: m4nadeem@yahoo.com.
   - LinkedIn: https://pk.linkedin.com/in/drnadeemehsan
   - Popl: https://poplme.co/drnadeemehsan

## Links to Preserve

- Notion source: https://inexpensive-egret-051.notion.site/Dr-Nadeem-Ehsan-Ph-D-Pride-of-Performance-c13d5ca27c5b4e0bb166c24e6cfa8529?pvs=74
- Courses source: https://www.notion.so/Courses-Seminars-Talks-62d66834a9ab457c85e3004775735fb1?pvs=21
- Popl: https://poplme.co/drnadeemehsan
- Popl variant: https://poplme.co/drnadeemehsan.com
- Canis: https://canistechsol.com
- Canis products: https://canistechsol.vercel.app/products
- BNA Consultants: https://binnadeem.com/bnaconsultants/
- BNA Profiles: https://binnadeem.com/upvc/
- Bin Nadeem Trust: https://trust.binnadeem.com
- Anti Drone System: https://alibinnadeem-ai.github.io/ADS-Buyer_portal/
- Dailymotion Part A: https://www.dailymotion.com/video/x2p6y69
- Dailymotion Part B: https://www.dailymotion.com/video/x2pep9l
- Compassion lecture: https://www.youtube.com/watch?v=z5EFcAhtcYI
- Additional lecture: https://www.youtube.com/watch?v=u0koi-_9j1c

## UX and Motion Requirements

- Animated hero with Framer Motion.
- Cinematic cursor effect on desktop.
- Smooth internal anchor navigation.
- Scroll-based z-index layering.
- Responsive vertical rhythm with reduced gaps between modules.
- Intersection-based motion gating so offscreen animations do not collide.
- 3D depth stacking and parallax isolation.
- Horizontal snap strips for lectures or gallery.
- No page-load popups.
- Ambient audio only after visitor interaction, if used at all.
- CTAs at natural check points.
- All buttons must either navigate, call, email, open a link, or switch visible content.

## Deployment Notes

For a Next.js project, create:

- `app/page.jsx` or `app/page.tsx`
- `app/layout.jsx`
- `app/globals.css`
- `public/media/`
- `public/docs/`
- `package.json`
- `next.config.js`
- `tailwind.config.js`
- `postcss.config.js`

Move images from `assets/` into `public/media/` for production, or update paths in JSX if using a different framework.

## QA Checklist

- No syntax errors.
- No adjacent JSX element errors.
- No broken JSX fragments.
- No oversized navigation.
- No unnecessary gaps between modules.
- No overlapping headings, cards, cursor effects, or 3D layers.
- All image paths resolve.
- All CTAs work.
- Product category buttons show product detail.
- Venture buttons show venture detail.
- Lecture links open.
- The words and labels banned above do not appear in the public UI.
- Mobile layout remains readable and non-overlapping.
- Desktop layout feels cinematic but still usable.

