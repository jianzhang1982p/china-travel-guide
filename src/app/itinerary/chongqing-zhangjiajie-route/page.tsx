import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chongqing + Zhangjiajie Route Guide: 5 Days by High-Speed Rail (2027)',
  description: 'Cyberpunk mountain city to Avatar peaks in about 2 hours by train. A 5-day Chongqing and Zhangjiajie route: which station, how many nights, park reservations and who this trip suits.',
  keywords: ['Chongqing Zhangjiajie itinerary', 'Chongqing to Zhangjiajie train', 'Zhangjiajie National Forest Park tickets', 'Tianmen Mountain', 'China 5 day itinerary', 'Wulingyuan guide'],
  openGraph: {
    title: 'Chongqing + Zhangjiajie Route Guide',
    description: 'Two of China’s most dramatic landscapes, one 2-hour train ride apart. Five days, done properly.',
    url: 'https://thechinatravelguide.com/itinerary/chongqing-zhangjiajie-route',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/itinerary/chongqing-zhangjiajie-route' },
}

export default function ChongqingZhangjiajiePage() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '20ch' }}>
          Chongqing + Zhangjiajie in five days
        </h1>
        <p className="intro">
          Chongqing is the layered mountain city of stacked roads and neon riverbanks;
          Zhangjiajie is the quartz-sandstone peak forest that inspired <em>Avatar</em>&rsquo;s
          floating mountains. Direct high-speed trains now link them in
          <strong> about 2 to 2.5 hours</strong>, which turns two headline destinations into one
          easy route: two days in the city, the train, then two days among the peaks.
        </p>
        <div className="cols">
          <div className="panel">
            <h3>The route<span className="zh">路线</span></h3>
            <ul>
              <li><b>Days 1–2:</b> Chongqing — Hongyadong, the Yangtze cableway, Liziba station, hotpot.</li>
              <li><b>Day 3:</b> morning train Chongqing East → Zhangjiajie West; afternoon in Wulingyuan town.</li>
              <li><b>Days 4–5:</b> Zhangjiajie National Forest Park, one plateau per day.</li>
              <li><b>Optional day 6:</b> Tianmen Mountain before flying or training out.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Who this suits</h3>
            <ul>
              <li>Second-trip visitors who have done Beijing–Shanghai.</li>
              <li>Photographers and hikers; both places reward early starts.</li>
              <li>Anyone short on time: no domestic flight needed.</li>
              <li>Less ideal with limited mobility — Zhangjiajie means stairs, cableways and long park days.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>The train: Chongqing East → Zhangjiajie West</h2>
          <p className="sub">Station choice matters more than train choice.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Which station</div>
              <h3>Use Chongqing East</h3>
              <p>The fast direct trains leave from Chongqing East (重庆东站), reaching Zhangjiajie
              West in roughly 2–2.5 hours; the fastest services run just over 2 hours. Trains from
              Chongqing North or West take longer. Check the current timetable on 12306 or
              Trip.com — schedules are reissued during the year.
              <a href="/transport/high-speed-rail-booking"> Train booking guide →</a></p>
            </div>
            <div className="row">
              <div className="when">Booking</div>
              <h3>Passport is your ticket</h3>
              <p>Tickets go on sale about 15 days ahead. Book with the exact passport name, carry
              the same passport, and scan it at the gate — there is no paper ticket to collect.
              Morning departures sell out first in peak season.</p>
            </div>
            <div className="row">
              <div className="when">On arrival</div>
              <h3>Zhangjiajie West to the park</h3>
              <p>The forest park gates at Wulingyuan are about 30–50 minutes from Zhangjiajie
              West station by bus or taxi. Sleep in Wulingyuan town for park days; sleep in
              Zhangjiajie city if Tianmen Mountain is your finale.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Reservations that make or break it<span className="zh">预约</span></h2>
        <div className="cols">
          <div className="panel">
            <h3>Zhangjiajie National Forest Park</h3>
            <ul>
              <li>Real-name, timed-entry reservation with your passport — book the entry slot, not just the ticket.</li>
              <li>The standard adult ticket is valid for multiple entries over several days; each re-entry needs its own slot reservation.</li>
              <li>Park shuttle buses between areas are included; cableways, the Bailong Elevator and the sightseeing train cost extra.</li>
              <li>East gate (Wulingyuan) has the most hotels and food; south gate starts at Golden Whip Stream.</li>
              <li>Two park days beat one: Yuanjiajie/Tianzi Mountain one day, Golden Whip Stream and Yangjiajie the next.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Tianmen Mountain</h3>
            <ul>
              <li>Also real-name and timed; book days ahead, longer in peak season and holidays.</li>
              <li>Routes and cableway availability change — check which route is on sale for your date before planning around it.</li>
              <li>Give it most of a day; it is not a two-hour add-on.</li>
              <li>Weather decides the view: a clear morning after rain is the prize.</li>
            </ul>
            <a className="guide-link" href="/itinerary/10-day-china-itinerary">First trip instead? 10-day route →</a>
            <br />
            <a className="guide-link" href="/apps/china-travel-apps">Apps for booking and maps →</a>
          </div>
        </div>
        <p className="note">Train times checked against December 2026 timetables; park rules
        against the scenic area&rsquo;s official ticketing information, 1 January 2027. Fares,
        routes and reservation windows change — confirm on 12306 and the official park channels
        for your dates.</p>
      </section>
    </main>
  )
}
