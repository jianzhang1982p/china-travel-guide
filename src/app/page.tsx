import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home - China Travel Guide',
  description: 'Complete travel guide for foreigners visiting China. Visa-free policy, Alipay setup, WeChat Pay, eSIM recommendations, and high-speed rail booking. Everything you need for 2026.',
  keywords: ['China travel guide', 'China visa free', 'Alipay for foreigners', 'WeChat Pay setup', 'China eSIM', 'China train booking'],
  openGraph: {
    title: 'China Travel Guide - Essential Tips for Foreigners',
    description: 'Complete travel guide for foreigners visiting China. Updated for 2026.',
    url: 'https://thechinatravelguide.com',
    type: 'website',
  },
}

export default function Home() {
  return (
    <main>
      {/* Hero: the ticket */}
      <section className="hero">
        <div>
          <h1>Arrive like you have done this before</h1>
          <p className="lede">
            Everything foreigners need to know before traveling to China. China is easier to enter
            than it used to be, and harder to pay in than you expect. Four things decide your first
            day: <strong>whether you need a visa, how you pay, how you get online, and how you
            book a train.</strong> Sort them before you land and the rest is just travel.
          </p>
          <div className="cta-row">
            <a className="cta" href="/visa">Check if you need a visa</a>
            <span className="cta-note">Updated December 2026, including the new Hainan rules</span>
          </div>
        </div>
        <div className="vertical" aria-hidden="true">
          <div className="chars">中国</div>
          <div className="seal">欢迎<br />光临</div>
        </div>
      </section>

      {/* Route line: the journey in order */}
      <section className="route" aria-label="The four things to sort before you land">
        <div className="route-track"><div className="route-fill" /><div className="route-dot" /></div>
        <div className="stations">
          <a className="station" href="/visa">
            <div className="zh">入境</div>
            <div className="en">Entry</div>
            <p>Many passports now enter visa-free. Check yours first.</p>
          </a>
          <a className="station" href="#payment">
            <div className="zh">支付</div>
            <div className="en">Paying</div>
            <p>Cash is rare. Alipay and WeChat Pay take foreign cards — set up at home.</p>
          </a>
          <a className="station" href="#internet">
            <div className="zh">上网</div>
            <div className="en">Getting online</div>
            <p>An eSIM bought before departure works the moment you land.</p>
          </a>
          <a className="station" href="#transport">
            <div className="zh">高铁</div>
            <div className="en">High-speed rail</div>
            <p>Book with your passport. No paper ticket — your passport is the ticket.</p>
          </a>
        </div>
      </section>

      {/* Timetable: the first day in order */}
      <section className="board">
        <div className="board-inner">
          <h2>The first day, in the order it happens</h2>
          <p className="sub">Not a list of tips. This is the sequence you will actually live through,
          from the arrivals hall to your first train.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Before you fly</div>
              <h3>Visa-free entry<span className="zh">免签入境</span></h3>
              <p>Many passports now enter China visa-free for up to 30 days, and citizens of
              <b> 57 countries</b> (US, UK, Canada, Australia, most of Europe and more) can use
              <b> 240-hour visa-free transit</b> — up to 10 days — on a genuine route to a third
              country.
              <a href="/visa"> Read the full visa guide →</a> ·
              <a href="/visa/240-hour-visa-free-transit"> 240-hour transit explained →</a></p>
            </div>
            <div className="row">
              <div className="when">At home, once</div>
              <h3>Alipay and WeChat Pay<span className="zh">支付宝 · 微信支付</span></h3>
              <p>Credit cards work at large malls, hotels and chain stores, but small vendors often
              have no card terminal, and cash can be tricky because vendors have no change — though
              if you say &ldquo;keep the change,&rdquo; cash is welcome. <b>Alipay &amp; WeChat Pay
              are essential</b> — 99% of transactions. Link a foreign Visa or Mastercard and verify
              with your passport before departure.</p>
            </div>
            <div className="row">
              <div className="when">On the plane</div>
              <h3>eSIM and VPN<span className="zh">上网</span></h3>
              <p>Google, Facebook, Instagram, WhatsApp, YouTube, Twitter and Gmail are <b>all
              blocked</b> in China. Set up your solutions <b>before</b> arriving — once you are
              there, you can&rsquo;t download VPN apps. A travel eSIM works the moment you land.</p>
            </div>
            <div className="row">
              <div className="when">Day one or two</div>
              <h3>High-speed rail<span className="zh">高铁</span></h3>
              <p>China&rsquo;s high-speed rail is the best way to travel between cities: fast, clean
              and punctual. Book with your passport number, arrive early, and scan the same passport
              at the gate. <a href="/transport/high-speed-rail-booking">Full booking guide →</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* Ticket stub: Hainan update */}
      <section className="stub-wrap">
        <div className="stub">
          <div className="stub-main">
            <h2>New: Hainan visa-free, now via Guangzhou</h2>
            <p>From <b>18 December 2026</b>, Hainan&rsquo;s visa-free list grew to <b>81
            countries</b> — 108 in total once the national policy is counted, for stays up to
            30 days. From <b>1 February 2027</b> you can also land at <b>Guangzhou Baiyun</b>,
            clear entry formalities there, and continue to Hainan on a domestic flight within
            24 hours.</p>
            <p>That turns Hainan from a direct-flight-only island into a stop you can add to
            almost any China itinerary. <a href="/visa">Details on the visa page →</a></p>
          </div>
          <div className="stub-side">
            <div className="big">108</div>
            <div className="cap">countries can now enter Hainan without a visa</div>
          </div>
        </div>
      </section>

      {/* Payment detail */}
      <section className="wrap" id="payment">
        <h2>Payment in China<span className="zh">支付</span></h2>
        <p className="intro">Two apps cover almost everything — plus TenPayGo, a newer
        email-signup option from the Weixin Pay team. Set them up at home, while your
        home SIM still receives verification texts reliably.</p>
        <div className="cols">
          <div className="panel">
            <h3>Alipay<span className="zh">支付宝</span></h3>
            <p className="note">Recommended for foreigners — more English-friendly.</p>
            <ol>
              <li>Download Alipay from the App Store</li>
              <li>Sign up with your foreign phone number</li>
              <li>Add your credit card (Visa/Mastercard work)</li>
              <li>Complete identity verification (passport photo)</li>
              <li>Ready to scan &amp; pay</li>
            </ol>
            <div className="tip"><b>Tip:</b> Search &ldquo;Alipay+&rdquo; in the app for the
            international card setup guide. Bind your foreign bank card before arriving in China,
            just to be safe.</div>
            <a className="guide-link" href="/payment/how-to-setup-alipay">Full Alipay setup guide →</a>
          </div>
          <div className="panel seal-top">
            <h3>WeChat Pay<span className="zh">微信支付</span></h3>
            <p className="note">More widely accepted, but setup is trickier.</p>
            <ol>
              <li>Download WeChat from the App Store</li>
              <li>Sign up and verify your account</li>
              <li>Go to Me → Services → Wallet</li>
              <li>Add Cards → add your foreign card</li>
              <li>May need a Chinese friend to verify initially</li>
            </ol>
            <div className="tip"><b>Tip:</b> Some users report needing a Chinese bank card first.
            Bind your foreign bank card before arriving in China, just to be safe.</div>
            <a className="guide-link" href="/payment/wechat-pay-foreigners">Full WeChat Pay guide →</a>
          </div>
        </div>
        <div className="cols">
          <div className="panel seal-top">
            <h3>TenPayGo<span className="zh">微信支付国际版</span></h3>
            <p className="note">Built by the Weixin Pay team for short visits — sign up with
            just an email address, no Chinese bank account needed.</p>
            <ol>
              <li>Download TenPayGo and register with your email</li>
              <li>Add an international bank card, Apple Pay, or a supported overseas
              e-wallet (60 wallets from 16 countries and regions, including PayPal
              and ShopeePay)</li>
              <li>Scan a merchant&rsquo;s Weixin Pay QR code, or show your in-app
              payment code to be scanned</li>
            </ol>
            <div className="tip"><b>Good to know:</b> TenPayGo works wherever Weixin Pay
            is accepted — meals, shopping, local transport, hotels and attraction
            tickets. It also includes AI translation tools for menus and face-to-face
            conversations.</div>
            <a className="guide-link" href="https://www.tenpaygo.com" target="_blank" rel="noopener noreferrer">Official TenPayGo site →</a>
          </div>
          <div className="panel">
            <h3>TenPayGo or WeChat Pay?</h3>
            <p className="note">Same acceptance network, different setup.</p>
            <ul>
              <li><b>TenPayGo</b> — email signup, made for visitors; the simpler start
              if WeChat verification gives you trouble.</li>
              <li><b>WeChat Pay</b> — inside the WeChat app you may already use for
              messaging, but foreigner verification can be trickier.</li>
              <li><b>Alipay</b> — still the most English-friendly all-rounder for many
              visitors.</li>
            </ul>
            <div className="tip"><b>Tip:</b> Set up at least two of the three before you
            fly, so one failed verification never leaves you unable to pay.</div>
          </div>
        </div>
        <div className="cols">
          <div className="panel">
            <h3>Backup: cash</h3>
            <p className="note">Withdraw CNY from ATMs (Bank of China, ICBC). Always carry some
            for emergencies.</p>
          </div>
          <div className="panel">
            <h3>Backup: UnionPay &amp; your hotel</h3>
            <p className="note">A UnionPay card from your home country works at most ATMs and some
            POS terminals. Hotels can often help with payments, or exchange cash for a digital
            payment.</p>
          </div>
        </div>
      </section>

      {/* Internet detail */}
      <section className="wrap" id="internet">
        <h2>Internet &amp; connectivity<span className="zh">上网</span></h2>
        <p className="intro">Three layers: data that works on landing, a VPN for blocked apps,
        and Chinese alternatives for everything else.</p>
        <div className="cols">
          <div className="panel">
            <h3>1. eSIM — data connection</h3>
            <ul>
              <li><b>Airalo</b> — ~$5–10/GB, easy app, good coverage. Code <b>JIAN8394</b> for $3 off.</li>
              <li><b>Nomad</b> — ~$4–8/GB, competitive prices.</li>
              <li><b>China Unicom</b> — ~$30/unlimited, official carrier
              (<a href="https://esim.cuniq.com/en" target="_blank" rel="noopener noreferrer">esim.cuniq.com</a>).</li>
            </ul>
            <div className="tip"><b>Pro tip:</b> a China Unicom eSIM works without a VPN because
            it is a Chinese carrier — the data is already &ldquo;inside&rdquo; the firewall.</div>
            <a className="guide-link" href="/internet/best-esim-for-china">Full eSIM comparison guide →</a>
          </div>
          <div className="panel seal-top">
            <h3>2. VPN — access blocked apps</h3>
            <p className="note">If you need Google, WhatsApp or Instagram, install a VPN
            <b> before</b> arriving.</p>
            <ul>
              <li><b>Recommended:</b> Astrill (most reliable, expensive), ExpressVPN (good but
              inconsistent), NordVPN (hit or miss), LetsVPN (cheap, works well).</li>
              <li><b>Don&rsquo;t rely on:</b> free VPNs, hotel Wi-Fi VPNs, or &ldquo;just use
              roaming&rdquo; (expensive and slow).</li>
            </ul>
          </div>
        </div>
        <h3 className="serif" style={{ fontSize: 22, marginTop: 44 }}>3. Chinese app alternatives</h3>
        <div className="table-scroll">
          <table className="board-table">
            <thead>
              <tr><th>Instead of</th><th>Use in China</th><th>Purpose</th></tr>
            </thead>
            <tbody>
              <tr><td>Google Maps</td><td>Apple Maps / Baidu Maps</td><td>Navigation</td></tr>
              <tr><td>Uber</td><td>Didi (has English)</td><td>Ride-hailing</td></tr>
              <tr><td>Yelp / TripAdvisor</td><td>Trip.com / Dianping</td><td>Restaurant reviews</td></tr>
              <tr><td>Booking.com</td><td>Trip.com / Agoda</td><td>Hotel booking</td></tr>
              <tr><td>WhatsApp</td><td>WeChat</td><td>Messaging (VPN needed for WhatsApp)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Transport detail */}
      <section className="wrap" id="transport">
        <h2>Getting around<span className="zh">交通</span></h2>
        <p className="intro">Didi for the city, metro for the budget, high-speed rail between
        cities. All three work in English if you set them up right.</p>
        <div className="cols">
          <div className="panel">
            <h3>Didi Chuxing<span className="zh">滴滴</span></h3>
            <p className="note">The Chinese Uber — English app, accepts international credit cards,
            available in 400+ cities.</p>
            <ol>
              <li>Download &ldquo;Didi&rdquo; (the international version)</li>
              <li>Sign up with your foreign phone number</li>
              <li>Add your credit card in Settings → Payment</li>
              <li>Enter your destination — English addresses work in major cities</li>
              <li>The driver may call; in-app chat has auto-translation</li>
            </ol>
            <div className="tip"><b>Tip:</b> show your hotel&rsquo;s Chinese address to the driver.
            Didi is cheaper than taxis in most cities.</div>
          </div>
          <div className="panel">
            <h3>Metro<span className="zh">地铁</span></h3>
            <p className="note">Beijing, Shanghai, Guangzhou and Shenzhen have excellent
            English-friendly metro systems.</p>
            <ul>
              <li><b>Tickets:</b> machines have English, or use an Alipay metro card</li>
              <li><b>Alipay metro:</b> Transport → Metro → get the QR code</li>
              <li><b>Navigation:</b> Apple Maps shows metro routes in English</li>
            </ul>
          </div>
        </div>
        <div className="cols">
          <div className="panel seal-top">
            <h3>High-speed train<span className="zh">高铁</span></h3>
            <p className="note">How to book in English, in order of ease:</p>
            <ol>
              <li><b>Trip.com app</b> (recommended) — English interface, foreign cards, small fee</li>
              <li><b>Railway 12306 app</b> — official, has English, no fee but buggy</li>
              <li><b>At the station</b> — bring your passport, expect queues, staff may not speak English</li>
            </ol>
            <a className="guide-link" href="/transport/high-speed-rail-booking">Full high-speed rail booking guide →</a>
          </div>
          <div className="panel">
            <h3>At the station</h3>
            <ul>
              <li>Arrive 45+ minutes early, passport in hand (required)</li>
              <li>No paper ticket needed — scan your passport at the gate</li>
              <li>Find your gate on the departure boards (English shown)</li>
              <li>Seat number is on your booking confirmation</li>
              <li>Book ahead during holidays; second class is comfortable and affordable</li>
              <li>Food cars on long trips, power outlets at most seats</li>
            </ul>
          </div>
        </div>
        <div className="table-scroll">
          <table className="board-table">
            <thead>
              <tr><th>Method</th><th>Best for</th><th>English support</th><th>Payment</th></tr>
            </thead>
            <tbody>
              <tr><td>Didi</td><td>City travel</td><td>Full app</td><td>Credit card</td></tr>
              <tr><td>Metro</td><td>Budget city travel</td><td>Signs in English</td><td>Alipay / cash</td></tr>
              <tr><td>High-speed rail</td><td>Inter-city</td><td>Trip.com</td><td>Credit card</td></tr>
              <tr><td>Taxi</td><td>When Didi is unavailable</td><td>Rarely</td><td>Cash / WeChat</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* New guides */}
      <section className="wrap">
        <h2>New guides<span className="zh">新指南</span></h2>
        <p className="intro">Practical pages for the parts of the trip that actually go
        wrong: apps, declined cards, transit rules, cash fallbacks, and routes worth the
        train ride.</p>
        <div className="cols">
          <div className="panel">
            <h3>Apps to install before you land</h3>
            <p className="note">Alipay, WeChat, Amap, DiDi, Trip.com, 12306 and offline
            translation — installed and verified at home, in the right order.</p>
            <a className="guide-link" href="/apps/china-travel-apps">The app checklist →</a>
          </div>
          <div className="panel seal-top">
            <h3>Alipay foreign card not working?</h3>
            <p className="note">The five causes of a decline, in the order to check them, plus
            the backups that keep your evening moving.</p>
            <a className="guide-link" href="/payment/alipay-foreign-card-not-working">Fixes in order →</a>
          </div>
        </div>
        <div className="cols">
          <div className="panel seal-top">
            <h3>240-hour visa-free transit</h3>
            <p className="note">57 countries, 65 ports, 10 days — and the third-country rule
            that decides whether your route qualifies.</p>
            <a className="guide-link" href="/visa/240-hour-visa-free-transit">Transit rules explained →</a>
          </div>
          <div className="panel">
            <h3>10-day first-trip itinerary</h3>
            <p className="note">Beijing, Xi&rsquo;an and Chengdu by high-speed rail, with the
            reservation windows that make or break the trip.</p>
            <a className="guide-link" href="/itinerary/10-day-china-itinerary">Plan the ten days →</a>
          </div>
        </div>
        <div className="cols">
          <div className="panel">
            <h3>DiDi and Amap for foreigners</h3>
            <p className="note">English ride-hailing with a foreign number and card, and the map
            that replaces Google Maps.</p>
            <a className="guide-link" href="/transport/didi-amap-foreigners">Rides and maps →</a>
          </div>
          <div className="panel seal-top">
            <h3>Paying without Alipay or WeChat Pay</h3>
            <p className="note">Cash rules, foreign-card ATMs and where international cards
            actually work.</p>
            <a className="guide-link" href="/payment/pay-in-china-without-alipay-wechat">The cash fallback →</a>
          </div>
        </div>
        <div className="cols">
          <div className="panel seal-top">
            <h3>Hainan visa-free entry</h3>
            <p className="note">81 countries, 30 days, Hainan only — and the Guangzhou transfer
            route from February 2027.</p>
            <a className="guide-link" href="/visa/hainan-visa-free-entry">Hainan rules →</a>
          </div>
          <div className="panel">
            <h3>Chongqing + Zhangjiajie route</h3>
            <p className="note">Neon mountain city to Avatar peaks in about two hours by train,
            over five days.</p>
            <a className="guide-link" href="/itinerary/chongqing-zhangjiajie-route">Plan the route →</a>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="board">
        <div className="board-inner">
          <h2>Have a great trip <span className="serif">一路平安</span></h2>
          <p className="sub">China is incredibly safe, efficient, and welcoming to foreigners.
          The challenges are surmountable — millions do it every year. Set up Alipay before you
          go, get your eSIM and VPN ready, and download Didi.</p>
          <p className="sub">Questions, suggestions, or found an error?{' '}
            <a href="mailto:feedback@thechinatravelguide.com">feedback@thechinatravelguide.com</a>
          </p>
          <p className="sub">Last updated: December 2026 | Made with ❤️ for travelers</p>
        </div>
      </section>
    </main>
  )
}
