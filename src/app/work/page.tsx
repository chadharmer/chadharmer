import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { caseStudies } from "@/lib/case-studies";
import { images, type ImageKey } from "@/lib/images";
import { BeyondPrototype } from "@/components/Home";
import { readmystrip, workIntro } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies: VeraTeach, Ryger Resume and Ryger Recruiter on the Ryger platform, ReadMyStrip and Grocery Sidekick.",
  alternates: { canonical: "/work" },
};

const families = ["VeraTeach", "Ryger", "ReadMyStrip", "Grocery Sidekick"] as const;

const cardImage = {
  verateach: "vtLesson",
  ryger: "rrStory",
  "ryger-resume": "rrFit",
  "ryger-recruiter": "ryMatch",
  readmystrip: ["rmsScan", "rmsResults", "rmsTreatment"],
  "grocery-sidekick": "gsAlternatives",
} as const satisfies Record<string, ImageKey | readonly ImageKey[]>;

/* Model Studio has no case study of its own: it gets its own card under
   ReadMyStrip, linking to its section of that case study. */
function StudioCard() {
  const im = images.msScanReview;
  return (
    <Link href="/work/readmystrip#s-studio" className="card t-rms">
      <div className="txt">
        <p className="kicker" style={{ marginBottom: 0 }}>{readmystrip.studio.title}</p>
        <h3>The research and evaluation environment behind ReadMyStrip</h3>
        <p>{readmystrip.studio.body}</p>
        <span className="more">See Model Studio in the case study</span>
      </div>
      <div className="pic">
        <Image src={im.src} alt="" fill sizes="(max-width: 1099px) 100vw, 640px" quality={85} />
      </div>
    </Link>
  );
}

function CardPic({ image }: { image: ImageKey | readonly ImageKey[] }) {
  if (typeof image !== "string") {
    return (
      <div className="pic phonepic phoneset">
        {image.map((key) => {
          const im = images[key];
          return <Image key={key} src={im.src} alt="" width={im.width} height={im.height} sizes="(max-width: 1099px) 30vw, 200px" quality={85} />;
        })}
      </div>
    );
  }
  const im = images[image];
  return (
    <div className={im.height > im.width ? "pic phonepic" : "pic"}>
      <Image src={im.src} alt="" fill sizes="(max-width: 1099px) 100vw, 640px" quality={85} />
    </div>
  );
}

export default function WorkIndex() {
  return (
    <>
      <div className="wrap pagehead">
        <h1>Work</h1>
        <p>{workIntro}</p>
      </div>
      <div className="beyond-work">
        <div className="wrap">
          <BeyondPrototype />
        </div>
      </div>
      {families.map((family) => {
        const items = caseStudies.filter((c) => c.family === family);
        return (
          <section key={family} className="family" aria-label={family}>
            <div className="wrap">
              <h2>{family}</h2>
              <div className="cards" style={{ "--n": Math.min(items.length, 3) } as React.CSSProperties}>
                {items.map((c) => {
                  return (
                    <Link key={c.slug} href={`/work/${c.slug}`} className={`card t-${c.theme}${items.length > 1 ? " stacked" : ""}`}>
                      <div className="txt">
                        <p className="kicker" style={{ marginBottom: 0 }}>{c.name}</p>
                        <h3>{c.title}</h3>
                        <p>{c.summary[0]}</p>
                        <span className="more">Read the case study</span>
                      </div>
                      <CardPic image={cardImage[c.slug as keyof typeof cardImage]} />
                    </Link>
                  );
                })}
                {family === "ReadMyStrip" && <StudioCard />}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
