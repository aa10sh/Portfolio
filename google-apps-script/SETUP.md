# Google Sheets + Email Backend Setup (5 Minutes, Free)

This setup stores every **Project Enquiry** and **Tea Talk** note in a Google Sheet inside your Google Drive **and** emails you immediately at `adarshshahpur60@gmail.com`. Even if your website ever goes offline or crashes, every submission remains safe in Google Drive (and can be synced offline to your Windows PC via Google Drive for Desktop or exported as `.xlsx`).

---

## Step 1: Create Your Google Sheet
1. Go to [sheets.new](https://sheets.new) while signed into your Google account (`adarshshahpur60@gmail.com`).
2. Name the spreadsheet **Portfolio Leads & Enquiries**.

## Step 2: Add the Script & Authorize Email
1. In the spreadsheet menu, click **Extensions → Apps Script**.
2. Delete any starter code in `Code.gs`.
3. Copy the entire contents of `google-apps-script/Code.gs` and paste it into the editor.
4. Click **Save** (Ctrl+S).
5. *(Recommended)* Select `testEmailPermission` in the top toolbar dropdown and click **Run** once to grant Google Sheets + MailApp email permissions immediately.

## Step 3: Deploy as a Web App
1. Click **Deploy → New deployment** (or **Manage deployments → Edit → Version: New version** if updating an existing script).
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Set:
   - **Description:** `Portfolio Leads Webhook`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy** → **Authorize access** → choose your Google account → click **Advanced → Go to ... (unsafe) → Allow**.
5. Copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Step 4: Connect It to Your Portfolio

### Option A — Direct Connection (Works on Netlify, Vercel, Cloudflare, Render, and Localhost)
1. Create a `.env` file in `Portfolio/` (copy `.env.example`) and set:
   ```env
   VITE_CONTACT_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
2. Add `VITE_CONTACT_ENDPOINT` with the same value in your hosting provider's **Environment Variables** and redeploy.

### Option B — Hidden Behind Vercel Serverless (`/api/contact`)
If you deploy on **Vercel** and want the Google Apps Script URL hidden from the browser:
1. Set `VITE_CONTACT_ENDPOINT=/api/contact` in Vercel Environment Variables.
2. Set `GOOGLE_SCRIPT_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec` in Vercel Environment Variables.
3. Redeploy.

---

## Offline Excel Access
- Your leads automatically populate two tabs: **`Project Enquiries`** and **`Tea Talk`**.
- Click **File → Download → Microsoft Excel (.xlsx)** anytime, or enable **Google Drive for Desktop** (`Offline` toggle) to keep a local copy synced automatically on Windows.
