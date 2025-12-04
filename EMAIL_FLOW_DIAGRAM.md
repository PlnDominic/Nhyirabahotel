# Email Flow Diagram & Error Analysis

## Current State (With Error)

```mermaid
flowchart TD
    A[User Completes Booking] --> B[Frontend sends POST to /api/send-booking-email]
    B --> C{Environment?}
    
    C -->|Local Dev| D[Reads .env.local]
    C -->|Production| E[Reads Vercel Env Vars]
    
    D --> F[EMAIL_USER: nhyirabahotel@gmail.com]
    D --> G[EMAIL_PASS: xwopsrftxwyeruca ✅]
    
    E --> H{Env Vars Set?}
    H -->|No| I[❌ EMAIL_USER: undefined]
    H -->|No| J[❌ EMAIL_PASS: undefined]
    
    F --> K[Create SMTP Transporter]
    G --> K
    I --> L[❌ Error: Email configuration missing]
    J --> L
    
    K --> M[Send Email to Hotel]
    M --> N{Success?}
    N -->|Yes| O[✅ Send Email to Customer]
    N -->|No| P[❌ 500 Error: Hotel email failed to send]
    
    O --> Q[✅ Return success response]
    P --> R[❌ Return error response]
    L --> R
    
    style P fill:#ff6b6b
    style L fill:#ff6b6b
    style I fill:#ff6b6b
    style J fill:#ff6b6b
    style Q fill:#51cf66
    style O fill:#51cf66
```

## Fixed State (After Configuration)

```mermaid
flowchart TD
    A[User Completes Booking] --> B[Frontend sends POST to /api/send-booking-email]
    B --> C{Environment?}
    
    C -->|Local Dev| D[Reads .env.local]
    C -->|Production| E[Reads Vercel Env Vars]
    
    D --> F[EMAIL_USER: nhyirabahotel@gmail.com ✅]
    D --> G[EMAIL_PASS: xwopsrftxwyeruca ✅]
    
    E --> H[EMAIL_USER: nhyirabahotel@gmail.com ✅]
    E --> I[EMAIL_PASS: xwopsrftxwyeruca ✅]
    
    F --> J[Strip spaces from password]
    G --> J
    H --> J
    I --> J
    
    J --> K[Create SMTP Transporter]
    K --> L[Connect to Gmail SMTP]
    L --> M{Auth Success?}
    
    M -->|Yes| N[Send Email to Hotel]
    M -->|No| O[❌ Authentication Failed]
    
    N --> P{Email Sent?}
    P -->|Yes| Q[✅ Send Email to Customer]
    P -->|No| R[❌ Hotel email failed]
    
    Q --> S{Email Sent?}
    S -->|Yes| T[✅ Return success response]
    S -->|No| U[❌ Customer email failed]
    
    T --> V[✅ Booking Complete]
    
    style T fill:#51cf66
    style Q fill:#51cf66
    style N fill:#51cf66
    style V fill:#51cf66
    style O fill:#ff6b6b
    style R fill:#ff6b6b
    style U fill:#ff6b6b
```

## Environment Variables Flow

```mermaid
flowchart LR
    A[Developer] --> B[Creates .env.local]
    B --> C[Local Development]
    
    A --> D[Configures Vercel]
    D --> E[Vercel Dashboard]
    E --> F[Environment Variables]
    F --> G[Production Deployment]
    
    C --> H[✅ Works Locally]
    G --> I{Env Vars Set?}
    I -->|Yes| J[✅ Works in Production]
    I -->|No| K[❌ 500 Error]
    
    style H fill:#51cf66
    style J fill:#51cf66
    style K fill:#ff6b6b
```

## Gmail App Password Flow

```mermaid
flowchart TD
    A[Gmail Account] --> B{2FA Enabled?}
    B -->|No| C[❌ Cannot create app password]
    B -->|Yes| D[Access App Passwords]
    
    D --> E[Generate New Password]
    E --> F[Password shown with spaces]
    F --> G[Example: abcd efgh ijkl mnop]
    
    G --> H{How to use?}
    H -->|Wrong| I[❌ Use with spaces: 'abcd efgh ijkl mnop']
    H -->|Correct| J[✅ Remove spaces: 'abcdefghijklmnop']
    
    I --> K[❌ Authentication fails]
    J --> L[✅ Authentication succeeds]
    
    L --> M[Code strips spaces anyway]
    M --> N[✅ Works even if spaces included]
    
    style C fill:#ff6b6b
    style I fill:#ff6b6b
    style K fill:#ff6b6b
    style J fill:#51cf66
    style L fill:#51cf66
    style N fill:#51cf66
```

## Error Resolution Timeline

