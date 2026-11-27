# Secret Santa: setup guide

About 15 minutes, all free. You'll need a Google account (for Firebase).

What's in this folder:
- `index.html`: the website
- `config.js`: your settings (the only file you edit)
- `firestore.rules`: database security rules you paste into Firebase
- `music/`: the two background tracks (played in random order)
- `SETUP.md`: this guide

---

## 0. Try it first (optional, 1 minute)

Double-click `index.html` to open it in Chrome. A yellow "Demo mode" bar appears.
Everything works, but it's saved only in that browser, so it's just for seeing how it looks.
Go to the organizer page from the link at the bottom of the login screen.

---

## 1. Create the database (Firebase, about 7 minutes)

1. Go to https://console.firebase.google.com and click **Create a project**.
   Name it something like `secret-santa`. You can switch off Google Analytics.
2. In the left menu open **Build → Firestore Database** and click **Create database**.
   - Location: pick one near you (for India, `asia-south1 (Mumbai)`).
   - Choose **Start in production mode**, then **Create**.
3. Open the **Rules** tab. Delete what's there, paste the whole contents of
   `firestore.rules`, and click **Publish**.
4. Click the gear icon (top left) → **Project settings**. Under **Your apps**, click the
   web icon `</>`. Give it any nickname, leave "Firebase Hosting" unticked, and click **Register app**.
5. You'll see a block called `firebaseConfig`. Copy each value into the matching line of
   `config.js` (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId).
   These values are safe to have in a website; the rules from step 3 protect the data.

The free "Spark" plan is more than enough. You don't need to add a card.

---

## 2. Put the website online (Netlify, about 3 minutes)

1. Go to https://app.netlify.com/drop
2. Drag the whole `secret-santa` folder onto the page. You get a link ending in `.netlify.app`.
3. **Sign up (free) and claim the site.** Unclaimed sites are deleted within an hour.
4. Changed `config.js` later? Open your site in Netlify → **Deploys**, and drag the folder
   onto the box at the bottom to update it.

---

## 3. (Optional) Automatic invite emails with EmailJS (about 5 minutes)

Without this, the site opens a ready-made email in your own mail app for each person, and you
press Send. That works fine, but each email shows that person's code, so you could see it.

With EmailJS, the site emails everyone itself and **you never see anyone's code**.
The free plan allows 200 emails a month.

1. Sign up at https://www.emailjs.com
2. **Email Services → Add New Service →** Gmail (or your provider), and connect your account.
   Copy the **Service ID**.
3. **Email Templates → Create New Template.** Set:
   - **To Email:** `{{to_email}}`
   - **Subject:** `{{event_name}}: your Secret Santa invite`
   - **Content:** `{{message}}`
   Save it and copy the **Template ID**.
4. **Account → General:** copy your **Public Key**.
5. Put the three values into the `emailjs` part of `config.js`, then update the site (step 2.4).

---

## 4. Organizer sign-in (Firebase Authentication, about 5 minutes)

Organizers sign in with Google or an emailed link, and their groups are saved to their account,
so they show up on any phone or laptop. Players never sign in; they just use their codes.

1. In the Firebase console, open **Build → Authentication** and click **Get started**.
2. **Sign-in method** tab:
   - Click **Google → Enable**, pick your email as the support email, and **Save**.
   - Click **Email/Password → Enable**, then also switch on **Email link (passwordless sign-in)**,
     and **Save**.
3. **Settings** tab → **Authorized domains → Add domain**, and add your website's address without
   `https://`, for example `secret-santa-abc.vercel.app`. (Add every address you use, including a
   custom domain if you have one.)
4. Open **Firestore Database → Rules**, replace everything with the contents of `firestore.rules`,
   and click **Publish**. The new rules let each organizer read only their own groups, and only
   signed-in organizers can create new groups.

The sign-in emails come from `noreply@YOUR-PROJECT.firebaseapp.com`. You can change the sender
name and wording under **Authentication → Templates**. If one lands in Spam, mark it "Not spam".

Groups you made before sign-in existed move into your account automatically the first time you
sign in from that same browser.

---

## 5. Run your Secret Santa

1. Open `https://YOUR-SITE/#organize` and sign in.
2. Press **+ New group**. Fill in the name, budget, date, and everyone with their emails (include yourself).
3. Press **Create invites**, then send each invite. All your groups are listed on the organizer
   page; press **Open** on any of them to see who's been sent an invite or to resend one.
4. Everyone clicks the link in their email (or opens the site and types their code), presses
   **Draw!**, enjoys the Santas, and sees their person.
5. From then on, each person can:
   - add, edit or remove wishes on **My wishlist** (only their Secret Santa can see it)
   - see their person's wishlist as it changes
   - chat with their person, who sees them only as "Secret Santa"
   - chat with their own Secret Santa without knowing who it is

---

## Background music

The two tracks in `music/` play in a random order every time someone opens or refreshes the site,
then keep looping. Browsers don't allow sound until the visitor's first tap or click, so the music
starts the moment they touch the page (or press the **Play music** button). It goes quiet during the
Draw show so the Ho ho ho can be heard. The button at the bottom right turns it off, and the site
remembers that choice.

To swap a track, replace the file in `music/` with one of the same name, or change the file names in
the `TRACKS` line of `index.html`.

## How the secrecy works

- The pairs are locked in when you press Create invites. Nobody sees the full list, including you.
- Everything saved online (names, pairs, wishlists, messages) is scrambled with keys that live
  only inside each person's private code. Someone looking straight at the database sees gibberish.
- The database rules also stop anyone from browsing or listing records.
- Each code is a login, so tell everyone to keep theirs private.
- Your organizer page keeps the invites in your browser, so you can resend later from the same device.
