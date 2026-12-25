import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/FooterNewsletterForm";
import GithubLogo from "@/components/GithubLogo";
import LinkedinLogo from "@/components/LinkedinLogo";
import GlobeLogo from "@/components/GlobeLogo";

type Person = {
  name: string;
  role: string;
  image: string;
  school?: string;
  major?: string;
  linkedin?: string;
  github?: string;
  website?: string;
};

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the student leaders and regional directors who make Bridging Seas possible around the world.",
};

const execDirectors = [
  {
    name: "Lauren Lee",
    role: "Executive Director & Co-Founder",
    image: "/people/lauren.jpg",
    school: "Yale University",
    major: "Computer Science; minors in Chinese Language & Ethnography",
    linkedin: "https://www.linkedin.com/in/laurenwylee/",
    github: "https://github.com/laurenwylee",
    website: "https://www.laurenwylee.com/",
  },
  {
    name: "Sharon Liu",
    role: "Executive Director & Co-Founder",
    image: "/people/sharon.png",
    school: "Stony Brook University",
    major: "Linguistics & Psychology",
    linkedin: "https://www.linkedin.com/in/sharon-liu-381a40219/",
  },
] satisfies Person[];

const branches = [
  {
    title: "United States Region",
    members: [
      {
        name: "Mai Tran",
        role: "American Regional Lead & Vietnamese Outreach Director",
        image: "/people/mai.png",
      },
      {
        name: "Chloe Kan",
        role: "American Regional Lead",
        image: "/people/chloe_kan.jpg",
      },
      { name: "Isha Mahesh", 
        role: "Indian Outreach Director", 
        image: "/people/isha.jpg" },
      {
        name: "Sarika Degtyarev",
        role: "Chapter Manager",
        image: "/people/sarika.jpg",
        school: "University of California, Los Angeles",
        major: "Psychobiology",
    
      },
      { name: "Eric Lam", 
        role: "Vice President, Chinese Outreach Director & Western Hemisphere Lead", 
        image: "/people/eric.jpg",
      },
      {
        name: "Lixin Zhang",
        role: "Graphic Design Director",
        image: "/people/lixin.jpg",
      },
      {
        name: "Ethan Phang",
        role: "Vice President & Technology Director",
        image: "/people/ethan.jpeg",
        linkedin: "https://www.linkedin.com/in/urb6n/",
        github: "https://github.com/urb6n",
      },
      { name: "Catherine Cai", 
        role: "Chinese Outreach Director", 
        image: "/people/catherine.jpeg",
      },
      { name: "Amy Li", 
        role: "Chinese Outreach Director", 
        image: "/people/amy.jpg",
      },
      { name: "Dylan Galati",
        role: "Social Media Director",
        image: "/people/dylan.jpeg",
      },
      {
        name: "Chloe Kwok",
        role: "Singaporean Outreach Director",
        image: "/people/chloe_kwok.jpeg",
      },
      {
        name: "Kulraj Kaur",
        role: "Chapter Manager",
        image: "/people/kulraj.png",
      },
      {
        name: "Alice Lim",
        role: "Korean Outreach Director",
        image: "/people/alice.png"
      },
      {
        name: "Kiki Yang",
        role: "Graphics Director",
        image: "/people/kiki.jpg",
        linkedin: "https://www.linkedin.com/in/lin-qi-yang-b12565422/"
      },
      {
        name: "Namira Islam",
        role: "Bengali Outreach Director",
        image: "/people/namira.jpg"
      },
      {
        name: "Ammarah Basha",
        role: "Turkish Outreach Director",
        image: "/people/ammarah.jpg"
      },
    ],
  },
  {
    title: "Canadian Region",
    members: [
      { name: "Miriam Cherian", 
        role: "Canadian Regional Lead", 
        image: "/people/miriam.jpg" 
      },
      { name: "Adrianna Sarao", 
        role: "Canadian Regional Co-Lead", 
        image: "/people/adrianna.png" 
      },
      { name: "Chloe Viesca", 
        role: "Outreach Director", 
        image: "/people/chloe_viesca.jpg" 
      },
      {
        name: "Zayna Mahmood",
        role: "Marketing and Graphic Design Director",
        image: "/people/zayna.JPG",
      },
    ],
  },
  {
    title: "Singapore Region",
    members: [
      {
        name: "Teia Lee En Ting",
        role: "Singaporean Regional Lead",
        image: "/people/teia.jpg",
      },
      {
        name: "Klarisse Ng",
        role: "Singaporean Regional Lead & Eastern Hemisphere Lead",
        image: "/people/klarisse.jpeg",
      },
      { 
        name: "Kaitlyn Tay Rui Yi", 
        role: "Singaporean Regional Lead", 
        image: "/people/kaitlyn.png", 
        linkedin: "https://www.linkedin.com/in/kaitlyn-tay-rui-yi",
      },
      {
        name: "Lily Liu",
        role: "Singaporean Outreach Director",
        image: "/people/lily.jpg",
      },
      {
        name: "Tay Mingxuan",
        role: "Singaporean Outreach Director",
        image: "/people/mingxuan.jpg",
      },
      {
        name: "Rajanya Ganguly",
        role: "Singaporean Outreach Director",
        image: "/people/rajanya.jpg"
      },
    ],
  },
  {
    title: "Indian Region",
    members: [
      {
        name: "Arya Nair",
        role: "Indian Regional Lead",
        image: "/people/arya.jpg",
      },
    ],
  },
  {
    title: "Korean Region",
    members: [
      {
        name: "Yeonjae Kim",
        role: "Korean Regional Lead",
        image: "/people/yeonjae.jpg",
      },
      
      { name: "Michelle S Lee", 
        role: "Graphic Design & Marketing Director", 
        image: "/people/michelle.jpeg" 
      },
      {
        name: "Kyuri Kim",
        role: "Chapter Manager",
        image: "/people/anonymous_woman.png",
      },
      {
        name: "Yoobin Park",
        role: "Korean Outreach Director",
        image: "/people/yoobin.png",
      },
    ],
  },
  {
    title: "Australian Region",
    members: [
      {
        name: "Ngan Nguyen",
        role: "Australian Regional Lead & Technology Director",
        image: "/people/ngan.jpg",
      },
      { name: "Nicola Warouw ", 
        role: "Events Director", 
        image: "/people/nicola.jpg" 
      },
    ],
  },
  //     {
  //   title: "Western European Region",
  //   members: [
  //     {
  //       name: "Andrea Yeo",
  //       role: "European Regional Lead",
  //       image: "/photos/conference.jpg",
  //     },
  //   ],
  // },
];

