# Vercel Environment Variables Setup Guide

## 🎯 Goal
Configure email environment variables in Vercel to fix the production email sending error.

## 📋 Prerequisites
- Access to Vercel account
- Access to nhyirabahotel@gmail.com Gmail account
- 5-10 minutes

---

## Part 1: Generate Gmail App Password

### Step 1: Enable 2-Step Verification (if not already enabled)

1. Go to: https://myaccount.google.com/security
2. Sign in to: **nhyirabahotel@gmail.com**
3. Scroll to "How you sign in to Google"
4. Click on "2-Step Verification"
5. Follow the prompts to enable it (if not already enabled)

### Step 2: Generate App Password

1. Go to: https://myaccount.google.com/apppasswords
2. You should see "App passwords" page
3. If you see "App passwords isn't available for your account":
   - Make sure 2-Step Verification is enabled
   - Wait a few minutes and try again

4. **Create new app password:**
   - Click "Select app" dropdown → Choose "Mail"
   - Click "Select device" dropdown → Choose "Other (Custom name)"
   - Type: **Nhyiraba Hotel Website**
   - Click "Generate"

5. **Copy the password:**
   ```
   Google will show: abcd efgh ijkl mnop
   
   ⚠️ IMPORTANT: Remove the spaces!
   Use: abcdefghijklmnop
   ```

6. **Save this password** - you'll need it in the next step
7. Click "Done"

### ⚠️ Important Notes:
- The password is shown only ONCE
- Copy it immediately
- Remove all spaces (should be exactly 16 characters)
- Keep it secure

---

## Part 2: Configure Vercel Environment Variables

### Step 1: Access Vercel Dashboard

1. Go to: https://vercel.com
2. Sign in to your account
3. You should see your projects list

### Step 2: Select Your Project

1. Find and click on: **Nhyiraba Hotel** (or your project name)
2. You'll be taken to the project overview page

### Step 3: Navigate to Environment Variables

1. Click on the **Settings** tab (top navigation)
2. In the left sidebar, click on **Environment Variables**
3. You'll see the environment variables configuration page

### Step 4: Add EMAIL_USER Variable

1. Click the **Add New** button (or similar)
2. Fill in the form:
   ```
   Name: EMAIL_USER
   Value: nhyirabahotel@gmail.com
   ```
3. Select environments:
   - ✅ Production
   - ✅ Preview
   - ✅ Development
4. Click **Save**

### Step 5: Add EMAIL_PASS Variable

1. Click **Add New** again
2. Fill in the form:
   ```
   Name: EMAIL_PASS
   Value: <paste-your-16-char-password-here>
   ```
   Example: `abcdefghijklmnop` (NO SPACES!)
3. Select environments:
   - ✅ Production
   - ✅ Preview
   - ✅ Development
4. Click **Save**

### Step 6: Add BOOKING_NOTIFICATIONS_EMAIL Variable

1. Click **Add New** again
2. Fill in the form:
   ```
   Name: BOOKING_NOTIFICATIONS_EMAIL
   Value: nhyirabahotel@gmail.com
   ```
3. Select environments:
   - ✅ Production
   - ✅ Preview
   - ✅ Development
4. Click **Save**

### Step 7: Verify Variables Are Added

You should now see 3 environment variables:
```
✅ EMAIL_USER
✅ EMAIL_PASS
✅ BOOKING_NOTIFICATIONS_EMAIL
```

Each should show: Production, Preview, Development

---

## Part 3: Redeploy Your Application

### Why Redeploy?
Environment variables are only loaded when the application is deployed. Adding them doesn't automatically update running deployments.

### Option A: Redeploy from Vercel Dashboard (Recommended)

1. Click on the **Deployments** tab (top navigation)
2. You'll see a list of your deployments
3. Find the most recent deployment (top of the list)
4. Click the **three dots (...)** on the right side
5. Click **Redeploy**
6. Confirm the redeployment
7. Wait for deployment to complete (usually 1-3 minutes)

### Option B: Trigger New Deployment via Git

1. Open your project in your code editor
2. Make a small change (e.g., add a comment in any file)
3. Commit the change:
   ```bash
   git add .
   git commit -m "Trigger redeploy for env vars"
   git push
   ```
4. Vercel will automatically detect the push and deploy
5. Wait for deployment to complete

---

## Part 4: Test the Fix

### Test 1: Email Test Endpoint

