import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '10-Day China Itinerary for First-Time Visitors (2027)',
  description: 'A realistic first trip: Beijing, Xi\'an and Chengdu by high-speed rail in 10 days, with booking windows for the Forbidden City and Terracotta Warriors and where to slow down.',
  keywords: ['10 day China itinerary', 'China itinerary first time', 'Beijing Xian Chengdu itinerary', 'China trip plan', 'high-speed rail itinerary China'],
  openGraph: {
    title: '10-Day China Itinerary for First-Time Visitors',
    description: 'Beijing, Xi\'an and Chengdu by high-speed rail. Three bases, no internal flights, and the reservations that decide the trip.',
    url: 'https://thechinatravelguide.com/itinerary/10-day-china-itinerary',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/itinerary/10-day-china-itinerary' },
}

export default function Itinerary10DayPage() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '18ch' }}>
          10-day China itinerary for first-time visitors
        </h1>
        <p className="intro">
          Three bases, two train rides, no internal flights: <strong>Beijing (4 nights) →
          Xi&rsquo;an (2 nights) → Chengdu (3 nights)</strong>, then out. It covers the Forbidden
          City and the Great Wall, the Terracotta Warriors, and the pandas, at a pace that leaves
          room for jet lag and one rainy afternoon. Shanghai swaps in easily for Chengdu if your
          flights work better that way — the structure stays the same.
        </p>
        <div className="cols">
          <div className="panel">
            <h3>Why this route<span className="zh">路线</span></h3>
            <ul>
              <li>Every leg is high-speed rail: Beijing–Xi&rsquo;an and Xi&rsquo;an–Chengdu are both direct, frequent and city-centre to city-centre.</li>
              <li>Three hotels in ten days. Packing every second morning is how first trips go wrong.</li>
              <li>Each city has one must-book sight and plenty that needs no reservation, so a sold-out slot does not sink a day.</li>
            </ul>
            <a className="guide-link" href="/transport/high-speed-rail-booking">How to book the trains →</a>
          </div>
          <div className="panel seal-top">
            <h3>Book these before anything else</h3>
            <ul>
              <li><b>Forbidden City</b> — no same-day tickets. Booking opens 7 days ahead at 20:00 Beijing time on the official site; foreigners book with a passport. Closed Mondays.</li>
              <li><b>Terracotta Warriors</b> — real-name online reservation required for everyone, foreigners included, through official channels.</li>
              <li><b>Trains</b> — book when sales open for your dates, especially around Chinese holidays; second class is comfortable.</li>
              <li><b>Hotels</b> — confirm the property accepts foreign guests before paying; most city hotels do, some small ones cannot register you.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>The ten days</h2>
          <p className="sub">Arrival day counts as day one. If your flight lands late, shift
          everything by a day rather than compressing Beijing.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Day 1 · Beijing</div>
              <h3>Land, pay for something small<span className="zh">抵达</span></h3>
              <p>Airport to hotel by metro, DiDi or airport express. Test Alipay on a bottle of
              water before you need it for dinner. Walk the neighbourhood, eat early, sleep.
              <a href="/apps/china-travel-apps"> Apps to have ready →</a></p>
            </div>
            <div className="row">
              <div className="when">Day 2 · Beijing</div>
              <h3>Forbidden City and Tiananmen area</h3>
              <p>Your reserved Forbidden City slot anchors the day; enter with the same passport
              you booked with. Jingshan Park across the street gives the classic view back over
              the roofs. Keep the evening loose — hutong lanes and dinner near your hotel.</p>
            </div>
            <div className="row">
              <div className="when">Day 3 · Beijing</div>
              <h3>The Great Wall, one section done properly</h3>
              <p>Pick one section and give it the day. Mutianyu is the usual first-timer choice:
              restored, cable car up, toboggan or cable car down. Go early, carry water, and do
              not try to combine it with a museum.</p>
            </div>
            <div className="row">
              <div className="when">Day 4 · Beijing</div>
              <h3>Temple of Heaven, Summer Palace, or nothing</h3>
              <p>The buffer day. Temple of Heaven in the morning when locals exercise and sing,
              Summer Palace if the weather is kind. If jet lag is winning, this is the day to
              lose — that is what it is for.</p>
            </div>
            <div className="row">
              <div className="when">Day 5 · → Xi&rsquo;an</div>
              <h3>High-speed rail to Xi&rsquo;an</h3>
              <p>Morning train, passport at the gate, no paper ticket. Arrive with the afternoon
              left: walk a stretch of the city wall, then eat in the Muslim Quarter as the stalls
              light up.</p>
            </div>
            <div className="row">
              <div className="when">Day 6 · Xi&rsquo;an</div>
              <h3>Terracotta Warriors</h3>
              <p>Your reserved slot, passport in hand. The site is outside the centre — allow the
              better part of a day with travel. Back in town, the Bell and Drum Towers at dusk.</p>
            </div>
            <div className="row">
              <div className="when">Day 7 · → Chengdu</div>
              <h3>High-speed rail to Chengdu</h3>
              <p>A shorter hop. Settle in, find the teahouse pace the city is famous for, and eat
              your first Sichuan dinner at a heat level you can survive — you can always go up.</p>
            </div>
            <div className="row">
              <div className="when">Day 8 · Chengdu</div>
              <h3>Pandas in the morning</h3>
              <p>The panda base is a morning place: animals are active early and asleep by lunch.
              Book tickets in advance with your passport. Afternoon for Wide and Narrow Alleys or
              a museum; evening for hotpot.</p>
            </div>
            <div className="row">
              <div className="when">Day 9 · Chengdu</div>
              <h3>Slow day, or a day trip</h3>
              <p>Leshan&rsquo;s Giant Buddha by train if you want one more big sight; otherwise
              People&rsquo;s Park, tea, ear cleaning if you are brave, and a second hotpot. Keep
              the last evening unplanned.</p>
            </div>
            <div className="row">
              <div className="when">Day 10 · Out</div>
              <h3>Departure</h3>
              <p>Chengdu has strong international connections; if your flight leaves from Beijing
              or Shanghai instead, swap Chengdu for Shanghai in this plan or add a domestic hop
              the day before — not the same morning.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Adjusting the route<span className="zh">调整</span></h2>
        <div className="table-scroll">
          <table className="board-table">
            <thead>
              <tr><th>If you have…</th><th>Change</th><th>Trade-off</th></tr>
            </thead>
            <tbody>
              <tr><td>7 days</td><td>Beijing 3 + Xi&rsquo;an 2 + Shanghai 2, or drop Xi&rsquo;an</td><td>You lose either the Warriors or the slow days</td></tr>
              <tr><td>14 days</td><td>Add Shanghai and a water town, or Zhangjiajie</td><td>More trains; keep three-night bases</td></tr>
              <tr><td>A Shanghai arrival</td><td>Run it backwards: Shanghai → Xi&rsquo;an → Beijing</td><td>Forbidden City booking window lands mid-trip; set an alarm</td></tr>
              <tr><td>240-hour transit only</td><td>Two bases maximum, inside permitted areas</td><td>Check your ports and stay areas first</td></tr>
            </tbody>
          </table>
        </div>
        <div className="cols">
          <div className="panel">
            <h3>Entry first, itinerary second</h3>
            <p className="note">Whether this route is even available to you depends on your
            passport: 30-day visa-free entry, 240-hour transit, or a visa.</p>
            <a className="guide-link" href="/visa">Check your entry route →</a>
            <br />
            <a className="guide-link" href="/visa/240-hour-visa-free-transit">240-hour transit explained →</a>
          </div>
          <div className="panel seal-top">
            <h3>The unglamorous essentials</h3>
            <ul>
              <li>Carry your passport daily; sights and trains check the document you booked with.</li>
              <li>Avoid the big Chinese holiday weeks if you can — trains and sights sell out and prices jump.</li>
              <li>Set up payment and data before departure; day one is the wrong classroom.</li>
            </ul>
            <a className="guide-link" href="/payment/alipay-foreign-card-not-working">If Alipay declines →</a>
          </div>
        </div>
      </section>
    </main>
  )
}
