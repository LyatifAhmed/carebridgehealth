import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f8f6f2_100%)]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-slate-900">
              CareBridge Health
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              UK-based marketing, introduction and referral service for international
              patients exploring treatment in Turkey.
            </p>

            <p className="mt-4 text-sm text-slate-500">
              UK-based • Istanbul referrals
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
                UK company
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
                ICO registered
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
                Privacy-first
              </span>
            </div>

            <p className="mt-6 text-xs text-slate-400">
              A brand operated by BetaOffice Ltd.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-slate-900">Navigation</h4>

            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li>
                <Link href="/#services" className="transition hover:text-slate-900">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/#process" className="transition hover:text-slate-900">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/#why" className="transition hover:text-slate-900">
                  Why us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-slate-900">Contact</Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-slate-900">
                  About
                </Link>
              </li>
              <li><Link href="/medical-tourism-turkey" className="transition hover:text-slate-900">International patient guide</Link></li>
              <li><Link href="/medical-tourism-turkey-from-usa" className="transition hover:text-slate-900">Patients from the USA</Link></li>
              <li><Link href="/medical-tourism-turkey-from-uk" className="transition hover:text-slate-900">Patients from the UK</Link></li>
              <li><Link href="/medical-tourism-turkey-from-canada" className="transition hover:text-slate-900">Patients from Canada</Link></li>
              <li><Link href="/medical-tourism-turkey-from-europe" className="transition hover:text-slate-900">Patients from Europe</Link></li>
              <li>
                <Link href="/#form" className="transition hover:text-slate-900">
                  Free introduction
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-slate-900">
              Company & trust
            </h4>

            <div className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              <p className="font-medium text-slate-900">
                BetaOffice Ltd
              </p>

              <p>
                66 Paul Street <br />
                London, England, EC2A 4NA, UK
              </p>

              <p>Company No: 16274319</p>

              <p>
                ICO Registration:{" "}
                <a
                  href="https://ico.org.uk/ESDWebPages/Entry/ZB883806"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-2 hover:text-slate-900"
                >
                  ZB883806
                </a>
              </p>
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              CareBridge Health is operated by BetaOffice Ltd and
              uses privacy and data handling processes designed for UK GDPR
              transparency and consent-based enquiry handling.
            </p>
          </div>

        </div>

        <div className="mt-16 rounded-[24px] border border-slate-200 bg-white/80 p-5 text-sm leading-6 text-slate-600">
          CareBridge Health is limited to marketing, introductions and referrals. We do not arrange doctor appointments, treatment or travel. These arrangements are made solely by our Turkish medical tourism partner; treating clinicians provide treatment and aftercare. Our introduction service is free to adults aged 18 and over. We receive a referral commission from our Turkish medical tourism partner based on the value of services purchased by referred patients. We do not collect patient payments. We are not a
          clinic or medical provider, and we do not provide medical advice,
          diagnosis, or treatment. Any clinical assessment, treatment planning,
          and medical services are provided by independent third-party medical
          providers.
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} CareBridge Health</p>
            <p className="text-xs text-slate-400">
              Commercial referral service · Adults 18+ · Not a medical provider.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy-policy"
              className="transition hover:text-slate-900"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition hover:text-slate-900"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
