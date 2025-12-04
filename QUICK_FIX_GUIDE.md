# 🚨 Quick Fix Guide - Booking Notification Errors

## Current Errors Summary

### ❌ Error 1: SMS (400 Bad Request)
```
Recipient phone number cannot match the Twilio sending number
```

### ❌ Error 2: Email (500 Internal Server Error)
```
Email configuration error
```

---

## ✅ Immediate Fixes

### **Fix 1: SMS Error** (2 minutes)

**The Problem:**
You're trying to send SMS to `+233542855399`, which is the same number configured as your Twilio sender. Twilio doesn't allow this.

**The Solution:**
When testing bookings, use a **DIFFERENT phone number**. For example:
- ✅ Use: `+233598569016` (or any other valid number)
- ❌ Don't use: `+233542855399` (your Twilio number)

**No code changes needed!** Just use a different phone number when testing.

---

### **Fix 2: Email Error** (5 minutes)

**The Problem:**
Your Gmail app password may be invalid or expired.

**The Solution:**

#### Step 1: Generate New Gmail App Password
1. Go to: https://myaccount.google.com/apppasswords
2. If you don't see this page, first enable 2FA: https://myaccount.google.com/security
3. Select **Mail** → **Other (Custom name)**
4. Enter: "Nhyiraba Hotel"
5. Click **Generate**
6. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

#### Step 2: Update .env.local
Replace the current password:
```env
EMAIL_PASS=abcd efgh ijkl mnop
```
(Use the password you just generated)

#### Step 3: Restart Server
```bash
# Stop the server (Ctrl+C)
# Then restart:
npm run dev
```

#### Step 4: Test Email
Visit: http://localhost:3000/api/test-email

Expected response:
```json
{
  "success": true,
  "message": "🎉 Email configuration is working correctly!"
}
```

---

## 🧪 Testing After Fixes

### Test 1: SMS
Create a booking with:
- Phone: `+233598569016` (NOT +233542855399)
- Any other valid details

Expected: SMS sent successfully ✅

### Test 2: Email
1. Visit: http://localhost:3000/api/test-email
2. Check your inbox (nhyirabahotel@gmail.com)
3. Look for test email (check spam folder too)

Expected: Test email received ✅

---

## 📋 Checklist

- [ ] Using different phone number for testing (not +233542855399)
- [ ] Generated new Gmail app password
- [ ] Updated EMAIL_PASS in .env.local
- [ ] Restarted development server
- [ ] Tested email endpoint (http://localhost:3000/api/test-email)
- [ ] Received test email in inbox

---

## 🚀 Production Deployment

When deploying to Vercel/production:

1. **Add Environment Variables:**
   - Go to Vercel Dashboard → Settings → Environment Variables
   - Add all variables from `.env.local`
   - **Important:** Use the SAME app password

2. **Test in Production:**
   - Visit: https://www.nhyirabahotel.com/api/test-email
   - Should return success message

3. **Monitor:**
   - Check Gmail sent folder for booking confirmations
   - Check Twilio console for SMS delivery status

---

## ❓ Still Not Working?

### Email Still Failing?
1. Verify 2FA is enabled on Gmail
2. Generate a BRAND NEW app password
3. Make sure you're using the full email: `nhyirabahotel@gmail.com`
4. Check Gmail security settings: https://myaccount.google.com/security

### SMS Still Failing?
1. Verify you're using a DIFFERENT phone number
2. Check Twilio console: https://console.twilio.com/
3. Verify your Twilio account is active
4. Check Twilio account balance

### Need More Help?
See the detailed guide: `BOOKING_NOTIFICATIONS_FIX.md`

---

## 🎯 Expected Results

After applying these fixes, you should see:

### Successful SMS:
```json
{
  "success": true,
  "message": "Welcome SMS sent successfully",
  "data": {
    "messageId": "SMxxxx...",
    "phone": "+233598569016",
    "status": "queued"
  }
}
```

### Successful Email:
```json
{
  "success": true,
  "message": "Booking confirmation emails sent successfully",
  "debug": {
    "hotelEmail": "nhyirabahotel@gmail.com",
    "customerEmail": "customer@example.com"
  }
}
```

---

**Last Updated:** January 2025
**Estimated Fix Time:** 7 minutes