function SocialRow({
  linkedin,
  github,
  website,
  iconSize = 17,
}: Readonly<{
  linkedin?: string;
  github?: string;
  website?: string;
  iconSize?: number;
}>) {
  if (!linkedin && !github && !website) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      {linkedin ? (
        <Link
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn profile"
          className="transition-transform duration-200 hover:-translate-y-0.5"
        >
          <LinkedinLogo size={Math.round(iconSize * 0.85)} />
        </Link>
      ) : null}
      {github ? (
        <Link
          href={github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
          className="transition-transform duration-200 hover:-translate-y-0.5"
        >
          <GithubLogo size={iconSize} />
        </Link>
      ) : null}
      {website ? (
        <Link
          href={website}
          target="_blank"
          rel="noreferrer"
          aria-label="Personal Website"
          className="transition-transform duration-200 hover:-translate-y-0.5"
        >
          <GlobeLogo size={iconSize} />
        </Link>
      ) : null}
    </div>
  );
}

function TeamCard({
  person,
}: Readonly<{
  person: Person;
}>) {
  return (
    <article className="rounded-xl bg-background p-3 shadow-[0_6px_18px_rgba(44,62,64,0.08)]">
      <div className="relative aspect-square overflow-hidden rounded-md bg-primary/40">
        <Image src={person.image} alt={person.name} fill className="object-cover" />
      </div>
      <div className="pt-3">
        <h3 className="text-lg font-bold text-foreground">{person.name}</h3>
        <p className="text-sm text-muted">{person.role}</p>
        <SocialRow linkedin={person.linkedin} github={person.github} website={person.website} />
      </div>
    </article>
  );
}

export default function TeamPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="mx-auto max-w-[980px] px-6 py-12 sm:px-10 lg:px-14">
        <div className="rounded-[28px] bg-background px-2 py-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Meet Our Team
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              Learn about the people who help make Bridging Seas possible.
            </p>
          </div>

          <div className="mt-8">
            <h2 className="text-3xl font-bold tracking-tight">Executive Directors</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {execDirectors.map((member) => (
                <div
                  key={member.name}
                  className="mx-auto flex w-full max-w-[340px] flex-col rounded-2xl bg-primary/50 p-4 shadow-[0_8px_20px_rgba(44,62,64,0.08)]"
                >
                  <div className="relative aspect-square overflow-hidden rounded-md bg-background">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-4 flex flex-1 flex-col">
                    <h3 className="text-xl font-bold text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-foreground/60">
                      {member.role}
                    </p>
                    {(member.school || member.major) && (
                      <div className="mt-3 border-t border-foreground/10 pt-3">
                        {member.school && (
                          <p className="text-sm font-medium text-foreground/80">{member.school}</p>
                        )}
                        {member.major && (
                          <p className="mt-0.5 text-xs text-muted">{member.major}</p>
                        )}
                      </div>
                    )}
                    <div className="mt-auto pt-2">
                      <SocialRow
                        linkedin={member.linkedin}
                        github={member.github}
                        website={member.website}
                        iconSize={22}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-[980px] px-6 py-10 sm:px-10 lg:px-14">
          <div className="text-background">
            <h2 className="text-4xl font-bold tracking-tight">Our Branches</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-background/80 sm:text-base">
              Our regional model ensures cultural nuance and sensitivity in everything we do, empowering students in each region to lead programming, outreach, and community building. Through this student-led approach, we foster leadership and create more meaningful, hands-on cultural connections.
            </p>
          </div>
        </div>
      </section>

      {branches.map((branch, index) => (
        <section
          key={branch.title}
          className={index % 2 === 0 ? "bg-background" : "bg-accent/20"}
        >
          <div className="mx-auto max-w-[980px] px-6 py-10 sm:px-10 lg:px-14">
            <h2 className="text-3xl font-bold tracking-tight">{branch.title}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {branch.members.map((member) => (
                <TeamCard
                  key={`${branch.title}-${member.name}`}
                  person={member}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-foreground/90">
        <div className="mx-auto max-w-[980px] px-6 py-8 text-center sm:px-10 lg:px-14">
          <h2 className="text-3xl font-bold tracking-tight text-background sm:text-4xl">
            Join Our Newsletter
          </h2>
          <div className="mx-auto mt-5 max-w-[460px] rounded-[5px] bg-background px-5 py-5 shadow-[0_10px_26px_rgba(44,62,64,0.12)] sm:px-6">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Want to Learn More?
            </h3>
            <p className="mx-auto mt-2.5 max-w-sm text-sm leading-6 text-foreground/85 sm:text-base">
              Sign up for our newsletter to be the first to know about director applications, new pen pal programs, and local events.
            </p>
            <div className="mx-auto mt-4 max-w-xl">
              <NewsletterForm align="center" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
