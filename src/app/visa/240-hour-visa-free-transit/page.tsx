import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '240-Hour Visa-Free Transit in China, Explained (2027)',
  description: 'Citizens of 57 countries can transit through China visa-free for up to 240 hours (10 days) via 65 designated ports. Rules, eligible routes, stay areas and common mistakes.',
  keywords: ['240 hour visa free transit China', 'China transit visa free', '10 day visa free China', 'China layover visa', 'visa free transit countries'],
  openGraph: {
    title: '240-Hour Visa-Free Transit in China, Explained',
    description: '57 countries, 65 ports, 10 days — but only on a genuine route to a third country. The rules and the traps.',
    url: 'https://thechinatravelguide.com/visa/240-hour-visa-free-transit',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/visa/240-hour-visa-free-transit' },
}

export default function Transit240Page() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027 · Source: China National Immigration Administration</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '18ch' }}>
          240-hour visa-free transit in China, explained
        </h1>
        <p className="intro">
          Citizens of <strong>57 countries</strong> — including the US, UK, Canada, Australia and
          most of Europe — can enter mainland China without a visa for up to
          <strong> 240 hours (10 days)</strong> when transiting to a third country or region.
          Entry is through <strong>65 designated ports in 24 provincial-level regions</strong>,
          with an ordinary passport and an onward ticket with a confirmed seat and date. That is
          the whole policy; everything below is where people get it wrong.
        </p>
        <div className="cols">
          <div className="panel">
            <h3>The four conditions<span className="zh">条件</span></h3>
            <ol>
              <li>Your nationality is on the 57-country list.</li>
              <li>You hold an <b>ordinary passport</b>.</li>
              <li>You have an onward ticket to a <b>third country or region</b>, with confirmed seat and departure date, within 240 hours.</li>
              <li>You enter through one of the <b>65 designated ports</b> and stay inside the permitted areas.</li>
            </ol>
            <div className="tip"><b>Third country means third.</b> London → Shanghai → London is
            not transit and does not qualify. London → Shanghai → Tokyo does. Hong Kong, Macao and
            Taiwan count as separate regions for this policy, which is why so many routings run
            through them.</div>
          </div>
          <div className="panel seal-top">
            <h3>What you may do</h3>
            <ul>
              <li>Tourism, business visits, visiting friends and family reunions are permitted.</li>
              <li>Work, study and news reporting still require prior approval and the proper visa.</li>
              <li>You may travel across the permitted areas of the 24 regions — this is no longer a single-city layover rule.</li>
              <li>Some regions are open in full; others only in named cities. Check the official port-and-area table for your route before booking.</li>
            </ul>
            <p className="note">The 240 hours are counted from 00:00 on the day after you enter,
            not from the moment you land. Do not plan to leave in the final hours; a delayed
            flight is your problem, not the policy&rsquo;s.</p>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>Who is on the list</h2>
          <p className="sub">The National Immigration Administration list, as published
          20 August 2026. If your passport is not here, this policy does not cover you — check
          the separate 30-day visa-free scheme or apply for a visa.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Europe · 40</div>
              <h3>Most of Europe, including the UK</h3>
              <p>Albania, Austria, Belarus, Belgium, Bosnia and Herzegovina, Bulgaria, Croatia,
              Cyprus, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary,
              Iceland, Ireland, Italy, Latvia, Lithuania, Luxembourg, Malta, Monaco, Montenegro,
              Netherlands, North Macedonia, Norway, Poland, Portugal, Romania, Russia, Serbia,
              Slovakia, Slovenia, Spain, Sweden, Switzerland, Ukraine, United Kingdom.</p>
            </div>
            <div className="row">
              <div className="when">Americas · 6</div>
              <h3>North and South America</h3>
              <p>Canada and the United States; Argentina, Brazil, Chile and Mexico.</p>
            </div>
            <div className="row">
              <div className="when">Oceania · 2</div>
              <h3>Australia and New Zealand</h3>
              <p>Both are on the transit list. Both also appear in the separate 30-day visa-free
              scheme — if that covers your trip, it is simpler, because it needs no third-country
              routing.</p>
            </div>
            <div className="row">
              <div className="when">Asia · 9</div>
              <h3>Nine Asian countries</h3>
              <p>Brunei, Indonesia, Japan, Kyrgyzstan, Qatar, Singapore, South Korea, United Arab
              Emirates and Vietnam. Kyrgyzstan and Vietnam are the most recent additions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Routes that work, and routes that do not<span className="zh">路线</span></h2>
        <p className="intro">The test is always the same: country A → mainland China → country B,
        with A and B different, through a designated port, inside the permitted areas.</p>
        <div className="table-scroll">
          <table className="board-table">
            <thead>
              <tr><th>Route</th><th>Qualifies?</th><th>Why</th></tr>
            </thead>
            <tbody>
              <tr><td>London → Shanghai → Tokyo</td><td><b>Yes</b></td><td>UK passport, third-country onward ticket, designated port</td></tr>
              <tr><td>New York → Beijing → Seoul</td><td><b>Yes</b></td><td>US passport, genuine transit, stay inside permitted areas</td></tr>
              <tr><td>Sydney → Guangzhou → Hong Kong</td><td><b>Yes</b></td><td>Hong Kong counts as a separate region</td></tr>
              <tr><td>London → Shanghai → London</td><td><b>No</b></td><td>Return to origin is not transit</td></tr>
              <tr><td>Paris → Chengdu, onward ticket not yet booked</td><td><b>No</b></td><td>The onward ticket must be confirmed before entry</td></tr>
              <tr><td>Toronto → Shanghai → Vancouver</td><td><b>No</b></td><td>Same country on both sides, even via different cities</td></tr>
            </tbody>
          </table>
        </div>
        <div className="cols">
          <div className="panel">
            <h3>At the airport</h3>
            <ol>
              <li>Follow signs for visa-free transit / temporary entry at immigration.</li>
              <li>Show your passport and the confirmed onward ticket.</li>
              <li>Complete the arrival card — it can also be filled in online before departure.</li>
              <li>Keep the entry stamp details; your permitted stay runs from the day after entry.</li>
            </ol>
            <p className="note">There is no advance application for this policy, but your airline
            will check eligibility before boarding. If the routing is unusual, carry a printout
            of the official policy.</p>
          </div>
          <div className="panel seal-top">
            <h3>Do not confuse the three schemes</h3>
            <ul>
              <li><b>240-hour transit</b> — 57 countries, needs a third-country route, 10 days.</li>
              <li><b>30-day visa-free entry</b> — a separate country list, no onward-ticket routing needed.</li>
              <li><b>24-hour transit</b> — all nationalities at open ports, but you stay in the restricted area unless granted a temporary entry permit.</li>
            </ul>
            <a className="guide-link" href="/visa">Which scheme fits your passport? →</a>
          </div>
        </div>
        <p className="intro">
          Official source: National Immigration Administration, &ldquo;Visa-Free Transit
          Policies&rdquo; (20 August 2026),{' '}
          <a href="https://en.nia.gov.cn/n147418/n147463/c183412/content.html" target="_blank" rel="noopener noreferrer">en.nia.gov.cn</a>.
          The eligible-port and permitted-area table is published there as an image — check your
          exact ports and cities against it before booking. Policy details change; verify close
          to your travel date.
        </p>
      </section>
    </main>
  )
}
