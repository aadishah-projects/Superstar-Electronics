import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "EZVIZ Training Program Recap | Super Star Electronics",
  description:
    "Highlights from the EZVIZ training program organized by Super Star Electronics with support from TWD, featuring product learning and practical solutions.",
  path: "/blog",
  keywords: ["EZVIZ training Nepal", "EZVIZ products Chitwan", "security camera training"],
});

const eventPhotos = [
  {
    src: "/blog/ezviz-training/technical-presentation.jpeg",
    alt: "A presenter speaking during the EZVIZ training program",
    caption: "A technical presentation introduced the EZVIZ product range and features.",
  },
  {
    src: "/blog/ezviz-training/camera-product-display.jpeg",
    alt: "Camera product example shown during the training presentation",
    caption: "Product examples helped connect the presentation to practical solutions.",
  },
  {
    src: "/blog/ezviz-training/training-room.jpeg",
    alt: "The training room prepared for the EZVIZ program",
    caption: "The room was set up for a focused session with product partners.",
  },
  {
    src: "/blog/ezviz-training/partner-banner.jpeg",
    alt: "TWD and Super Star Electronics event banner",
    caption: "The program was organized by Super Star Electronics with support from TWD.",
  },
  {
    src: "/blog/ezviz-training/recognition-moment.jpeg",
    alt: "A recognition moment between event partners",
    caption: "The event also made time to recognize the people behind the partnership.",
  },
] as const;

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "EZVIZ product learning, shared with our partners",
  description:
    "Highlights from the EZVIZ training program organized by Super Star Electronics with support from TWD.",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  image: ["/blog/ezviz-training/training-audience.jpeg", ...eventPhotos.map((photo) => photo.src)].map(
    (src) => new URL(src, siteConfig.siteUrl).toString(),
  ),
  author: { "@type": "Organization", name: siteConfig.name },
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.siteUrl}/brand/logo-horizontal.png`,
    },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": `${siteConfig.siteUrl}/blog` },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogPostingSchema} />
      <section className="px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <Container>
          <article className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-xs text-[#718198]">
              <Link href="/" className="hover:text-[#1463d7]">Home</Link>
              <span className="mx-2">/</span>
              <span aria-current="page" className="font-semibold text-[#31516f]">Blog</span>
            </nav>

            <header className="mx-auto mt-7 max-w-3xl text-center">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#1463d7]">Blog · Event recap</p>
              <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-tight text-[#123b75] sm:text-5xl">
                EZVIZ product learning, shared with our partners
              </h1>
              <p className="mt-4 text-sm leading-6 text-[#718198] sm:text-base">
                Highlights from a training program organized by Super Star Electronics with support from TWD.
              </p>
              <p className="mt-4 text-xs font-medium text-[#8190a1]">
                <time dateTime="2026-12-11">December 11, 2026</time>
                <span className="mx-2">·</span>
                Super Star Electronics
              </p>
            </header>

            <figure className="mt-8 overflow-hidden rounded-2xl border border-[#dce6f2] bg-[#f2f7fd]">
              <div className="relative aspect-[1.35] sm:aspect-[1.7]">
                <Image
                  src="/blog/ezviz-training/training-audience.jpeg"
                  alt="Attendees following the EZVIZ training program"
                  fill
                  priority
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-[#718198] sm:px-5">
                Attendees gathered for a session on EZVIZ products, features, and solutions.
              </figcaption>
            </figure>

            <div className="mx-auto mt-9 max-w-3xl space-y-5 text-sm leading-7 text-[#5e7088] sm:text-base">
              <p>
                Super Star Electronics brought security professionals and partners together to learn more about EZVIZ products. The program focused on product features and practical solutions, with TWD supporting the session.
              </p>
              <h2 className="pt-2 font-heading text-2xl font-semibold tracking-tight text-[#1d3e68]">
                Product knowledge with a practical focus
              </h2>
              <p>
                The photos capture a technical presentation, camera examples, and attendees following the session. These conversations help our team stay familiar with the products and give customers clearer guidance when choosing a camera for their space.
              </p>
              <p>
                Thank you to TWD and everyone who took part in the program. We value the chance to learn together and strengthen the partnerships that support our customers.
              </p>
            </div>

            <section aria-labelledby="event-gallery-title" className="mt-10">
              <div className="mb-4">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-[#1463d7]">From the program</p>
                <h2 id="event-gallery-title" className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[#1d3e68]">
                  A few moments from the day
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {eventPhotos.map((photo) => (
                  <figure key={photo.src} className="overflow-hidden rounded-2xl border border-[#dce6f2] bg-white">
                    <div className="relative aspect-[4/3] bg-[#f2f7fd]">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-contain p-1" />
                    </div>
                    <figcaption className="p-4 text-xs leading-5 text-[#718198]">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <aside className="mt-10 rounded-2xl border border-[#dce6f2] bg-[#f2f7fd] p-6 sm:p-8">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#1463d7]">Need help with an EZVIZ setup?</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[#1d3e68]">Talk with our team.</h2>
              <p className="mt-2 text-sm leading-6 text-[#718198]">Tell us about the space you want to protect and we can help you explore a suitable camera and setup.</p>
              <Link href="/contact" className="action-primary mt-4">Contact Super Star Electronics</Link>
            </aside>
          </article>
        </Container>
      </section>
    </>
  );
}
