import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hainan Visa-Free Entry Guide: 81 Countries, 30 Days (2027)',
  description: 'Hainan has its own 30-day visa-free scheme for 81 countries — 108 with nationwide policies. Who qualifies, where you can enter, the Guangzhou Baiyun transfer from 1 February 2027, and the stay-in-Hainan rule.',
  keywords: ['Hainan visa free', 'Sanya visa free entry', 'Haikou visa free', '81 countries Hainan', 'Guangzhou Baiyun Hainan transfer', 'China visa free Hainan 30 days'],
  openGraph: {
    title: 'Hainan Visa-Free Entry Guide',
    description: '81 countries, 30 days, Hainan only — plus the new Guangzhou transfer route from February 2027.',
    url: 'https://thechinatravelguide.com/visa/hainan-visa-free-entry',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/visa/hainan-visa-free-entry' },
}

export default function HainanVisaFreePage() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '18ch' }}>
          Hainan visa-free entry, explained
        </h1>
        <p className="intro">
          Hainan runs its own visa-free scheme, wider than the national one. Since
          <strong> 18 December 2026</strong>, citizens of <strong>81 countries</strong> holding
          ordinary passports can enter through Hainan&rsquo;s open ports and stay up to
          <strong> 30 days within Hainan Province</strong>. Combined with China&rsquo;s nationwide
          visa-free policies, <strong>108 countries</strong> in total can enter Hainan without a
          visa. The catch is in the name: this scheme covers Hainan only.
        </p>
        <div className="cols">
          <div className="panel">
            <h3>The short version<span className="zh">要点</span></h3>
            <ul>
              <li><b>Who:</b> ordinary-passport holders from the 81 listed countries.</li>
              <li><b>How long:</b> up to 30 days, counted from the day after entry.</li>
              <li><b>Where:</b> enter via Hainan open ports (Haikou, Sanya and others); stay inside Hainan Province.</li>
              <li><b>Why:</b> tourism, business, visits, exhibitions, medical treatment, sports and similar short activities.</li>
              <li><b>New in 2026:</b> 20 countries added on 18 December, including Moldova and Laos.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Which scheme are you on?</h3>
            <ul>
              <li><b>Hainan 81-country scheme:</b> widest list, but Hainan only.</li>
              <li><b>Nationwide 30-day visa-free:</b> narrower list, travel anywhere in China.</li>
              <li><b>240-hour transit:</b> 57 countries, 10 days, needs an onward ticket to a third country or region.</li>
            </ul>
            <a className="guide-link" href="/visa/240-hour-visa-free-transit">240-hour transit explained →</a>
            <br />
            <a className="guide-link" href="/visa">All visa options →</a>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>From 1 February 2027: enter via Guangzhou</h2>
          <p className="sub">The change that makes Hainan reachable without a direct flight.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Arriving</div>
              <h3>Guangzhou Baiyun, then a domestic hop</h3>
              <p>From 1 February 2027, travellers eligible for the Hainan scheme may first land
              at Guangzhou Baiyun International Airport, complete entry formalities there, and
              take a domestic flight to Hainan within 24 hours. The 30-day visa-free stay then
              runs in Hainan as usual.</p>
            </div>
            <div className="row">
              <div className="when">Leaving</div>
              <h3>Direct, or back through Guangzhou</h3>
              <p>Depart directly from a Hainan port, or return via Guangzhou Baiyun and leave
              China within 24 hours. During each Guangzhou transfer, stay within Guangzhou city.</p>
            </div>
            <div className="row">
              <div className="when">Before booking</div>
              <h3>Confirm with your airline</h3>
              <p>This route starts 1 February 2027 — it does not apply to January arrivals.
              Airlines check eligibility at check-in, so confirm your passport and routing with
              the airline before paying, especially on separate tickets.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Planning a Hainan-only trip<span className="zh">海南</span></h2>
        <div className="cols">
          <div className="panel">
            <h3>Haikou or Sanya?</h3>
            <ul>
              <li><b>Sanya</b> — beaches and resorts; the classic winter-sun base.</li>
              <li><b>Haikou</b> — the capital: old town, food streets, easier onward connections.</li>
              <li>High-speed rail circles the island, so splitting the stay is easy.</li>
              <li>Want mainland cities too? You need a nationwide scheme or a visa, not this one.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Do not get caught out</h3>
            <ul>
              <li>Entering on the Hainan scheme and flying to Shanghai breaks the rules.</li>
              <li>Check your exact nationality against the official 81-country list before booking; lists change.</li>
              <li>Keep proof of onward travel and accommodation handy for check-in and border control.</li>
              <li>Set up payment and data before landing, as anywhere in China.</li>
            </ul>
            <a className="guide-link" href="/apps/china-travel-apps">Apps to install first →</a>
            <br />
            <a className="guide-link" href="/internet/best-esim-for-china">eSIM guide →</a>
          </div>
        </div>
        <p className="note">Source: National Immigration Administration measures for Hainan,
        announced December 2026 (81-country expansion effective 18 December 2026; Guangzhou
        Baiyun transfer effective 1 February 2027), via Chinese embassy notices, checked
        1 January 2027. <a href="https://id.china-embassy.gov.cn/lsfw/zytz_0/202612/t20261231_12089116.htm" target="_blank" rel="noopener noreferrer">Official notice (Chinese)</a>.
        Always confirm eligibility against the latest official list before booking.</p>
      </section>
    </main>
  )
}
