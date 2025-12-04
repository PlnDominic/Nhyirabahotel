# SMS Setup Guide - Welcome SMS for Guests

## Overview
After a booking is confirmed, the system automatically sends a welcome SMS to the guest's phone number with their booking details.

## SMS Message Format
```
Dear [FirstName], Welcome to Nhyiraba Hotel! Your booking is confirmed. 
Confirmation #: [ConfirmationNumber]. Check-in: [CheckInDate]. 
Room: [RoomName]. We look forward to hosting you! Contact: 0598569016
```

## How It Works
1. Guest completes booking form with their phone number
2. System generates confirmation number (e.g., NH12345678)
3. Booking email is sent to guest and hotel
4. **Welcome SMS is sent to guest's phone** (NEW!)
5. Confirmation screen is displayed

## SMS Service Provider: Twilio (FREE Trial)

### Why Twilio?
- **FREE Trial Credits**: Get $15-20 worth of credits instantly (enough for 300-400 SMS)
- **Global Coverage**: Works in Ghana and worldwide
- **Reliable**: Industry leader with 99.95% uptime
- **Easy Setup**: Get started in 5 minutes
- **No Credit Card Required**: Can start with just email verification

### Setup Instructions

#### Step 1: Create Twilio Account (100% FREE)
1. Go to [https://www.twilio.com/try-twilio](https://www.twilio.com/try-twilio)
2. Click "Sign up and start building" (FREE)
3. Enter your email and create a password
4. Verify your email address
5. **Complete phone verification** (they'll send you a code)
6. Answer the quick survey about your use case
7. **Receive $15-20 FREE trial credits instantly!** 🎉

#### Step 2: Get Your Twilio Phone Number (FREE)
1. Once logged in, you'll be prompted to get a phone number
2. Click "Get a Trial Number"
3. Twilio will assign you a FREE US/UK number
4. Click "Choose this Number" to confirm
5. **Important**: This number works for sending SMS to Ghana!

#### Step 3: Get API Credentials
1. Go to your [Twilio Console](https://console.twilio.com/)
2. You'll see your dashboard with these credentials:
   - **Account SID** (like AC...)
   - **Auth Token** (click to reveal)
   - **My Twilio phone number** (e.g., +1234567890)
3. Copy all three values

#### Step 4: Configure Environment Variables
1. Open your `.env.local` file (create if it doesn't exist)
2. Add the following lines:

```env
# SMS Configuration (Twilio - FREE Trial)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
```

3. Replace with your actual values from Step 3:
   - **TWILIO_ACCOUNT_SID**: Starts with "AC"
   - **TWILIO_AUTH_TOKEN**: Your secret token
   - **TWILIO_PHONE_NUMBER**: Your Twilio number (include the + sign)
4. Save the file

#### Step 5: Add Ghana Phone to Verified Numbers (Trial Only)
⚠️ **Important for FREE trial accounts:**

1. Go to [Verified Caller IDs](https://console.twilio.com/us1/develop/phone-numbers/manage/verified)
2. Click "Add a new number"
3. Enter your Ghana test number (e.g., +233598569016)
4. Twilio will send a verification code to that number
5. Enter the code to verify
6. **You can now send SMS to this verified number for FREE!**

**Note**: Trial accounts can only send to verified numbers. Once you upgrade (add credit card), you can send to any number.

#### Step 6: Test SMS Functionality
1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Make a test booking with a real Ghana phone number
3. Check the console logs for SMS sending status
4. Guest should receive SMS within 1-2 minutes

## Phone Number Format

The system accepts phone numbers in various formats and automatically formats them:
- `0598569016` (local format)
- `+233598569016` (international format)
- `233598569016` (without +)
- `0598 569 016` (with spaces)

All formats are converted to the correct format for Hubtel API.

## Troubleshooting

### SMS Not Sending?

1. **Check credentials:**
   - Make sure all 3 variables are in `.env.local`
   - Restart your development server after adding credentials

2. **Check console logs:**
   - Look for "SMS SENDING DEBUG" messages
   - Common error: "Unverified number" → Add number to verified list (see Step 5)

3. **Verify Twilio account:**
   - Log in to [Twilio Console](https://console.twilio.com/)
   - Check your trial balance (should show $15-20)
   - Verify your account is active

4. **Phone number format:**
   - System auto-converts Ghana numbers to +233 format
   - Example: 0598569016 → +233598569016

### SMS Sent but Not Received?

1. **Trial account limitation:**
   - **Are you using a trial account?** → Number must be verified first!
   - Go to Step 5 and add the Ghana number to verified list
   - After verification, SMS will deliver instantly

2. **Check Twilio logs:**
   - Go to [Monitor > Logs > Messaging](https://console.twilio.com/us1/monitor/logs/messaging)
   - See delivery status for each SMS
   - Common statuses:
     - "delivered" = Success! ✅
     - "sent" = In transit
     - "failed" = Check error message
     - "undelivered" = Invalid number or network issue

3. **Check trial balance:**
   - Each SMS costs ~$0.05
   - $15 trial = ~300 SMS messages
   - View balance in console dashboard

4. **Network delays:**
   - SMS usually delivers in 5-30 seconds
   - Ghana networks: MTN, Vodafone, AirtelTigo all supported

## SMS Cost Estimation

### FREE Trial (No Credit Card)
- **FREE Credits**: $15-20 upon signup
- **Cost per SMS to Ghana**: ~$0.05 (GH₵ 0.60)
- **Total FREE SMS**: 300-400 messages
- **Perfect for**: Testing and first few months of bookings!

### After Trial Credits Run Out
Once you use up the free credits, you can:
1. **Add Credit Card** (remove trial limitations):
   - Send to ANY phone number (not just verified)
   - Same pricing: ~$0.05 per SMS
   - Top up as needed (minimum $20)
   - Or just add $10 at a time

2. **Continue without upgrade**:
   - Keep verifying numbers manually
   - Still works, just more setup

**Recommendation**: Start with FREE trial! It's enough for 300-400 bookings. Only upgrade when needed.

## Why Twilio Over Other Providers?

| Feature | Twilio | Hubtel | Africa's Talking | Mnotify |
|---------|--------|--------|------------------|----------|
| **Free Trial** | ✅ $15-20 | ❌ No | ✅ Limited sandbox | ❌ No |
| **No Credit Card** | ✅ Yes | ❌ Required | ⚠️ For production | ❌ Required |
| **Ghana Coverage** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Setup Time** | ⏱️ 5 mins | ⏱️ 15 mins | ⏱️ 20 mins | ⏱️ 10 mins |
| **Reliability** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Documentation** | 📚 Excellent | 📚 Good | 📚 Good | 📚 Basic |
| **Cost per SMS** | $0.05 | GH₵0.03 | $0.04 | GH₵0.04 |

**Winner**: Twilio for **FREE trial credits** and **zero credit card required**!

## Disabling SMS (Optional)

If you don't want to use SMS notifications:

1. Simply don't add the Twilio credentials to `.env.local`
2. The system will log a warning but continue working
3. Bookings will still be confirmed via email only

The SMS functionality is **optional** and won't break the booking flow if not configured. You can always add it later!

## Support

### Twilio Support
- **Support Portal:** [https://support.twilio.com](https://support.twilio.com)
- **Developer Docs:** [https://www.twilio.com/docs/sms](https://www.twilio.com/docs/sms)
- **Community:** [https://www.twilio.com/community](https://www.twilio.com/community)
- **Status Page:** [https://status.twilio.com](https://status.twilio.com)

### SMS API Code Location
- **API Route:** `/app/api/send-booking-sms/route.ts`
- **Integration:** `/app/booking/page.tsx` (handleSubmit function)

## Security Notes

⚠️ **IMPORTANT:**
- Never commit `.env.local` to git
- Keep API credentials secure
- Don't share credentials publicly
- Rotate credentials regularly
- Monitor SMS usage to prevent abuse

## Future Enhancements

Possible improvements for SMS functionality:
- [ ] SMS templates for different room types
- [ ] Send reminder SMS 1 day before check-in
- [ ] Send thank you SMS after check-out
- [ ] Support for multiple languages (Twi, Ga, etc.)
- [ ] SMS delivery reports in admin dashboard
- [ ] Batch SMS for promotional offers

---

**Questions or issues?** Contact the development team or refer to Hubtel's documentation.
