import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Alipay Foreign Card Not Working? Fixes in Order (2027)',
  description: 'Alipay declined your foreign card in China? Work through the causes in order: bank fraud block, missing SMS code, passport verification, personal QR codes, limits and the 3% fee.',
  keywords: ['Alipay not working', 'Alipay foreign card declined', 'Alipay card not accepted', 'Alipay verification failed', 'pay in China foreigner', 'WeChat Pay backup'],
  openGraph: {
    title: 'Alipay Foreign Card Not Working? Fixes in Order',
    description: 'Most declines are your bank, your name, or the QR code — not Alipay. Here is the order to check them in.',
    url: 'https://thechinatravelguide.com/payment/alipay-foreign-card-not-working',
    type: 'website',
  },
  alternates: { canonical: 'https://thechinatravelguide.com/payment/alipay-foreign-card-not-working' },
}

export default function AlipayNotWorkingPage() {
  return (
    <main>
      <section className="wrap">
        <p className="intro"><a href="/">← China Travel Guide</a> · Updated 1 January 2027</p>
        <h1 className="serif" style={{ fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.15, maxWidth: '18ch' }}>
          Alipay foreign card not working?
        </h1>
        <p className="intro">
          Do not keep retrying the same scan — repeated failures can trigger a risk-control lock.
          Most foreign-card declines come from five causes, and they are worth checking in this
          order: <strong>your home bank blocked it, a verification code never arrived, passport
          verification is incomplete, the QR code is a personal one, or you hit a limit.</strong>
        </p>
        <div className="cols">
          <div className="panel">
            <h3>At the till, right now</h3>
            <ol>
              <li>Open your banking app. Approve the fraud alert or switch on international spending, then try once more.</li>
              <li>Ask the cashier to scan <b>your</b> payment code instead of you scanning theirs.</li>
              <li>Switch to WeChat Pay if you set it up.</li>
              <li>Pay cash, or tap your physical card if there is a terminal.</li>
            </ol>
            <div className="tip"><b>One retry after a fix, not five retries without one.</b>
            Rapid failed attempts look like fraud to both Alipay and your bank.</div>
          </div>
          <div className="panel seal-top">
            <h3>The rules behind the errors</h3>
            <ul>
              <li>Payments of <b>¥200 or less</b>: no Alipay service fee.</li>
              <li>Payments <b>above ¥200</b>: 3% fee on the full amount, shown before you confirm.</li>
              <li>Official ceilings for verified foreign cards: up to <b>US$5,000 per payment</b> and <b>US$50,000 per year</b>. Your account may show lower limits until verification is complete — the number in your app governs.</li>
              <li>A linked foreign card pays <b>merchants</b>. Personal transfers and red packets are blocked.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="board">
        <div className="board-inner">
          <h2>The five causes, in the order to check</h2>
          <p className="sub">Start at the top. The first two explain most declines, and neither
          is fixed inside Alipay.</p>
          <div className="rows">
            <div className="row">
              <div className="when">1 · Most likely</div>
              <h3>Your bank blocked the charge</h3>
              <p>A first QR payment in China looks exactly like card fraud to a home bank. Check
              the banking app for a declined-transaction alert, approve it, enable international
              or online spending, and set a travel notice for China. Then retry once. If the card
              still refuses, link a second card from a different network — Visa plus Mastercard
              covers most cases.</p>
            </div>
            <div className="row">
              <div className="when">2</div>
              <h3>The verification code never arrived</h3>
              <p>Card linking and some payments need a bank code by SMS or in-app approval. A
              data-only travel eSIM cannot receive SMS. Keep your home SIM switched on for texts
              with data roaming off, or switch your bank to push-approval in its app before you
              travel.</p>
            </div>
            <div className="row">
              <div className="when">3</div>
              <h3>Passport verification incomplete or mismatched</h3>
              <p>The name in Alipay must match your passport, and the cardholder name should match
              both. Retake the passport photo flat, without glare on the laminated page, and type
              your name exactly as printed — including middle names. Finish verification at home;
              an unverified account meets low limits at the worst moment.
              <a href="/payment/how-to-setup-alipay"> Setup guide →</a></p>
            </div>
            <div className="row">
              <div className="when">4</div>
              <h3>It is a personal QR code</h3>
              <p>Foreign cards can only pay registered merchant codes. A small vendor showing a
              personal collection code will fail every time, however healthy your card is. Ask
              them to scan your payment code instead — a scanned checkout routes as a merchant
              transaction — or pay with WeChat Pay or cash.</p>
            </div>
            <div className="row">
              <div className="when">5</div>
              <h3>Limits, card type, or a locked account</h3>
              <p>Check the limit shown on your linked card in the app, and whether the card is an
              international Visa, Mastercard, Amex, JCB, Discover or Diners Club enabled for
              online spending; domestic-only debit and some prepaid cards will not link. If the
              account itself is restricted, stop retrying, turn off any VPN while paying, and
              appeal through in-app customer service with your passport ready.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Your backups, ranked<span className="zh">兜底</span></h2>
        <p className="intro">Set up at least two ways to pay before departure. One declined card
        should be an inconvenience, not a stranded evening.</p>
        <div className="table-scroll">
          <table className="board-table">
            <thead>
              <tr><th>Backup</th><th>When it saves you</th><th>Set up</th></tr>
            </thead>
            <tbody>
              <tr><td><b>WeChat Pay</b></td><td>Alipay declines or the merchant prefers WeChat</td><td>At home, with passport verification</td></tr>
              <tr><td><b>Second foreign card</b></td><td>One bank blocks China spending outright</td><td>Link both cards to both wallets</td></tr>
              <tr><td><b>Cash (CNY)</b></td><td>Personal QR codes, tiny vendors, dead phone battery</td><td>Withdraw from a major-bank ATM; carry small notes</td></tr>
              <tr><td><b>Physical card</b></td><td>Hotels, malls and chains with card terminals</td><td>Also avoids the 3% fee on large bills</td></tr>
            </tbody>
          </table>
        </div>
        <div className="cols">
          <div className="panel">
            <h3>About that 3% fee</h3>
            <p className="note">It is not an error. Above ¥200, Alipay charges 3% of the whole
            payment for foreign cards, on top of any currency fee from your own bank. For a large
            hotel bill, tapping the physical card at the desk is usually cheaper. Do not split a
            bill into repeated ¥200 payments to dodge it — that pattern invites a risk lock.</p>
          </div>
          <div className="panel seal-top">
            <h3>Still stuck?</h3>
            <p className="note">Screenshot the exact error message before closing it; the wording
            tells support which of the five causes it is. Alipay in-app customer service can
            review a restricted account against your passport.</p>
            <a className="guide-link" href="/payment/wechat-pay-foreigners">Set up the WeChat Pay backup →</a>
            <br />
            <a className="guide-link" href="/apps/china-travel-apps">Apps to verify before landing →</a>
          </div>
        </div>
      </section>
    </main>
  )
}
