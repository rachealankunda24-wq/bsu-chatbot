# BSU Campus Assistant Chatbot

A standalone AI-powered chatbot for Ball State University students to find campus services, locations, hours, and website links. Built as a static site — no server required.

---

## 🚀 Deploy to GitHub Pages (Free Hosting)

### Step 1 — Create a GitHub account
Go to [github.com](https://github.com) and sign up for a free account if you don't have one.

### Step 2 — Create a new repository
1. Click the **+** button in the top right → **New repository**
2. Name it: `bsu-chatbot` (or anything you like)
3. Set it to **Public**
4. Check **"Add a README file"**
5. Click **Create repository**

### Step 3 — Upload the files
1. In your new repository, click **Add file → Upload files**
2. Upload all four files:
   - `index.html`
   - `style.css`
   - `app.js`
   - `services.js`
3. Click **Commit changes**

### Step 4 — Enable GitHub Pages
1. Go to your repository's **Settings** tab
2. In the left sidebar, click **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Under **Branch**, select `main` and `/ (root)`, then click **Save**
5. Wait 1–2 minutes, then your site will be live at:
   `https://YOUR-USERNAME.github.io/bsu-chatbot/`

### Step 5 — Share the link
- Share the URL directly with students
- Add it to a QR code (use [qr.io](https://qr.io) or similar)
- Post the QR code around campus or in a syllabus

---

## 🔑 Getting an Anthropic API Key

Students (or you, the admin) need to enter an API key to use the AI features:

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up for a free account
3. Navigate to **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)
5. In the chatbot, click the **⚙ Settings** button and paste the key

> **Note:** The API key is stored only in the browser session and never leaves the user's device except to call Anthropic's API directly. It is NOT sent to any third-party server.

---

## ✏️ Customizing the Services

All campus services are in `services.js`. To edit them:

### Add a new service
Copy an existing block and fill in the details:

```javascript
{
  id: "unique-id",
  name: "Office Name",
  category: "academics",   // academics | finance | health | campus | tech
  description: "What this office does.",
  location: "Building Name, Room 000",
  hours: "Mon–Fri 8:00 AM – 5:00 PM",
  phone: "(765) 285-0000",
  email: "office@bsu.edu",
  url: "https://www.bsu.edu/page",
  keywords: ["word1","word2","word3"]   // words students might use when asking
},
```

### Edit an existing service
Find the service by its `id` and update any field.

### Remove a service
Delete the entire `{ ... }` block for that service.

---

## 📁 File Structure

```
bsu-chatbot/
├── index.html      ← Page structure and layout
├── style.css       ← All visual styling (BSU branded)
├── app.js          ← Chat logic and Anthropic API calls
└── services.js     ← BSU services database + AI system prompt
```

---

## 🛠 Technical Notes

- **No backend required** — runs entirely in the browser
- **AI model:** Claude claude-sonnet-4-6 via Anthropic API
- **API key storage:** Session storage only (cleared when browser closes)
- **Conversation memory:** Last 10 exchanges kept for context
- **Mobile responsive:** Works on phones and tablets
- **Accessibility:** Keyboard navigable, screen-reader friendly labels

---

## 💡 Sharing Tips

| Method | How |
|--------|-----|
| QR Code | Generate at qr.io — paste your GitHub Pages URL |
| Direct link | Share `https://YOUR-USERNAME.github.io/bsu-chatbot/` |
| Canvas/Brightspace | Post as an External URL resource |
| Email | Include in welcome email to new students |

---

## 📞 BSU Main Contact

If the chatbot can't answer a question, students can call the main BSU number:
**(765) 285-8300** or visit [bsu.edu](https://www.bsu.edu)
