import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How to Pay in China Without Alipay or WeChat Pay (2027)',
  description: 'Cash still works in China, and face-to-face businesses must accept RMB. ATMs with foreign cards, where international cards work, exchange counters, and the limits of going cash-only.',
  keywords: ['pay in China without Alipay', 'China cash foreigners', 'ATM China foreign card', 'RMB cash acceptance', 'international card China', 'currency exchange China'],
  openGraph: {
    title: 'How to Pay in China Without Alipay or WeChat Pay',
    description: 'The cash-and-card fallback plan: ATMs, exchange counters, where foreign cards work, and where they do not.',
    url: 'https://thechinatravelguide.com/payment/pay-in-china-without-alipay-wechat',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/payment/pay-in-china-without-alipay-wechat' },
}

export default function PayWithoutAppsPage() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '20ch' }}>
          How to pay in China without Alipay or WeChat Pay
        </h1>
        <p className="intro">
          You can get through a trip on cash and a foreign card — it is just slower.
          <strong> Since 1 February 2026, businesses that take payment face to face must accept
          RMB cash</strong> and keep reasonable change. ATMs withdraw yuan with foreign cards,
          and hotels and larger malls often take international cards directly. What cash cannot
          do is book trains, ride-hailing or attraction tickets inside apps, so treat this as
          the fallback plan, not the main one.
        </p>
        <div className="cols">
          <div className="panel">
            <h3>Carry this<span className="zh">现金</span></h3>
            <ul>
              <li>¥300–500 in small notes (¥10, ¥20, ¥50) for taxis, stalls and metro tickets.</li>
              <li>One foreign card that works at ATMs abroad, plus a second card as backup.</li>
              <li>Your passport: needed for currency exchange at bank counters.</li>
              <li>Hotel address in Chinese characters, screenshotted.</li>
            </ul>
          </div>
          <div className="panel seal-top">
            <h3>Still set up one wallet</h3>
            <p className="note">Even cash-first travellers hit app-only moments: DiDi, train
            tickets, some attraction reservations. One verified wallet removes most of them.</p>
            <a className="guide-link" href="/payment/how-to-setup-alipay">Alipay setup →</a>
            <br />
            <a className="guide-link" href="/payment/alipay-foreign-card-not-working">Card declined? Fixes →</a>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>Getting yuan</h2>
          <p className="sub">Two reliable routes. Airport exchange counters are the expensive third.</p>
          <div className="rows">
            <div className="row">
              <div className="when">Easiest</div>
              <h3>ATMs with a foreign card</h3>
              <p>Use a machine showing your card network logo (Visa, Mastercard, JCB, Amex or
              UnionPay); big-bank ATMs — Bank of China, ICBC, CCB — are the safest bet. Official
              guidance puts the usual single-withdrawal cap at ¥3,000 for foreign cards, and
              your own bank sets daily limits and fees on top. Choose to be charged in yuan, not
              your home currency, and read any surcharge prompt before confirming.</p>
            </div>
            <div className="row">
              <div className="when">Cheapest</div>
              <h3>Bank counter exchange</h3>
              <p>Branches with a currency-exchange sign change foreign banknotes into RMB; bring
              your passport. Authorised airport and hotel counters also exchange, usually at
              worse rates and with daily limits.</p>
            </div>
            <div className="row">
              <div className="when">Before you fly</div>
              <h3>Tell your bank</h3>
              <p>Enable overseas ATM withdrawals, check the PIN and daily limit, and set a travel
              notice so the first China withdrawal is not blocked as fraud. Keep the home SIM
              able to receive bank verification texts.
              <a href="/apps/china-travel-apps"> Pre-flight checks →</a></p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Where cash and cards work — and where they do not<span className="zh">场景</span></h2>
        <div className="table-scroll">
          <table className="board-table">
            <thead>
              <tr><th>Scenario</th><th>Cash</th><th>Foreign card</th><th>Note</th></tr>
            </thead>
            <tbody>
              <tr><td>Street food, small shops</td><td>Yes</td><td>Rarely</td><td>Small notes help; change can be scarce</td></tr>
              <tr><td>Restaurants</td><td>Yes</td><td>Sometimes</td><td>Chains and hotel restaurants more likely</td></tr>
              <tr><td>Hotels</td><td>Yes</td><td>Usually</td><td>International chains reliably; deposits may need a card</td></tr>
              <tr><td>Large malls, department stores</td><td>Yes</td><td>Often</td><td>Look for Visa / Mastercard logos at the till</td></tr>
              <tr><td>Metro and bus</td><td>Ticket machines</td><td>No</td><td>Single-journey tickets from machines; apps are faster</td></tr>
              <tr><td>Street taxis</td><td>Yes</td><td>No</td><td>Insist on the meter; DiDi itself is cashless</td></tr>
              <tr><td>Trains and flights</td><td>Station counters</td><td>Online via Trip.com</td><td>Booking ahead online beats queuing</td></tr>
              <tr><td>Attraction tickets</td><td>Often</td><td>Sometimes</td><td>Popular sights may require app reservation</td></tr>
            </tbody>
          </table>
        </div>
        <div className="cols">
          <div className="panel">
            <h3>If a shop refuses cash</h3>
            <p className="note">Face-to-face businesses should accept RMB under the 2026 rules;
            unattended and fully online services are the exception and must show an alternative.
            Stay polite, offer exact change, and note the time and place if you want to complain
            through the city hotline (12345 in most cities).</p>
          </div>
          <div className="panel seal-top">
            <h3>Border limits</h3>
            <p className="note">You may carry up to ¥20,000 in RMB cash across the border;
            foreign-currency cash worth US$5,000 or more must be declared. Leftover yuan can be
            changed back at bank counters with your passport, within limits.</p>
            <a className="guide-link" href="/payment/wechat-pay-foreigners">WeChat Pay as backup →</a>
          </div>
        </div>
        <p className="note">Sources: People&rsquo;s Bank of China RMB cash rules effective
        1 February 2026; Shanghai and Guangzhou official visitor payment guides; Bank of China
        ATM guidance — checked 1 January 2027. Fees and limits vary by bank.</p>
      </section>
    </main>
  )
}
