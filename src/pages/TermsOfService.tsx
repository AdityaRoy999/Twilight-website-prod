import React from 'react';
import { FileText } from 'lucide-react';

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl md:text-3xl font-display font-bold text-white mt-14 mb-5 tracking-tight border-b border-white/[0.06] pb-4">{children}</h2>
);
const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg font-semibold text-white/90 mt-8 mb-3">{children}</h3>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-white/55 text-sm leading-relaxed mb-4 font-light">{children}</p>
);
const UL = ({ children }: { children: React.ReactNode }) => (
  <ul className="list-none space-y-2 mb-4">{children}</ul>
);
const LI = ({ children }: { children: React.ReactNode }) => (
  <li className="flex gap-2.5 text-white/55 text-sm font-light leading-relaxed">
    <span className="text-orchid/60 mt-0.5 shrink-0">·</span>{children}
  </li>
);
const Table = ({ headers, rows }: { headers: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto mb-6 rounded-xl border border-white/[0.06] -mx-2 sm:mx-0">
    <table className="w-full text-sm min-w-[400px]">
      <thead>
        <tr className="border-b border-white/[0.06] bg-white/[0.03]">
          {headers.map(h => <th key={h} className="text-left px-3 py-2.5 sm:px-4 sm:py-3 text-white/70 font-semibold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-white/[0.04] last:border-0">
            {row.map((cell, j) => <td key={j} className="px-3 py-2.5 sm:px-4 sm:py-3 text-white/50 font-light leading-relaxed text-xs sm:text-sm">{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const TermsOfService = () => {
  return (
    <div className="pt-32 pb-24 bg-midnight min-h-screen">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full bg-orchid/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8">
              <FileText size={12} className="text-white/70" />
              <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Legal</span>
            </div>
            <div className="flex items-center justify-center gap-4 mb-6">
              <img src="/twilight.png" alt="Twilight Garden" className="w-16 h-16 drop-shadow-[0_4px_16px_rgba(224,86,253,0.3)]" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white mb-4">Terms of Service</h1>
            <p className="text-white/40 text-sm font-light">Last Updated: March 3, 2026</p>
          </div>

          <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl sm:rounded-[32px] p-5 sm:p-8 md:p-12">
            <P>Welcome to Twilight Garden ("we," "our," or "us"). By using our mobile application, desktop application, progressive web app, and related services (collectively, the "App"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the App.</P>

            <H2>1. Description of Service</H2>
            <P>Twilight Garden is a cycle tracking and wellness application designed for individuals and couples. The App provides the following features:</P>

            <H3>Core Features</H3>
            <UL>
              <LI><strong className="text-white/80">Period & cycle tracking</strong> — Log menstrual flow, predict upcoming periods, and track cycle history</LI>
              <LI><strong className="text-white/80">Daily health logging</strong> — Record moods, physical symptoms, digestive symptoms, energy levels, sleep quality, and personal notes</LI>
              <LI><strong className="text-white/80">Cycle predictions</strong> — Automated predictions for period start, fertile window, and ovulation based on your logged data</LI>
              <LI><strong className="text-white/80">Calendar view</strong> — Visual calendar with cycle phase indicators and logged data</LI>
            </UL>

            <H3>Partner Features (Couples Mode)</H3>
            <UL>
              <LI><strong className="text-white/80">Partner pairing</strong> — Link your account with a partner using a pairing code</LI>
              <LI><strong className="text-white/80">Shared cycle insights</strong> — Your partner can view your cycle data and daily logs (with your consent)</LI>
              <LI><strong className="text-white/80">Love Notes</strong> — End-to-end encrypted chat with text, images, voice messages, and GIFs</LI>
              <LI><strong className="text-white/80">Audio & video calls</strong> — Peer-to-peer WebRTC calling between partners</LI>
              <LI><strong className="text-white/80">Interactive games</strong> — 19 couple games including trivia, word games, and classic board games</LI>
              <LI><strong className="text-white/80">Ghost Mode</strong> — Temporarily hide your cycle data from your partner while maintaining chat access</LI>
            </UL>

            <H3>AI-Powered Features</H3>
            <UL>
              <LI><strong className="text-white/80">Wellness tips</strong> — AI-generated health and wellness suggestions based on your cycle phase and symptoms</LI>
              <LI><strong className="text-white/80">Empathy alerts</strong> — AI-generated guidance for partners to better support their menstruating partner</LI>
              <LI><strong className="text-white/80">Love note suggestions</strong> — AI-generated romantic messages</LI>
              <LI><strong className="text-white/80">Gift recommendations</strong> — AI-suggested products based on your partner's current wellness needs</LI>
            </UL>

            <H3>Additional Features</H3>
            <UL>
              <LI>Push notifications & configurable daily logging reminders and period predictions</LI>
              <LI>PDF health reports — Export your cycle and health data as a downloadable PDF</LI>
              <LI>Shared insight cards — Generate shareable wellness insight cards with expiring links</LI>
              <LI>Multi-device support — Android, desktop (Windows/macOS/Linux), and web browsers</LI>
              <LI>End-to-end encryption — Military-grade encryption for chat messages, media, and health data payloads</LI>
              <LI>Home screen widgets — Android widgets for quick access to partner status and quick actions</LI>
            </UL>

            <H2>2. No Medical Advice</H2>
            <P><strong className="text-white/80">The App is not a medical device and is for informational and wellness purposes only.</strong></P>
            <UL>
              <LI>The content provided by the App, including AI-generated wellness suggestions, cycle predictions, symptom tracking, and insights, does not constitute medical advice, diagnosis, or treatment.</LI>
              <LI>Cycle predictions (period start, fertile window, ovulation) are estimates based on your logged data and averages. They are <strong className="text-white/80">not</strong> reliable for contraception or fertility planning.</LI>
              <LI>AI-generated content may occasionally be inaccurate, incomplete, or not applicable to your specific health situation.</LI>
              <LI>Always seek the advice of a qualified healthcare provider with any questions regarding a medical condition, before starting any treatment, or if you experience concerning symptoms.</LI>
            </UL>

            <H2>3. User Accounts</H2>
            <H3>Account Creation</H3>
            <UL>
              <LI>You must provide accurate and complete information when creating an account.</LI>
              <LI>You may create an account using email + password or Google OAuth.</LI>
              <LI>You must be at least 13 years old to create an account.</LI>
            </UL>
            <H3>Account Security</H3>
            <UL>
              <LI>You are responsible for maintaining the confidentiality of your account credentials.</LI>
              <LI>You are responsible for all activities that occur under your account.</LI>
              <LI>You must notify us immediately at <a href="mailto:twilightgarden6@gmail.com" className="text-orchid/80 hover:text-orchid transition-colors">twilightgarden6@gmail.com</a> of any unauthorized use of your account.</LI>
              <LI>We recommend setting up a PIN-encrypted cloud backup for your encryption keys to prevent data loss.</LI>
            </UL>
            <H3>Account Roles</H3>
            <UL>
              <LI><strong className="text-white/80">User</strong> — Standard account with full access to personal features</LI>
              <LI><strong className="text-white/80">Partner</strong> — A user who joined via a partner's invitation</LI>
              <LI><strong className="text-white/80">Admin</strong> — App administrator with access to user management tools</LI>
            </UL>

            <H2>4. Partner Sharing (Couples Mode)</H2>
            <H3>Pairing</H3>
            <P>You may link your account with one partner at a time using a 6-character pairing code. Both parties must explicitly initiate or accept the pairing. Partners are assigned roles: "menstruator" or "supporter."</P>
            <H3>What Is Shared</H3>
            <P>By enabling Couples Mode, you explicitly consent to sharing with your linked partner: your profile information, cycle settings, daily health logs (flow, moods, symptoms, energy, sleep, notes), end-to-end encrypted chat messages and media, and game session data.</P>
            <H3>Your Controls</H3>
            <UL>
              <LI><strong className="text-white/80">Ghost Mode:</strong> You can disable cycle and health data sharing at any time. Chat messaging continues to function.</LI>
              <LI><strong className="text-white/80">Unlinking:</strong> You can unlink from your partner at any time. This revokes all shared data access.</LI>
              <LI><strong className="text-white/80">Love Lock:</strong> The chat feature requires both partners to exchange a love code before messages can be sent.</LI>
            </UL>

            <H2>5. End-to-End Encryption</H2>
            <H3>What Is Encrypted</H3>
            <UL>
              <LI>All chat text messages, images, and voice messages between partners</LI>
              <LI>Daily health log payloads and cycle settings payloads</LI>
            </UL>
            <H3>Your Responsibilities</H3>
            <UL>
              <LI>Your private encryption key is stored only on your device. If you lose access to your device without having set up a PIN backup, your encrypted message history cannot be recovered.</LI>
              <LI>Setting up a PIN-encrypted cloud backup is strongly recommended.</LI>
              <LI>The 60-digit security verification code allows you and your partner to verify no one is intercepting your communications.</LI>
            </UL>
            <H3>Our Limitations</H3>
            <UL>
              <LI>We cannot read your end-to-end encrypted messages, even if compelled by law.</LI>
              <LI>We cannot recover encrypted data if you lose your private key and have no PIN backup.</LI>
            </UL>

            <H2>6. Use of AI Features</H2>
            <P>Our App utilizes Google Gemini AI to generate insights based on your logged data. By using AI-powered features, you acknowledge that:</P>
            <UL>
              <LI>AI-generated text (wellness tips, empathy alerts, love notes, gift suggestions) may occasionally be inaccurate, misleading, or inappropriate.</LI>
              <LI>Your logged symptoms, moods, cycle phase, sleep quality, and energy data may be processed by Google's Gemini AI. Your name, email, or other personally identifiable information is <strong className="text-white/80">never</strong> sent to the AI service.</LI>
              <LI>AI requests are processed server-side through our edge functions — the App does not connect to Google AI directly.</LI>
              <LI>AI-generated content should not be treated as medical, psychological, or professional advice.</LI>
            </UL>

            <H2>7. Audio & Video Calls</H2>
            <UL>
              <LI>Audio and video calls between partners use peer-to-peer WebRTC technology.</LI>
              <LI>Call streams may be relayed through third-party TURN servers when a direct connection is not possible.</LI>
              <LI>We do <strong className="text-white/80">not</strong> record, store, or monitor call audio or video content.</LI>
            </UL>

            <H2>8. Interactive Games</H2>
            <UL>
              <LI>The App includes 19 interactive games designed for coupled partners.</LI>
              <LI>Game sessions and state are stored on our servers and synced in real time.</LI>
              <LI>Game content is provided for entertainment purposes only.</LI>
              <LI>Some games contain content intended for adult audiences (e.g., Truth or Dare, Would You Rather).</LI>
            </UL>

            <H2>9. User Content & Conduct</H2>
            <H3>Your Content</H3>
            <P>You retain ownership of all content you create (messages, photos, voice recordings, daily logs, notes). By uploading content, you grant us a limited license to store, transmit, and display it as necessary to provide the App's features.</P>
            <H3>Prohibited Conduct</H3>
            <P>You agree not to:</P>
            <UL>
              <LI>Use the App for any illegal purpose or in violation of any applicable law</LI>
              <LI>Attempt to gain unauthorized access to our systems, other users' accounts, or other users' data</LI>
              <LI>Upload malicious content, malware, or files designed to compromise security</LI>
              <LI>Impersonate another person or create fraudulent accounts</LI>
              <LI>Use the App to harass, stalk, or harm another individual</LI>
              <LI>Attempt to reverse engineer, decompile, or extract source code from the App</LI>
              <LI>Circumvent, disable, or interfere with security features including encryption</LI>
              <LI>Use automated tools (bots, scrapers) to access the App</LI>
            </UL>

            <H2>10. Push Notifications & Reminders</H2>
            <P>The App sends push notifications for new messages, game invitations, period predictions, daily reminders, and partner activity. You can control notification preferences within the App settings or disable push notifications entirely at the device OS level.</P>

            <H2>11. Data Export & Portability</H2>
            <P>You can export a PDF report containing your profile information, cycle settings, and complete daily log history. Exported reports are generated locally on your device and are not transmitted to our servers.</P>

            <H2>12. Third-Party Services</H2>
            <P>The App relies on the following third-party services:</P>
            <Table
              headers={['Service', 'Purpose']}
              rows={[
                ['Supabase', 'Database, authentication, file storage, real-time features, edge functions'],
                ['Cloudflare', 'Network proxy and content delivery'],
                ['Google Firebase/FCM', 'Push notification delivery'],
                ['Google Gemini AI', 'AI-generated wellness insights and suggestions'],
                ['Giphy', 'GIF search and display in chat'],
                ['ExpressTurn / Metered', 'TURN/STUN servers for WebRTC call relay'],
                ['Serper', 'Web search for product recommendations'],
              ]}
            />

            <H2>13. Intellectual Property</H2>
            <P>The App, including its design, code, graphics, and content, is owned by Twilight Garden and protected by intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of our App without written permission. You may not reverse engineer or attempt to extract source code from the App.</P>

            <H2>14. Disclaimers & Limitation of Liability</H2>
            <P>The App is provided "as is" without warranties of any kind. We do not guarantee uninterrupted or error-free service. To the maximum extent permitted by law, Twilight Garden shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the App.</P>

            <H2>15. Changes to These Terms</H2>
            <P>We may update these Terms from time to time. If we make material changes, we will notify you via the App or email. Your continued use of the App after the effective date of the revised Terms constitutes your acceptance of those changes.</P>

            <H2>16. Contact Us</H2>
            <P>If you have questions about these Terms, please contact us:</P>
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 space-y-2">
              <a href="mailto:twilightgarden6@gmail.com" className="flex items-center gap-2 text-orchid/80 hover:text-orchid text-sm transition-colors duration-300">twilightgarden6@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
