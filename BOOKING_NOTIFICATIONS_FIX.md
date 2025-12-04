# Booking Notifications Error Fix Guide

## 🔴 Current Errors

### 1. SMS Error (400 Bad Request)
```
Recipient phone number cannot match the Twilio sending number
```

### 2. Email Error (500 Internal Server Error)
```
Email configuration error
```

---

## 🔧 Solutions

### **SMS Error Fix**

#### **Problem:**
Your Twilio phone number `+233542855399` cannot send SMS to itself. This happens when you test with the same phone number.

#### **Solutions (Choose One):**

**Option 1: Use a Different Test Phone Number** ✅ RECOMMENDED
- When testing bookings, use a **different phone number** than `+233542855399`
- Example: Use `+233598569016` or any other valid Ghana number

**Option 2: Use Twilio Messaging Service** (Better for Production)
1. Go to [Twilio Console](https://console.twilio.com/)
2. Navigate to **Messaging** → **Services**
3. Create a new Messaging Service
4. Add your phone number to the service
5. Copy the **Messaging Service SID**
6. Update `.env.local`:
```env
TWILIO_MESSAGING_SERVICE_SID=MGxxxxxxxxxxxxxxxxxxxxxxxxxx
```
7. Remove or comment out `TWILIO_PHONE_NUMBER` (the service will handle it)

**Option 3: Use Alphanumeric Sender ID** (For Ghana)
1. Register an alphanumeric sender ID with Twilio (e.g., "NHYIRABA")
2. Update `.env.local`:
```env
TWILIO_ALPHANUMERIC_SENDER_ID=NHYIRABA
```
3. Remove or comment out `TWILIO_PHONE_NUMBER`

---

### **Email Error Fix**

#### **Problem:**
Gmail SMTP authentication is failing. This could be due to:
- Invalid app password
- 2FA not enabled
- Gmail security settings

#### **Step-by-Step Fix:**

**Step 1: Verify Gmail 2FA is Enabled**
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Ensure **2-Step Verification** is **ON**
3. If not enabled, enable it now

**Step 2: Generate a New App Password**
1. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
2. Select **Mail** as the app
3. Select **Other (Custom name)** as the device
4. Enter "Nhyiraba Hotel Booking System"
5. Click **Generate**
6. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

**Step 3: Update .env.local**
Replace the current `EMAIL_PASS` with the new app password:
```env
EMAIL_USER=nhyirabahotel@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
```
⚠️ **Important:** Use the password exactly as shown (with or without spaces - both work)

**Step 4: Test Email Configuration**
1. Restart your development server:
```bash
npm run dev
```
2. Test the email endpoint:
```bash
curl -X GET http://localhost:3000/api/test-email
```

**Step 5: Alternative - Use Gmail OAuth2** (More Secure)
If app passwords don't work, consider using OAuth2 authentication. Let me know if you need help setting this up.

---

## 🧪 Testing Guide

### **Test SMS (After Fix):**
```javascript
// Use a DIFFERENT phone number than +233542855399
const testBooking = {
  phone: '+233598569016', // ✅ Different number
  firstName: 'John',
  confirmationNumber: 'TEST123',
  checkIn: '2025-12-01',
  roomName: 'Deluxe Room'
}
```

### **Test Email (After Fix):**
```bash
# Test email endpoint
curl -X GET http://localhost:3000/api/test-email

# Expected response:
{
  "success": true,
  "message": "Test email sent successfully"
}
```

---

## 📋 Quick Checklist

### SMS Configuration:
- [ ] Twilio Account SID is correct
- [ ] Twilio Auth Token is correct
- [ ] Using Messaging Service SID OR Phone Number (not both)
- [ ] Test phone number is DIFFERENT from sender number
- [ ] Phone number format is correct (+233XXXXXXXXX)

### Email Configuration:
- [ ] Gmail 2FA is enabled
- [ ] New app password generated
- [ ] App password updated in .env.local
- [ ] Development server restarted
- [ ] Test email endpoint returns success

---

## 🔍 Debugging Commands

### Check Environment Variables:
```bash
# In your terminal
node -e "console.log(process.env.EMAIL_USER, process.env.EMAIL_PASS?.substring(0,4)+'...')"
```

### Test SMTP Connection:
```bash
# Visit this endpoint in your browser
http://localhost:3000/api/test-email
```

### Check Twilio Configuration:
```bash
# Visit Twilio Console
https://console.twilio.com/
# Verify your phone number is active and has SMS capability
```

---

## 🚨 Common Mistakes to Avoid

1. **Using the same phone number for sender and recipient** ❌
2. **Not restarting the dev server after changing .env.local** ❌
3. **Using regular Gmail password instead of app password** ❌
4. **Not enabling 2FA before generating app password** ❌
5. **Having spaces in environment variable values** (Actually OK for Gmail app passwords)

---

## 📞 Still Having Issues?

If you're still experiencing errors after following this guide:

1. **Check the browser console** for detailed error messages
2. **Check the terminal/server logs** for backend errors
3. **Verify your .env.local file** has no syntax errors
4. **Test with a simple booking** using known-good phone/email

### Contact Support:
- Twilio Support: https://support.twilio.com/
- Gmail Help: https://support.google.com/mail/

---

## ✅ Expected Behavior After Fix

### Successful SMS Response:
```json
{
  "success": true,
  "message": "Welcome SMS sent successfully",
  "data": {
    "messageId": "SMxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "phone": "+233598569016",
    "status": "queued"
  }
}
```

### Successful Email Response:
```json
{
  "success": true,
  "message": "Booking confirmation emails sent successfully",
  "debug": {
    "hotelEmail": "nhyirabahotel@gmail.com",
    "customerEmail": "customer@example.com",
    "timestamp": "2025-01-XX..."
  }
}
```

---

## 🎯 Production Deployment Notes

When deploying to production (Vercel):

1. **Add environment variables to Vercel:**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add all variables from `.env.local`
   - Redeploy after adding variables

2. **Verify Twilio phone number:**
   - Ensure your Twilio number is verified for production use
   - Check SMS sending limits and upgrade if needed

3. **Monitor email delivery:**
   - Check Gmail sent folder for confirmation emails
   - Monitor Twilio console for SMS delivery status

---

**Last Updated:** January 2025
**Version:** 1.0
