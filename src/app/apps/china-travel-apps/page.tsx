import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'China Travel Apps to Install Before You Land (2027)',
  description: 'The apps foreigners actually need in China: Alipay, WeChat, Amap, DiDi, Trip.com, 12306 and translation. What to install, verify and test before departure.',
  keywords: ['China travel apps', 'apps for China travel', 'Alipay', 'WeChat', 'Amap', 'DiDi China', 'Trip.com', '12306', 'China apps for foreigners'],
  openGraph: {
    title: 'China Travel Apps to Install Before You Land',
    description: 'Install and verify these apps at home. In China, the verification text you cannot receive is the real problem.',
    url: 'https://thechinatravelguide.com/apps/china-travel-apps',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/apps/china-travel-apps' },
}

export default function ChinaTravelAppsPage() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '18ch' }}>
          China travel apps to install before you land
        </h1>
        <p className="intro">
          You do not need twenty apps. You need seven, installed and verified while you are still
          at home: <strong>Alipay, WeChat, Amap, DiDi, Trip.com, Railway 12306, and one
          translation app with offline Chinese.</strong> The reason is not convenience. Card
          linking, passport checks and bank verification codes are all much easier on your home
          SIM and home Wi-Fi than in an arrivals hall.
        </p>
        <div className="cols">
          <div className="panel">
            <h3>The short list<span className="zh">必装</span></h3>
            <ul>
              <li><b>Alipay</b> — pay almost everywhere, metro QR codes, mini-programs.</li>
              <li><b>WeChat</b> — messaging, backup payment, attraction and restaurant mini-programs.</li>
              <li><b>Amap (Gaode)</b> — maps and transit directions that match reality in China.</li>
              <li><b>DiDi</b> — ride-hailing with an English interface.</li>
              <li><b>Trip.com</b> — trains, hotels and tickets in English with foreign cards.</li>
              <li><b>Railway 12306</b> — the official train app; no service fee, rougher edges.</li>
              <li><b>Translation</b> — download offline Chinese before you fly.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Do this at home, in this order</h3>
            <ol>
              <li>Install everything on home Wi-Fi.</li>
              <li>Register Alipay and WeChat with your home mobile number.</li>
              <li>Complete passport verification in both payment apps.</li>
              <li>Link a foreign Visa or Mastercard to each; add a second card if you have one.</li>
              <li>Log in to DiDi, Trip.com and 12306 and save your passport details.</li>
              <li>Download offline Chinese in your translation app and offline maps for your cities.</li>
              <li>Screenshot your hotel address in Chinese characters.</li>
            </ol>
            <div className="tip"><b>Keep your home SIM able to receive texts.</b> Banks send
            verification codes by SMS. A data-only travel eSIM cannot receive them, so keep the
            home line on for SMS with data roaming off.</div>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>What each app is actually for</h2>
          <p className="sub">Two payment apps, one map, one ride app, two booking apps, one
          translator. Everything else is optional.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Pay</div>
              <h3>Alipay<span className="zh">支付宝</span></h3>
              <p>Your main wallet. Link a foreign card, verify with your passport, and use it for
              shops, restaurants, taxis and metro QR codes. Payments of ¥200 or less carry no
              Alipay service fee; above ¥200 a 3% fee applies to the full amount.
              <a href="/payment/how-to-setup-alipay"> Full setup guide →</a></p>
            </div>
            <div className="row">
              <div className="when">Pay + talk</div>
              <h3>WeChat<span className="zh">微信</span></h3>
              <p>China&rsquo;s messaging app and your second wallet. Hotels, guides and restaurants
              expect to reach you here, and many attractions book through WeChat mini-programs.
              Set up WeChat Pay as the backup for the day Alipay declines.
              <a href="/payment/wechat-pay-foreigners"> WeChat Pay guide →</a></p>
            </div>
            <div className="row">
              <div className="when">Navigate</div>
              <h3>Amap<span className="zh">高德地图</span></h3>
              <p>Google Maps data is unreliable inside China. Amap has current roads, metro and bus
              routes, and can order a taxi. Apple Maps also works reasonably on iPhone. Save your
              hotel and key sights before departure, while search still works in English.</p>
            </div>
            <div className="row">
              <div className="when">Ride</div>
              <h3>DiDi<span className="zh">滴滴</span></h3>
              <p>The ride-hailing app most foreigners use. Register with your foreign number, add a
              card, and check the licence plate before getting in. Drivers may call; in-app chat
              translates. You can also reach DiDi inside Alipay.</p>
            </div>
            <div className="row">
              <div className="when">Book</div>
              <h3>Trip.com and 12306<span className="zh">订票</span></h3>
              <p>Trip.com is the easy English route for trains, hotels and attraction tickets, with
              a small service fee on trains. Railway 12306 is the official channel with no fee;
              foreigners can register with a passport, but verification can be fiddly. Install both
              and decide per booking.
              <a href="/transport/high-speed-rail-booking"> Train booking guide →</a></p>
            </div>
            <div className="row">
              <div className="when">Understand</div>
              <h3>Translation, offline</h3>
              <p>Camera translation reads menus and signs; conversation mode handles the rest.
              Whatever app you choose, download the Chinese offline pack at home — hotel Wi-Fi
              behind the firewall is the wrong place to discover you needed it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Before you fly: the 20-minute check<span className="zh">出发前</span></h2>
        <p className="intro">Installed is not the same as working. Run through this once, a few
        days before departure, so a failed verification still has time to be fixed.</p>
        <div className="table-scroll">
          <table className="board-table">
            <thead>
              <tr><th>Check</th><th>What &ldquo;done&rdquo; looks like</th><th>Why it matters</th></tr>
            </thead>
            <tbody>
              <tr><td>Alipay verified</td><td>Passport check passed, foreign card linked</td><td>Unverified accounts hit low limits at the till</td></tr>
              <tr><td>WeChat Pay ready</td><td>Card linked, payment code opens</td><td>Your backup when one wallet declines</td></tr>
              <tr><td>Bank warned</td><td>Travel notice set, international spending on</td><td>Home banks block first China charges as fraud</td></tr>
              <tr><td>SMS still works</td><td>Home SIM receives texts, data roaming off</td><td>Bank verification codes arrive by SMS</td></tr>
              <tr><td>Data sorted</td><td>eSIM installed or roaming plan confirmed</td><td>Nothing above works offline at the airport</td></tr>
              <tr><td>Offline packs</td><td>Chinese translation and city maps downloaded</td><td>Menus, signs and metro exits without signal</td></tr>
              <tr><td>Addresses saved</td><td>Hotel address in Chinese, screenshotted</td><td>Show a driver; do not rely on pronunciation</td></tr>
            </tbody>
          </table>
        </div>
        <div className="cols">
          <div className="panel">
            <h3>What you can skip</h3>
            <ul>
              <li>Food delivery apps — ordering usually needs a Chinese number and address setup; your hotel can help, or eat out.</li>
              <li>Chinese social apps — fun, not necessary for a first trip.</li>
              <li>A second map, a second translator, three eSIM apps. One working tool beats three half-set-up ones.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>If something fails on arrival</h3>
            <p className="note">Payment declined is the classic first-day problem, and it is
            usually fixable in minutes.</p>
            <a className="guide-link" href="/payment/alipay-foreign-card-not-working">Alipay foreign card not working? →</a>
            <br />
            <a className="guide-link" href="/internet/best-esim-for-china">No data yet? eSIM guide →</a>
          </div>
        </div>
      </section>
    </main>
  )
}
