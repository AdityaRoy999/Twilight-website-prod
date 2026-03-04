import React from 'react';
import { Shield } from 'lucide-react';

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

export const PrivacyPolicy = () => {
  return (
    <div className="pt-32 pb-24 bg-midnight min-h-screen">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full bg-twilight/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8">
              <Shield size={12} className="text-white/70" />
              <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Legal</span>
            </div>
            <div className="flex items-center justify-center gap-4 mb-6">
              <img src="/twilight.png" alt="Twilight Garden" className="w-16 h-16 drop-shadow-[0_4px_16px_rgba(224,86,253,0.3)]" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white mb-4">Privacy Policy</h1>
            <p className="text-white/40 text-sm font-light">Last Updated: March 3, 2026</p>
          </div>

          <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl sm:rounded-[32px] p-5 sm:p-8 md:p-12">
            <P>Twilight Garden ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains in detail what information we collect, how we collect it, why we use it, who we share it with, and how we protect it when you use our mobile application, desktop application, and progressive web app (collectively, the "App"). By using the App, you consent to the practices described in this Privacy Policy.</P>

            <H2>1. Information We Collect</H2>

            <H3>1.1 Account & Profile Information</H3>
            <P>When you create an account, we collect:</P>
            <Table
              headers={['Data', 'Required', 'Purpose']}
              rows={[
                ['Email address', 'Yes', 'Account creation, login, password recovery'],
                ['Password', 'Yes (email signup)', 'Authentication (hashed, never stored in plaintext)'],
                ['Full name', 'Yes', 'Display name within the App'],
                ['Avatar photo', 'No', 'Profile picture (uploaded to our servers)'],
                ['Bio', 'No', 'Personal description shown on your profile'],
                ['Status text', 'No', 'A short status shown to your partner'],
                ['Partner nickname', 'No', 'Custom name for your linked partner'],
              ]}
            />
            <P>Authentication methods: You may sign up using email + password or Google OAuth. When using Google OAuth, we receive your name, email, and profile photo URL from Google.</P>

            <H3>1.2 Health & Cycle Data</H3>
            <P>The core purpose of the App is cycle tracking and wellness monitoring. We collect cycle settings (last period start date, average cycle length, average period length, irregular cycle flag) and daily health logs across the following categories:</P>
            <Table
              headers={['Category', 'Details']}
              rows={[
                ['Menstrual flow', 'Intensity level: spotting, light, medium, or heavy'],
                ['Moods', 'calm, happy, energetic, frisky, mood swings, anxious, sad, irritated'],
                ['Physical symptoms', 'Cramps, tender breasts, headache, acne, backache, fatigue, bloating, insomnia, nausea, dizziness, hot flashes, chills, pelvic pain, joint pain, sensory sensitivity'],
                ['Digestive symptoms', 'Bloating, cravings, nausea, gas, diarrhea, constipation, heartburn, indigestion, loss of appetite'],
                ['Energy level', 'High, medium, or low'],
                ['Sleep quality', 'Good, fair, or poor'],
                ['Sleep hours', 'Numeric value'],
                ['Free-text notes', 'Any personal notes you choose to enter'],
              ]}
            />

            <H3>1.3 Chat & Messaging Data</H3>
            <P>When you use the Love Notes chat feature, we process text messages, images, voice messages (audio recordings), GIFs selected from Giphy, and message metadata (timestamps, read/delivery status, reactions, starred/pinned status, reply references, forwarded flag). <strong className="text-white/80">Important:</strong> All text messages, images, and voice messages are end-to-end encrypted. GIF URLs from Giphy are not encrypted.</P>

            <H3>1.4 Couples & Partner Data</H3>
            <P>When you use Couples Mode, we collect pairing codes, partner roles (menstruator or supporter), love code for unlocking chat, sharing preferences, and Ghost Mode status.</P>

            <H3>1.5 Game Data</H3>
            <P>When you play interactive games with your partner, we store game type, current turn, player assignments, board/game state (moves, answers, scores), and winner/game status.</P>

            <H3>1.6 Device & Technical Information</H3>
            <Table
              headers={['Data', 'Purpose']}
              rows={[
                ['FCM push token', 'Delivering push notifications to your device'],
                ['Device type', 'Android, iOS, web, or desktop — to tailor notification delivery'],
                ['Device ID', 'Identifying which device holds which encryption key'],
                ['Device name', 'Displaying device name in multi-device management'],
                ['IP address', 'Logged by infrastructure providers (Supabase, Cloudflare) as part of standard web traffic'],
                ['Browser/OS user agent', 'Standard HTTP header collected by servers'],
              ]}
            />

            <H3>1.7 Notification Data</H3>
            <P>We store in-app notifications including notification type (reminder, period start prediction, insight, game invite, chat message, partner log update), notification message text, read/unread status, and associated metadata.</P>

            <H3>1.8 Encryption Key Material</H3>
            <P>For end-to-end encryption, we store your public key (ECDH P-256) in our database, associated with your user ID and device, and an encrypted backup of your private key (encrypted with your PIN via PBKDF2) if you choose to set up cloud backup. Your private key is stored only on your device in secure native storage and is never transmitted in plaintext.</P>

            <H3>1.9 Shared Insight Cards</H3>
            <P>When you share an insight card via a public link, we store the card content data, a unique share code, and an expiration date.</P>

            <H2>2. Device Permissions</H2>
            <Table
              headers={['Permission', 'Platform', 'Why We Need It']}
              rows={[
                ['Internet', 'All', 'Core functionality — connecting to our servers'],
                ['Camera', 'Android, Web', 'Taking profile photos and capturing images to send in chat'],
                ['Microphone', 'Android, Web', 'Recording voice messages and audio/video calls with your partner'],
                ['Push Notifications', 'Android 13+, Web, Desktop', 'Delivering reminders, partner messages, and alerts'],
                ['Read/Write Storage', 'Android (legacy)', 'Saving exported PDF health reports to your device'],
                ['Read Media', 'Android 13+', 'Selecting photos and media to send in chat'],
                ['Modify Audio Settings', 'Android', 'Configuring audio during voice/video calls'],
                ['Install Packages', 'Android', 'Installing in-app APK updates'],
              ]}
            />
            <P>You can revoke any permission at any time through your device settings. Some features will not function without their required permissions.</P>

            <H2>3. How We Use Your Information</H2>
            <Table
              headers={['Purpose', 'Data Used']}
              rows={[
                ['Account management', 'Email, name, password, avatar'],
                ['Cycle tracking & predictions', 'Period dates, cycle length, period length'],
                ['Daily health insights', 'Flow, moods, symptoms, sleep, energy'],
                ['AI-generated wellness tips', 'Current cycle phase, moods, symptoms, sleep quality, energy level, summarized recent logs (up to 15 days)'],
                ['AI empathy alerts for partner', 'Your cycle phase, moods, symptoms, sleep, energy (framed as partner context)'],
                ['Push notifications', 'FCM token, device type, notification content'],
                ['Partner data sharing', 'Cycle settings, daily logs, and profile visible to your linked partner'],
                ['End-to-end encrypted chat', 'Messages, images, voice notes between partners'],
                ['Audio/video calls', 'Peer-to-peer WebRTC streams between partners (not recorded)'],
                ['PDF health report export', 'Profile info, cycle settings, all daily logs compiled into a downloadable PDF'],
              ]}
            />

            <H2>4. Third-Party Services & Data Sharing</H2>

            <H3>4.1 Supabase (Backend Infrastructure)</H3>
            <P>All account data, health logs, encrypted messages, files, and push tokens are stored and processed via Supabase (database, authentication, file storage, real-time subscriptions, and serverless edge functions). Region: Asia Pacific (ap-south-1).</P>

            <H3>4.2 Cloudflare (Network Proxy)</H3>
            <P>All traffic between the App and our backend is routed through a Cloudflare Worker. This means all API requests, responses, IP addresses, and request headers pass through Cloudflare's infrastructure.</P>

            <H3>4.3 Google Firebase / FCM (Push Notifications)</H3>
            <P>Firebase Cloud Messaging delivers push notifications to your device. Data processed includes your FCM device token and notification payload (title, body, notification type).</P>

            <H3>4.4 Google Gemini AI (AI Insights)</H3>
            <P>Generates wellness tips, empathy alerts, love note suggestions, and gift recommendations. Data sent to Gemini includes cycle phase, cycle day, moods, symptoms, sleep quality, energy level, and summarized recent health logs. Your name, email address, or any other personally identifiable information is <strong className="text-white/80">never</strong> sent. All requests are made server-side via a Supabase Edge Function.</P>

            <H3>4.5 Giphy (GIF Search & Display)</H3>
            <P>Provides GIF search and trending GIF feeds in the chat. Your search queries and IP address are shared directly with Giphy. Content is filtered to PG-13.</P>

            <H3>4.6 TURN/STUN Servers (Audio/Video Calls)</H3>
            <P>ExpressTurn (primary), Metered OpenRelay (fallback), and Google STUN facilitate peer-to-peer WebRTC calls. Call audio and video are <strong className="text-white/80">not recorded or stored</strong> by us or the relay providers. Streams exist only for the duration of the call.</P>

            <H3>4.7 Serper API (Product Search)</H3>
            <P>Used for AI-powered product/gift search recommendations. Search queries generated from partner wellness context are processed by Serper.</P>

            <H3>4.8 Other Sharing</H3>
            <UL>
              <LI><strong className="text-white/80">Partner sharing:</strong> If you enable Couples Mode, your cycle data, daily logs, and profile are visible to your linked partner. You can disable data sharing at any time using Ghost Mode.</LI>
              <LI><strong className="text-white/80">Shared insight cards:</strong> Anyone with the link can view shared insight cards until they expire.</LI>
              <LI><strong className="text-white/80">Legal requirements:</strong> We may disclose information if required by law, legal process, or to protect the rights, property, or safety of our users or the public.</LI>
            </UL>
            <p className="font-medium text-white/70 text-sm leading-relaxed mb-4">We do not sell your personal data to any third party.</p>

            <H2>5. End-to-End Encryption</H2>
            <P>All chat text messages, images, and voice messages between partners are end-to-end encrypted using ECDH P-256 key exchange. Your private key never leaves your device in plaintext. We cannot read your encrypted messages, even if compelled by law. We cannot recover encrypted data if you lose your private key without a PIN backup.</P>

            <H2>6. Data Retention</H2>
            <P>We retain your data for as long as your account is active. You may delete your account at any time, which will permanently remove your profile and health data from our servers. Encrypted messages may persist briefly in backup systems before permanent deletion.</P>

            <H2>7. Children's Privacy</H2>
            <P>The App is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have inadvertently collected such information, please contact us immediately.</P>

            <H2>8. Your Rights</H2>
            <UL>
              <LI><strong className="text-white/80">Access:</strong> You may request a copy of the personal data we hold about you.</LI>
              <LI><strong className="text-white/80">Correction:</strong> You may update your profile information directly in the App.</LI>
              <LI><strong className="text-white/80">Deletion:</strong> You may delete your account and all associated data at any time.</LI>
              <LI><strong className="text-white/80">Portability:</strong> You may export a PDF report of your cycle and health data from within the App.</LI>
              <LI><strong className="text-white/80">Withdrawal of consent:</strong> You may disable partner data sharing at any time using Ghost Mode or by unlinking your partner.</LI>
            </UL>

            <H2>9. Contact Us</H2>
            <P>If you have any questions about this Privacy Policy or our data practices, please contact us:</P>
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 space-y-2">
              <a href="mailto:twilightgarden6@gmail.com" className="flex items-center gap-2 text-orchid/80 hover:text-orchid text-sm transition-colors duration-300">twilightgarden6@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