1. Open your browser
2. Go to: `https://www.nhyirabahotel.com/api/test-email`
3. You should see a JSON response:
   ```json
   {
     "success": true,
     "message": "🎉 Email configuration is working correctly!",
     "debug": {
       "messageId": "...",
       "from": "nhyirabahotel@gmail.com",
       "to": "nhyirabahotel@gmail.com",
       "timestamp": "...",
       "environment": "production"
     }
   }
   ```

4. Check your email inbox (nhyirabahotel@gmail.com)
5. You should receive a test email with subject: "🧪 Nhyiraba Hotel Email Test"

### Test 2: Booking Flow

1. Go to: `https://www.nhyirabahotel.com/booking`
2. Complete a test booking:
   - Select a room
   - Fill in guest information
   - Use your email for testing
   - Complete the booking
3. Check for confirmation emails:
   - Hotel should receive notification
   - Customer should receive confirmation

### Test 3: Check Vercel Logs

1. Go to Vercel Dashboard → Your Project
2. Click on **Logs** tab
3. Look for recent email-related logs:
   ```
   ✅ Hotel email sent successfully
   ✅ Customer email sent successfully
   ```

---

## Troubleshooting

### Issue: "Email configuration missing" error

**Solution:**
- Verify all 3 environment variables are added in Vercel
- Make sure you selected all environments (Production, Preview, Development)
- Redeploy the application

### Issue: "Invalid login" or "Authentication failed"

**Solution:**
- Generate a NEW Gmail app password
- Make sure you removed all spaces from the password
- Verify 2-Step Verification is enabled on Gmail
- Update EMAIL_PASS in Vercel with the new password
- Redeploy

### Issue: Test endpoint returns success but no email received

**Solution:**
- Check spam/junk folder
- Verify Gmail account is not blocking emails
- Check Gmail account storage (not full)
- Wait a few minutes (sometimes delayed)

### Issue: Still getting 500 error

**Solution:**
1. Check Vercel logs for detailed error message
2. Verify environment variables are exactly as specified
3. Try regenerating Gmail app password
4. Consider using SendGrid instead (see EMAIL_TROUBLESHOOTING_GUIDE.md)

---

## Verification Checklist

Before considering the fix complete, verify:

- [ ] 2-Step Verification enabled on Gmail
- [ ] Gmail app password generated (16 chars, no spaces)
- [ ] EMAIL_USER added to Vercel
- [ ] EMAIL_PASS added to Vercel (no spaces!)
- [ ] BOOKING_NOTIFICATIONS_EMAIL added to Vercel
- [ ] All variables set for Production, Preview, Development
- [ ] Application redeployed after adding variables
- [ ] Test endpoint returns `success: true`
- [ ] Test email received in inbox
- [ ] Booking confirmation emails working
- [ ] No 500 errors in production

---

## Common Mistakes to Avoid

❌ **Don't:**
- Include spaces in EMAIL_PASS
- Use regular Gmail password (must use app password)
- Forget to redeploy after adding variables
- Add variables only to Production (add to all environments)
- Share app password publicly

✅ **Do:**
- Remove all spaces from app password
- Use app password, not regular password
- Redeploy after adding/changing variables
- Select all environments for each variable
- Keep app password secure

---

## Quick Reference

### Environment Variables to Add:

| Variable Name | Value | Environments |
|--------------|-------|--------------|
| EMAIL_USER | nhyirabahotel@gmail.com | All |
| EMAIL_PASS | (16-char app password, no spaces) | All |
| BOOKING_NOTIFICATIONS_EMAIL | nhyirabahotel@gmail.com | All |

### Test URLs:

- Test Endpoint: `https://www.nhyirabahotel.com/api/test-email`
- Booking Page: `https://www.nhyirabahotel.com/booking`
- Vercel Dashboard: `https://vercel.com`
- Gmail App Passwords: `https://myaccount.google.com/apppasswords`

---

## Next Steps After Success

1. ✅ Delete test emails from inbox
2. ✅ Monitor production for any email issues
3. ✅ Consider setting up email monitoring/alerts
4. ✅ Document the app password location securely
5. ✅ Set calendar reminder to regenerate app password annually

---

## Support Resources

- **Full Troubleshooting:** See `EMAIL_TROUBLESHOOTING_GUIDE.md`
- **Quick Reference:** See `QUICK_FIX_EMAIL_ERROR.md`
- **Technical Details:** See `EMAIL_FIX_SUMMARY.md`
- **Vercel Docs:** https://vercel.com/docs/environment-variables
- **Gmail App Passwords:** https://support.google.com/accounts/answer/185833

---

**Last Updated:** December 1, 2025
**Estimated Time:** 5-10 minutes
**Difficulty:** Easy
**Status:** Ready to implement
