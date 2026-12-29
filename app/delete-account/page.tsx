import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, CONTACT_EMAIL, pageMeta } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Delete your Gloww account',
  description: 'How to delete your Gloww account and data, in the app or by email, and what is removed.',
  path: '/delete-account',
})

// Google Play requires a public web page that explains account deletion,
// for people who no longer have the app installed.
export default function DeleteAccountPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumb('Delete your account', '/delete-account') }} />
      <Navbar />
      <main className="prose-page">
        <div className="wrap-tight" style={{ maxWidth: 820 }}>
          <div className="eyebrow" style={{ marginBottom: 16 }}><span className="dot" />Account</div>
          <h1>Delete your Gloww account</h1>

          <h2>In the app</h2>
          <ol>
            <li>Open Gloww and sign in.</li>
            <li>Go to <b>Profile</b>.</li>
            <li>Tap <b>Delete Account</b> and confirm.</li>
          </ol>
          <p>Your account is deleted straight away.</p>

          <h2>Without the app</h2>
          <p>
            Email <a href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20Gloww%20account`}>{CONTACT_EMAIL}</a> from
            any address with the subject &ldquo;Delete my Gloww account&rdquo; and the phone number you sign in with. We may
            ask you to confirm the request is yours, then delete the account within 30 days.
          </p>

          <h2>What is deleted</h2>
          <ul>
            <li>Your name, phone number, email and profile photo</li>
            <li>All skin scan photos and their results</li>
            <li>Saved looks, favourite Artists and notification settings</li>
            <li>For Artists: documents, portfolio photos, services and payout details</li>
          </ul>

          <h2>What we keep, and for how long</h2>
          <p>
            A minimal record of past bookings and payments, only where the law or resolving a dispute requires it, and
            only for as long as that requirement lasts. Nothing else is kept.
          </p>

          <h2>Delete only some data</h2>
          <p>
            You can delete single skin scans in <b>My Space</b>, and turn off &ldquo;Help improve Gloww&rsquo;s skin
            analysis&rdquo; at any time, without deleting your account.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