```mermaid
timeline
    title Email Error Fix Timeline
    
    section Problem Identified
        Error Occurs : Production emails failing
                     : 500 Internal Server Error
                     : "Hotel email failed to send"
    
    section Root Cause Analysis
        Investigation : Check .env.local file
                      : Password has spaces
                      : Vercel env vars missing
    
    section Local Fix
        Code Changes : Strip spaces in route.ts
                     : Fix .env.local format
                     : Update test endpoint
    
    section Documentation
        Guides Created : Quick fix guide
                       : Vercel setup guide
                       : Troubleshooting guide
                       : Technical summary
    
    section Production Fix
        User Action Required : Generate Gmail app password
                             : Configure Vercel env vars
                             : Redeploy application
                             : Test and verify
```

## System Architecture

```mermaid
flowchart TB
    subgraph Client["Client Browser"]
        A[Booking Form]
    end
    
    subgraph Vercel["Vercel Production"]
        B[Next.js API Route]
        C[Environment Variables]
        D[SMTP Transporter]
    end
    
    subgraph Gmail["Gmail SMTP Server"]
        E[smtp.gmail.com:465]
        F[Authentication]
        G[Email Delivery]
    end
    
    subgraph Recipients["Email Recipients"]
        H[Hotel: nhyirabahotel@gmail.com]
        I[Customer: user@example.com]
    end
    
    A -->|POST /api/send-booking-email| B
    B -->|Read| C
    C -->|EMAIL_USER, EMAIL_PASS| D
    D -->|Connect| E
    E -->|Verify| F
    F -->|Send| G
    G -->|Deliver| H
    G -->|Deliver| I
    
    style C fill:#ffd43b
    style F fill:#51cf66
    style G fill:#51cf66
```

## Error States

```mermaid
stateDiagram-v2
    [*] --> CheckingEnvVars
    
    CheckingEnvVars --> EnvVarsMissing: No EMAIL_USER or EMAIL_PASS
    CheckingEnvVars --> CreatingTransporter: Env vars present
    
    EnvVarsMissing --> Error500: Return error
    
    CreatingTransporter --> ConnectingToSMTP: Transporter created
    
    ConnectingToSMTP --> AuthenticationFailed: Invalid credentials
    ConnectingToSMTP --> SendingHotelEmail: Connected successfully
    
    AuthenticationFailed --> Error500: Return error
    
    SendingHotelEmail --> HotelEmailFailed: SMTP error
    SendingHotelEmail --> SendingCustomerEmail: Hotel email sent
    
    HotelEmailFailed --> Error500: Return error
    
    SendingCustomerEmail --> CustomerEmailFailed: SMTP error
    SendingCustomerEmail --> Success: Customer email sent
    
    CustomerEmailFailed --> Error500: Return error
    
    Success --> [*]: Return success response
    Error500 --> [*]: Return error response
    
    note right of EnvVarsMissing
        Fix: Add env vars in Vercel
    end note
    
    note right of AuthenticationFailed
        Fix: Generate new app password
    end note
    
    note right of HotelEmailFailed
        Fix: Check Gmail security settings
    end note
```

## Solution Comparison

```mermaid
flowchart LR
    subgraph Before["Before Fix"]
        A1[.env.local only]
        A2[Password with spaces]
        A3[No Vercel config]
        A4[❌ Production fails]
    end
    
    subgraph After["After Fix"]
        B1[.env.local + Vercel]
        B2[Password without spaces]
        B3[Auto space removal]
        B4[✅ Production works]
    end
    
    Before --> After
    
    style A4 fill:#ff6b6b
    style B4 fill:#51cf66
```

## Testing Flow

```mermaid
flowchart TD
    A[Start Testing] --> B[Test Local Development]
    B --> C{Works?}
    C -->|No| D[Check .env.local]
    C -->|Yes| E[Deploy to Vercel]
    
    D --> F[Fix .env.local]
    F --> B
    
    E --> G[Test /api/test-email]
    G --> H{Success?}
    H -->|No| I[Check Vercel env vars]
    H -->|Yes| J[Test booking flow]
    
    I --> K[Add/fix env vars]
    K --> L[Redeploy]
    L --> G
    
    J --> M{Emails received?}
    M -->|No| N[Check spam folder]
    M -->|Yes| O[✅ Fix Complete]
    
    N --> P{In spam?}
    P -->|Yes| Q[Mark as not spam]
    P -->|No| R[Check Gmail settings]
    
    Q --> O
    R --> S[Regenerate app password]
    S --> K
    
    style O fill:#51cf66
```

## Key Takeaways

### Problem Chain:
1. Gmail app password shown with spaces
2. Password copied with spaces to .env.local
3. .env.local not deployed to production
4. Vercel environment variables not configured
5. Production API has no email credentials
6. Email sending fails with 500 error

### Solution Chain:
1. ✅ Remove spaces from .env.local password
2. ✅ Add automatic space removal in code
3. ⚠️ Configure Vercel environment variables (USER ACTION)
4. ⚠️ Redeploy application (USER ACTION)
5. ✅ Test and verify emails working

### Critical Path:
```
Generate App Password → Remove Spaces → Add to Vercel → Redeploy → Test
```

---

**Note:** All diagrams are in Mermaid format and will render properly in GitHub, VS Code with Mermaid extension, or any Markdown viewer that supports Mermaid.
