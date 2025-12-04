# Simple Fix Steps - Email Error

## The Problem
Your production website (nhyirabahotel.com) doesn't have email credentials configured.

## The Solution (3 Steps)

### 📍 STEP 1: Get Gmail App Password

**Go to:** https://myaccount.google.com/apppasswords

**Do this:**
1. Sign in with: nhyirabahotel@gmail.com
2. Click "Select app" → Choose "Mail"
3. Click "Select device" → Choose "Other (Custom name)"
4. Type: "Nhyiraba Hotel"
5. Click "Generate"
6. **COPY the password** (it looks like: `abcd efgh ijkl mnop`)
7. **REMOVE the spaces** → Use: `abcdefghijklmnop`

**Save this password** - you need it for Step 2!

---

### 📍 STEP 2: Add to Vercel

**Go to:** https://vercel.com

**Do this:**
1. Click on your project: "Nhyiraba Hotel"
2. Click "Settings" (top menu)
3. Click "Environment Variables" (left sidebar)
4. Click "Add New" button

**Add Variable 1:**
```
Name: EMAIL_USER
Value: nhyirabahotel@gmail.com
✅ Check: Production
✅ Check: Preview
✅ Check: Development
Click "Save"
```

**Add Variable 2:**
```
Name: EMAIL_PASS
Value: [paste your password from Step 1, NO SPACES]
✅ Check: Production
✅ Check: Preview
✅ Check: Development
Click "Save"
```

**Add Variable 3:**
```
Name: BOOKING_NOTIFICATIONS_EMAIL
Value: nhyirabahotel@gmail.com
✅ Check: Production
✅ Check: Preview
✅ Check: Development
Click "Save"
```

---

### 📍 STEP 3: Redeploy

**Still in Vercel:**
1. Click "Deployments" tab (top menu)
2. Find the latest deployment (first one in the list)
3. Click the three dots "..." on the right
4. Click "Redeploy"
5. Wait 2-3 minutes for deployment to finish

---

## ✅ Test It Works

**Visit this URL:**
```
https://www.nhyirabahotel.com/api/test-email
```

**You should see:**
```json
{
  "success": true,
  "message": "🎉 Email configuration is working correctly!"
}
```

**Check your email:**
- Open nhyirabahotel@gmail.com
- Look for test email
- Subject: "🧪 Nhyiraba Hotel Email Test"

---

## 🎯 That's It!

If you see `"success": true` and received the test email, **you're done!**

Booking emails will now work in production.

---

## ❓ Problems?

### Can't find "App passwords" in Gmail?
→ Enable 2-Step Verification first: https://myaccount.google.com/security

### Test email shows `"success": false`?
→ Visit: https://www.nhyirabahotel.com/api/check-email-config
→ Look at the "issues" section

### Still getting errors?
→ Read: `URGENT_EMAIL_FIX_NOW.md` for detailed troubleshooting

---

## 📋 Quick Checklist

- [ ] Got Gmail app password (16 chars, no spaces)
- [ ] Added EMAIL_USER to Vercel
- [ ] Added EMAIL_PASS to Vercel
- [ ] Added BOOKING_NOTIFICATIONS_EMAIL to Vercel
- [ ] Checked all 3 environments for each variable
- [ ] Redeployed the application
- [ ] Tested /api/test-email (shows success)
- [ ] Received test email in inbox

---

**Time needed:** 5-10 minutes
**Difficulty:** Easy
**Priority:** HIGH - Fix this now!
