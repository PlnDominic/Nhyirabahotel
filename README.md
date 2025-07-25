# Jokran Hotel Booking System

A modern hotel booking application built with Next.js, featuring MTN Mobile Money payment integration and a beautiful responsive UI.

## 🏨 Features

- **Room Booking System**: Browse and book different room types
- **MTN Mobile Money Integration**: Secure payment processing via MTN MoMo sandbox
- **Responsive Design**: Beautiful UI that works on all devices
- **Email Notifications**: Automatic booking confirmation emails
- **Real-time Payment Status**: Live payment verification and status updates
- **Multi-step Booking Process**: Intuitive booking flow with validation

## 🚀 Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Payment**: MTN Mobile Money API (Sandbox)
- **Email**: Nodemailer with Gmail SMTP
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- MTN Developer Account (for payment integration)
- Gmail account (for email notifications)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/jokran-hotel.git
   cd jokran-hotel
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # MTN Mobile Money (Sandbox)
   MTN_SUBSCRIPTION_KEY=your_subscription_key
   MTN_USER_ID=your_user_id
   MTN_API_KEY=your_api_key

   # Email Configuration
   EMAIL_USER=your_gmail@gmail.com
   EMAIL_PASS=your_app_password
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Environment Variables

### Required for Production

| Variable | Description | Example |
|----------|-------------|---------|
| `MTN_SUBSCRIPTION_KEY` | MTN API subscription key | `sk_test_...` |
| `MTN_USER_ID` | MTN API user ID | `your_user_id` |
| `MTN_API_KEY` | MTN API key | `your_api_key` |
| `EMAIL_USER` | Gmail address for sending emails | `hotel@gmail.com` |
| `EMAIL_PASS` | Gmail app password | `your_app_password` |

## 🏗️ Project Structure

```
jokran-hotel/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── mtn-momo/      # MTN Mobile Money API
│   │   └── send-booking-email/ # Email notifications
│   ├── booking/           # Booking page
│   ├── rooms/             # Room listings
│   └── ...
├── components/            # Reusable UI components
│   └── ui/               # shadcn/ui components
├── public/               # Static assets
│   └── images/           # Hotel images
└── ...
```

## 💳 Payment Integration

### MTN Mobile Money (Sandbox)

The application uses MTN Mobile Money sandbox for payment processing:

- **Environment**: Sandbox (for testing)
- **Currency**: EUR (Euro)
- **Phone Format**: `46733123454` (Swedish format for sandbox)
- **Features**:
  - Token generation
  - Request-to-pay
  - Transaction status checking
  - Real-time payment verification

### Testing Payments

1. Use sandbox phone numbers: `46733123454`
2. Payments are processed in EUR
3. Check Vercel logs for payment status
4. Monitor webhook notifications

## 📧 Email Notifications

The system sends automatic email confirmations:

- **Booking Confirmation**: Sent to customer
- **Hotel Notification**: Sent to hotel staff
- **Payment Status**: Included in confirmation emails

### Email Setup

1. Enable 2-factor authentication on Gmail
2. Generate an app password
3. Use the app password in `EMAIL_PASS`

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**
   ```bash
   vercel
   ```

2. **Add environment variables** in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add all required variables
   - Enable for Production, Preview, and Development

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🧪 Testing

### Local Testing

1. **Start development server**
   ```bash
   pnpm dev
   ```

2. **Test booking flow**
   - Navigate to `/booking`
   - Complete the booking process
   - Test payment with sandbox credentials

3. **Test API endpoints**
   ```bash
   # Test MTN API
   curl -X POST http://localhost:3000/api/mtn-momo \
     -H "Content-Type: application/json" \
     -d '{"action": "generate-token"}'
   ```

## 🔒 Security

- Environment variables for sensitive data
- API key validation
- Input sanitization
- HTTPS enforcement in production
- Webhook signature verification

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/yourusername/jokran-hotel/issues) page
2. Create a new issue with detailed information
3. Include error logs and steps to reproduce

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [MTN Developer Portal](https://momodeveloper.mtn.com/) for payment integration

---

**Built with ❤️ for Jokran Hotel** 