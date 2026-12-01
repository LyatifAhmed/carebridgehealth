import EditorialImage from "../../components/EditorialImage";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "./posts";
import type { BlogSection } from "./types";


// Licensed illustrative photographs from Unsplash, not CareBridge partner facilities.
// Source: https://unsplash.com/license
const editorialPhotos = {
  dental: {
    src: "/carebridge-dental-consultation.png",
    alt: "Illustrative dental consultation scene created for CareBridge Health",
    credit: "CareBridge Health",
  },
  eye: {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80",
    alt: "Clinician examining a patient's eye with medical equipment",
    credit: "Navy Medicine / Unsplash",
  },
} as const;

function editorialPhotoFor(slug: string) {
  if (slug === "gastric-sleeve-turkey-vs-uk-cost") return {
    src: "/hero-medical.avif",
    alt: "Illustrative medical consultation environment",
    credit: "CareBridge Health",
  };
  if (/dental|veneers|hollywood-smile/.test(slug)) return editorialPhotos.dental;
  if (/lasik|cataract|eye/.test(slug)) return editorialPhotos.eye;
  if (/hair|transplant|fue/.test(slug)) return {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80",
    alt: "Medical professional in a healthcare setting; illustrative photograph",
    credit: "CareBridge Health",
  };
  if (/breast|rhinoplasty|facelift|liposuction|tummy|cosmetic|augmentation|labiaplasty/.test(slug)) return {
    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1400&q=80",
    alt: "Modern healthcare setting; illustrative photograph",
    credit: "CareBridge Health",
  };
  return null;
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://www.carebridgehealth.co/blog/${post.slug}`,
      type: "article",
      ...(slug === "gastric-sleeve-turkey-vs-uk-cost" ? { images: ["https://www.carebridgehealth.co/hero-medical.avif"] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(slug === "gastric-sleeve-turkey-vs-uk-cost" ? { images: ["https://www.carebridgehealth.co/hero-medical.avif"] } : {}),
      title: post.title,
      description: post.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function renderSection(section: BlogSection, index: number) {
  switch (section.type) {
    case "heading":
      return (
        <h2
          key={index}
          className="pt-4 text-2xl font-semibold tracking-[-0.03em] text-slate-900 md:text-3xl"
        >
          {section.content}
        </h2>
      );

    case "paragraph":
      return (
        <p key={index} className="text-base leading-8 text-slate-700">
          {section.content}
        </p>
      );

    case "linkParagraph":
      return (
        <p key={index} className="text-base leading-8 text-slate-700">
          {section.contentBefore}
          <Link
            href={section.href}
            className="font-medium text-slate-900 underline underline-offset-4 transition hover:opacity-70"
          >
            {section.linkText}
          </Link>
          {section.contentAfter}
        </p>
      );

    case "bulletList":
      return (
        <ul
          key={index}
          className="space-y-3 pl-1 text-base leading-8 text-slate-700"
        >
          {section.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-3 h-1.5 w-1.5 rounded-full bg-slate-900" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const editorialPhoto = editorialPhotoFor(post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    author: {
      "@type": "Organization",
      name: "CareBridge Health",
    },
    publisher: {
      "@type": "Organization",
      name: "CareBridge Health",
      logo: {
        "@type": "ImageObject",
        url: "https://www.carebridgehealth.co/logo.png",
      },
    },
    mainEntityOfPage: `https://www.carebridgehealth.co/blog/${post.slug}`,
    datePublished: "2026-06-19",
    dateModified: new Date().toISOString(),
    image: editorialPhoto ? new URL(editorialPhoto.src, "https://www.carebridgehealth.co").href : "https://www.carebridgehealth.co/og-image.jpg",
  };

  return (
    <main className="bg-[#fcfaf7] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl px-6 py-24 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
          CareBridge Insights
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
          {post.title}
        </h1>

        <p className="mt-6 text-base leading-8 text-slate-600">
          {post.description}
        </p>
        <aside className="mt-5 rounded-xl border border-teal-100 bg-teal-50 p-4 text-sm leading-6 text-slate-700">For adults aged 18 and over. CareBridge provides free introductions and receives referral commissions from its Turkish medical tourism partner when referred patients purchase services. This is general information, not medical advice or a recommendation.</aside>

        {editorialPhoto && (
          <figure className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-slate-100">
            {/* Standard img supports the Unsplash download redirect without remote image configuration. */}
            <EditorialImage
              src={editorialPhoto.src}
              alt={editorialPhoto.alt}
              loading={post.slug === "gastric-sleeve-turkey-vs-uk-cost" ? "eager" : "lazy"}
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="px-5 py-3 text-xs leading-5 text-slate-500">
              {editorialPhoto.src.startsWith("/") ? "Illustrative consultation image, not an actual patient, partner clinic or treatment outcome." : `Illustrative stock photograph, not a CareBridge partner clinic. Photo: ${editorialPhoto.credit}.`}
            </figcaption>
          </figure>
        )}

        <div className="mt-10 space-y-6">
          {post.sections.map((section, index) => renderSection(section, index))}
        </div>

        <div className="mt-14 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">{post.ctaTitle}</h2>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            {post.ctaText}
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            {post.ctaLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={
                  link.variant === "primary"
                    ? "rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
                    : "rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-900 transition hover:-translate-y-0.5"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
