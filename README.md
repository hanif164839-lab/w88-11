# W88 Landing Page

W88 অফিসিয়াল অ্যাপ ল্যান্ডিং পেজ (React + Vite + Tailwind CSS)।

## লোকাল রান করা

```bash
npm install
npm run dev
```

## প্রোডাকশন বিল্ড

```bash
npm run build
```

## GitHub থেকে Vercel-এ ডিপ্লয় করার নিয়ম

1. এই প্রজেক্টটি আপনার **GitHub** অ্যাকাউন্টে একটি নতুন রিপোজিটরিতে পুশ করুন।
2. [Vercel](https://vercel.com)-এ লগইন করে **Add New → Project** এ ক্লিক করুন।
3. আপনার GitHub রিপোজিটরিটি সিলেক্ট করে **Import** করুন।
4. Vercel স্বয়ংক্রিয়ভাবে `vercel.json` থেকে নিচের সেটিংস নিয়ে নেবে:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. কোনো Environment Variable দেওয়ার প্রয়োজন নেই — সরাসরি **Deploy** বাটনে ক্লিক করুন।
