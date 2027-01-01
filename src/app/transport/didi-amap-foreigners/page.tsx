import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Can Foreigners Use DiDi and Amap in China? (2027)',
  description: 'Yes: DiDi works in English with a foreign phone number and international card, and Amap (Gaode) replaces Google Maps. Setup, payment, pickup tips and the limits to know.',
  keywords: ['DiDi China foreigners', 'Amap English', 'Gaode Maps foreigners', 'China taxi app English', 'Google Maps alternative China', 'ride hailing China foreign card'],
  openGraph: {
    title: 'Can Foreigners Use DiDi and Amap in China?',
    description: 'English interface, foreign number, foreign card: how ride-hailing and maps actually work for visitors.',
    url: 'https://thechinatravelguide.com/transport/didi-amap-foreigners',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/transport/didi-amap-foreigners' },
}

export default function DidiAmapPage() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '18ch' }}>
          Can foreigners use DiDi and Amap in China?
        </h1>
        <p className="intro">
          Yes to both, and together they replace Uber and Google Maps for the whole trip.
          <strong> DiDi</strong> has an English interface, registers with a foreign mobile number,
          and accepts international bank cards. <strong>Amap</strong> (Gaode Maps) has current
          roads, metro routes and an English version for overseas users. Set both up at home:
          the SMS verification code is the step that fails at the airport.
        </p>
        <div className="cols">
          <div className="panel">
            <h3>DiDi<span className="zh">滴滴</span></h3>
            <ul>
              <li>Download <b>“DiDi China: Ride Hailing”</b> — not the separate international DiDi app.</li>
              <li>Register with your home number; keep roaming on until the SMS code arrives.</li>
              <li>If it opens in Chinese: 我的 (Me) → 设置 (Settings) → 通用 (General) → Language → English.</li>
              <li>Add a Visa or Mastercard, or pay through Alipay / WeChat Pay.</li>
              <li>In-app chat with the driver translates automatically; English support runs 24/7.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Amap<span className="zh">高德地图</span></h3>
            <ul>
              <li>Search <b>“AMap Global”</b> in your app store for the English version.</li>
              <li>Place search, walking, metro and driving routes work in English.</li>
              <li>Basic map use needs no login; ride-hailing inside Amap accepts mobile numbers from many countries.</li>
              <li>Save your hotel and key sights before departure, in Chinese characters too.</li>
              <li>Apple Maps is a usable backup on iPhone; Google Maps data is unreliable in China.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>Three ways to book a ride</h2>
          <p className="sub">Same cars, three doors. Pick whichever you already have working.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Simplest</div>
              <h3>DiDi inside Alipay or WeChat</h3>
              <p>No extra registration: open the DiDi mini-program in the wallet you already
              verified, and payment goes through that wallet. Best if your foreign card linked
              to Alipay but DiDi declined it directly.
              <a href="/payment/how-to-setup-alipay"> Alipay setup →</a></p>
            </div>
            <div className="row">
              <div className="when">Full control</div>
              <h3>The DiDi app itself</h3>
              <p>English interface, translated driver chat, and direct international-card payment.
              Register at home so the verification text reaches your home SIM.
              <a href="/apps/china-travel-apps"> App checklist →</a></p>
            </div>
            <div className="row">
              <div className="when">More cars</div>
              <h3>Ride-hailing inside Amap</h3>
              <p>Amap sends one request to several ride companies and taxi fleets, which helps at
              busy times and in smaller cities. Pickup points, routes and fare estimates show in
              English; payment runs through Alipay or WeChat Pay.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Pickup tips that save the ride<span className="zh">上车</span></h2>
        <div className="cols">
          <div className="panel">
            <h3>Before the car arrives</h3>
            <ul>
              <li>Check the licence plate in the app against the car — plates are your identifier.</li>
              <li>Enter destinations in Chinese characters when you can; English addresses can match the wrong place. Copy from your hotel booking.</li>
              <li>At airports and stations, follow signs to the designated ride-hailing pickup area; drivers cannot stop just anywhere.</li>
              <li>Drivers may call to confirm the spot. Use the translated in-app chat if you cannot answer in Chinese.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Limits to know</h3>
            <ul>
              <li>Most drivers speak only Chinese, whichever app you use.</li>
              <li>DiDi is cashless; if every card fails, a street taxi with cash is the fallback.</li>
              <li>Rush hour and rain mean queues and surge pricing in big cities — the metro is often faster.</li>
              <li>Intercity trips belong on high-speed rail, not in a car.
              <a href="/transport/high-speed-rail-booking"> Train guide →</a></li>
            </ul>
          </div>
        </div>
        <p className="note">Sources: DiDi and Amap app-store listings; Beijing, Shanghai and
        Guangzhou government visitor guides on DiDi and Amap for foreign travellers, checked
        1 January 2027. App features change — verify in your app store before departure.</p>
      </section>
    </main>
  )
}
