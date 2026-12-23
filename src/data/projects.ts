import { asset, type Audience } from './portfolio';

export type Shot = { src: string; alt: string; w: number; h: number; phone?: boolean };

export type Project = {
  /** Also the page's address: #/pearl-enclave */
  id: string;
  title: string;
  line: string;
  status: string;
  built: string;
  made: string;
  live: string;
  liveNote: string;
  /** Left out when the code is private. */
  code?: string;
  colours: { back: string; text: string; key: string; onKey: string };
  told: Record<Audience, string>;
  cover: Shot;
  second: Shot;
  /** Shown under the pictures when the people in them are made up. */
  sample?: string;
  story: {
    what: string[];
    problem: string;
    steps: { title: string; text: string; shot?: Shot }[];
    hard: { title: string; text: string }[];
    numbers: { count: string; of: string }[];
    tryIt: string[];
    notYet: string[];
    with: { name: string; does: string }[];
  };
};

const wide = (name: string, alt: string, w = 1600, h = 1000): Shot => ({ src: asset(`work/${name}.webp`), alt, w, h });
const phone = (name: string, alt: string): Shot => ({ src: asset(`work/${name}.webp`), alt, w: 780, h: 1688, phone: true });

export const projects: Project[] = [
  {
    id: 'pearl-enclave',
    title: 'Pearl Enclave',
    line: 'The app that a real apartment building runs on.',
    status: 'In use in a real building',
    built: 'November to December 2026',
    made: 'Next.js, TypeScript, PostgreSQL, Android',
    live: 'https://pearl-enclave.vercel.app',
    liveNote: 'Residents have to sign in, so the live link opens the sign-in page.',
    colours: { back: '#fdc72f', text: '#18130a', key: '#18130a', onKey: '#fdc72f' },
    told: {
      recruiter:
        'Residents, the guard and the committee of a real apartment building use this app. It covers visitors at the gate, complaints, monthly bills, rent and the building’s accounts. I built the website, the database and the Android app, and I still update it.',
      engineer:
        'Six kinds of users share one PostgreSQL database. The access rules sit inside the database, on all 15 tables, so a tenant who skips the app and calls the API still gets nothing about another flat. 40 automated checks test who can see and change what.',
      customer:
        'A visitor scans a poster at the gate and fills a short form. The guard sees it at once, and the flat can allow or refuse the visit on the phone. Bills, rent, complaints and every rupee the building spends are in the same place.',
    },
    cover: wide('pearl-gate', 'The guard’s screen: visitors who filled the QR form, who is waiting at the gate, and a form to log a visitor'),
    second: phone('pearl-allow', 'The resident’s phone: a visitor is waiting, with the buttons Allow entry and Refuse'),
    sample: 'These are the app’s real screens. The people and numbers in them are made up.',
    story: {
      what: [
        'Pearl Enclave is an app for one apartment building. Residents, the security guard and the committee sign in to the same app, and each of them gets their own version of it.',
        'It runs in the browser and as an Android app, on one shared database.',
      ],
      problem:
        'Running a building is a lot of small jobs. Who is at the gate? Which flat has paid? What did the lift repair cost? When does the rent agreement end? Each job involves different people, and some of it is private. Your neighbour should not see your rent.',
      steps: [
        {
          title: 'A visitor arrives',
          text: 'The visitor scans a QR poster at the entrance and fills a short Google Form. The answers land in a private Google Sheet, and the app reads that sheet through the Google Sheets API. The guard sees the entry on the Visitors page without typing anything, and can also log a visitor by hand.',
          shot: wide('pearl-gate', 'The guard’s Visitors page with the QR form entries on top and the gate log below'),
        },
        {
          title: 'The flat decides',
          text: 'The resident opens the app and taps Allow entry or Refuse. The page updates on its own while it is open. The guard marks when the visitor goes in and when they leave, so the building knows who is inside.',
          shot: phone('pearl-allow', 'A visitor waiting at the gate on the resident’s phone, with the buttons Allow entry and Refuse'),
        },
        {
          title: 'The monthly bill gets paid',
          text: 'An admin raises the maintenance bill for every flat in one go. A resident pays by UPI and enters the payment reference. An admin checks it, then accepts it or rejects it with a reason. Nothing counts as paid until a person has checked it.',
          shot: wide('pearl-bills', 'The admin’s Maintenance page with three payments waiting to be accepted or rejected'),
        },
        {
          title: 'Everyone sees the accounts',
          text: 'Accepted payments and every expense end up on one page: collected, spent and left over, month by month. Any resident can open it.',
          shot: wide('pearl-accounts', 'The Society accounts page: money collected, spent and the balance, month by month'),
        },
        {
          title: 'Owner and tenant settle the rent',
          text: 'Only the owner and the tenant of a flat can open its rent page. The owner can propose a new rent, and the tenant accepts it or says no. Every morning at 9 a job looks for rent that is due or late and for agreements about to end, and sends each reminder once, by phone notification and email.',
          shot: wide('pearl-rent', 'The owner’s Rent page: the agreement, this month’s payment and a proposed rent change'),
        },
        {
          title: 'The right people get the right role',
          text: 'Everyone starts as a Member. An admin then makes them a Tenant, an Owner or a Security Guard and picks their flat. Only the Super Admin can create another Admin. Every change of role is written down.',
          shot: wide('pearl-people', 'The People and roles page where an admin gives each person a role and a flat'),
        },
      ],
      hard: [
        {
          title: 'Hiding a button protects nothing',
          text: 'Anyone who knows how can call the database without opening the app. So the rules live inside PostgreSQL itself, on all 15 tables. If a tenant asks for another flat’s bills, the database returns nothing. I wrote 40 checks for this, such as “a guard cannot answer for a flat” and “an admin cannot create another admin”.',
        },
        {
          title: 'Every page took the long way round',
          text: 'The database was in Mumbai and the server was not. A page asks the database several times, so every visit waited on that distance. I moved the server to Mumbai, next to the database.',
        },
        {
          title: 'The UPI ID that would not save',
          text: 'My check for UPI IDs allowed up to 256 characters. PostgreSQL stops at 255 repeats in a pattern, so the check itself failed and no UPI ID could be saved. The fix was one number.',
        },
      ],
      numbers: [
        { count: '15', of: 'tables, each with its own access rules' },
        { count: '40', of: 'automated checks on who can see and change what' },
        { count: '6', of: 'roles, from Member to Super Admin' },
        { count: '34', of: 'updates between 24 November and 23 December' },
      ],
      tryIt: [
        'The live link opens the sign-in page. Only people of the building get a role after that, so the pictures on this page show the inside.',
        'The code is private.',
      ],
      notYet: [
        'A waiting visitor does not send a notification to the flat yet. The resident has to open the app.',
        'There is no iPhone app. On an iPhone it runs in the browser.',
      ],
      with: [
        { name: 'Next.js and TypeScript', does: 'the website' },
        { name: 'PostgreSQL on Supabase', does: 'data, sign-in and access rules' },
        { name: 'Java', does: 'the Android app around the website, with notifications' },
        { name: 'Google Sheets API', does: 'entries from the gate form' },
        { name: 'Firebase and Brevo', does: 'phone notifications and email' },
        { name: 'Vercel', does: 'hosting and the 9 am job' },
      ],
    },
  },
  {
    id: 'bulk-order-desk',
    title: 'Bulk Order Desk',
    line: 'Reads an order message, works out the price, drafts the reply.',
    status: 'Demo with made-up shops and orders',
    built: 'December 2026',
    made: 'JavaScript, PostgreSQL, Python, Cloudflare',
    live: 'https://bulk-order-desk.humdono.workers.dev',
    liveNote: 'No sign-in. Whatever you change stays in your own browser.',
    code: 'https://github.com/govindtech-official/bulk-order-desk',
    colours: { back: '#26339a', text: '#ffffff', key: '#ffe382', onKey: '#141b55' },
    told: {
      recruiter:
        'Caterers and gift shops get big orders as loose messages. This demo reads the message, prices it from the shop’s own list and drafts the reply. A person approves it before it goes out. On 258 test messages it read 241 right, handed 17 to a person and got none wrong.',
      engineer:
        'The first version, written with AI, made no wrong quote on 30 easy messages. I added 98 harder ones and 18 quotes were wrong: “3 dozen cookies” had become 36 trays. I fixed every cause and tested again on new messages. All the pricing is SQL, so any quote can be traced.',
      customer:
        'Karen writes that she needs lunch for 35 on Tuesday, at about $15 a head. The desk underlines what it understood, works out $507.50 and writes the answer. You read it, change what you like and send it. If it is not sure, it stops and asks you.',
    },
    cover: wide('desk-order', 'The desk: a customer’s message with the quantity, date and budget underlined, the quote next to it and the drafted reply'),
    second: phone('desk-phone', 'The same desk on a phone'),
    story: {
      what: [
        'Caterers and gift shops get large orders as messages: “Hi, we need lunch for 35 people on Tuesday, December 29. Budget is about $15 a head.”',
        'This desk reads the message, works out the price from the shop’s own price list and drafts the reply. A person approves everything before it goes out.',
      ],
      problem:
        'A late answer loses the order. A wrong price loses money. And real messages are untidy: “next Friday”, “20 kids + 4 teachers”, or half in Hindi and half in English.',
      steps: [
        {
          title: 'It reads the message',
          text: 'Plain rules pick out the item, the quantity, the date and the budget, in English and in Hinglish. The customer’s own words are underlined, so you can see where each number came from.',
          shot: wide('desk-order', 'A message with “35 people”, “Tuesday, December 29” and “$15 a head” underlined, the quote and the drafted reply'),
        },
        {
          title: 'It checks before it answers',
          text: 'Is the quantity clear? Is there enough time? Is the order too small, or too large to accept without a call? If something is missing, the desk drafts a question to the customer. Allergies, complaints, discounts and custom work always go to a person.',
        },
        {
          title: 'SQL works out the price',
          text: 'Price breaks, delivery and the minimum order are worked out in PostgreSQL. The shop can change a price on the Setup page, and quotes that were already sent keep the old one.',
          shot: wide('desk-setup', 'The Setup page with the price list and the shop’s rules'),
        },
        {
          title: 'A person approves',
          text: 'The reply is a draft. You can edit it, approve it or write your own. The desk plans reminders for days 1, 3 and 5, and stops as soon as the customer answers.',
        },
        {
          title: 'The owner gets a weekly report',
          text: 'How many customers had an answer within the hour, which reply was late and why, and how much was confirmed. On the Data page you can ask the same database your own question in SQL.',
          shot: wide('desk-report', 'The weekly report: five of six customers had a reply within one hour, and the reason for the late one'),
        },
      ],
      hard: [
        {
          title: 'It looked finished, and it was wrong',
          text: 'The first version gave no wrong quote on 30 easy messages. Then I wrote 98 harder ones and 18 quotes were wrong. “3 dozen cookies” became 36 trays. “20 kids + 4 teachers” became lunch for 4. I listed the causes, fixed them, and kept writing new messages: 7 wrong in the next 60, then none in the 40 after that.',
        },
        {
          title: 'Teaching it to stop',
          text: 'A wrong quote costs the shop money. Handing a message to a person costs a minute. So the desk stops whenever it is not sure. In the latest run of 258 messages it read 241 right, passed 17 to a person and got none wrong. Every message and its result is on the Accuracy page.',
        },
        {
          title: 'A price list with a mistake in it',
          text: 'The price list comes in through a Python script. It refuses the whole list if a price is missing, is not a number, or goes up when you buy more, and it prints every price that changed.',
        },
      ],
      numbers: [
        { count: '258', of: 'test messages, all made up' },
        { count: '241', of: 'read right' },
        { count: '17', of: 'handed to a person' },
        { count: '0', of: 'wrong quotes in the latest run' },
      ],
      tryIt: [
        'Open the desk and pick a message. Press “Correct the order” to change the quantity and watch the price and the reply follow. Then open Accuracy to see every test message.',
        '“Start over” in the bottom bar puts everything back.',
      ],
      notYet: [
        'No real shop uses it yet.',
        'It is not connected to WhatsApp or an inbox. Approving a reply copies it, or opens it in WhatsApp or email.',
        'The rules know the words of two shops. A new shop needs its own test messages first.',
      ],
      with: [
        { name: 'JavaScript', does: 'the reader and the page, without a framework' },
        { name: 'PostgreSQL', does: 'prices, quotes, reminders and the report' },
        { name: 'Python', does: 'price list import and the accuracy test' },
        { name: 'Cloudflare Workers', does: 'hosting' },
      ],
    },
  },
  {
    id: 'sports-world',
    title: 'Sports World',
    line: 'A sports shop online, with a studio to design your own jersey.',
    status: 'Live, with sample products',
    built: 'September to November 2026',
    made: 'Node.js, JavaScript, MongoDB, Google sign-in',
    live: 'https://sports-world-xe7d.onrender.com',
    liveNote: 'It runs on a free server that sleeps, so the first page can take a minute.',
    code: 'https://github.com/govindtech-official/Sports-World',
    colours: { back: '#0f3d29', text: '#f4f2e9', key: '#a5ea58', onKey: '#0b2a1c' },
    told: {
      recruiter:
        'A complete online store: products, cart, coupons, orders, stock and an admin app that installs on an Android phone. The best part is the jersey studio. You pick the colours, add a name and a number, and the price follows as you design.',
      engineer:
        'Plain Node.js and MongoDB, with no framework on the server. An order, its coupon and its stock change in one transaction, so two people cannot both buy the last racket. Each stock change is stored with the old count, the new count, the reason and the person.',
      customer:
        'Pick a fit and your colours, type a name and a number, and check the front, the back and both sleeves. The total updates while you design. Pay on delivery, or pay by UPI and attach the screenshot to your order.',
    },
    cover: wide('sports-jersey', 'The jersey studio: a maroon jersey with the name GOVIND and the number 07, and the price on the right'),
    second: phone('sports-phone', 'The jersey studio on a phone'),
    story: {
      what: [
        'Sports World is an online store for sports equipment and team jerseys. It has what a shop needs from end to end: products, cart, coupons, orders and stock, and an admin app for the people who run it.',
        'The part I like most is the jersey studio, where you design a kit and see the price while you do it.',
      ],
      problem:
        'A team jersey is hard to order in words. Which red? Which letters? Where does the number go? And for the shop, the difficult part starts after the order. Has the money arrived? Is the item still there?',
      steps: [
        {
          title: 'Design the jersey',
          text: 'Pick a fit, a pattern and the colours. Add a name and a number, your own text, a logo or a drawing, on the front, the back and both sleeves. Every piece can be moved, resized and turned. Undo works, and you can download a picture of the result.',
          shot: wide('sports-jersey', 'A maroon jersey with GOVIND and 07 on the back, made in the studio'),
        },
        {
          title: 'See the price while you design',
          text: 'The plain jersey has a base price, and each printed side adds a little. The total on the right changes as you go, so the cart holds no surprise.',
          shot: wide('sports-colours', 'The colour and pattern options next to the jersey, with the total on the right'),
        },
        {
          title: 'Place the order',
          text: 'Sign in with Google, use a coupon if you have one, and choose cash on delivery or UPI. For UPI you enter the payment reference and attach the screenshot.',
        },
        {
          title: 'The shop checks the payment',
          text: 'The order waits until an admin has looked at the reference and the screenshot and marked the payment as verified or rejected.',
        },
        {
          title: 'The stock count stays honest',
          text: 'Each order takes its items out of stock and writes a line in the stock history: old count, new count, reason, person and time. If a number looks wrong, you can find the order or the edit behind it.',
        },
        {
          title: 'It fits a phone',
          text: 'The studio works on a small screen too. The people who run the shop have an admin app that installs on an Android phone. It shows revenue, orders and items running low, and it exports CSV reports of sign-ins and product views.',
          shot: phone('sports-phone', 'The jersey studio on a phone screen'),
        },
      ],
      hard: [
        {
          title: 'Two buyers, one racket',
          text: 'If two people order the last item at the same moment, only one order may go through. The order, the coupon and the stock change together in one MongoDB transaction, and the stock only drops if enough is left. If any step fails, nothing is saved.',
        },
        {
          title: 'A server that forgets',
          text: 'The store began with SQLite, which is a file on the server. On a free server that file is gone after a restart. I moved everything to MongoDB, including product photos and payment screenshots, so a restart loses nothing.',
        },
        {
          title: 'Print that looks like cloth',
          text: 'A name pasted on a flat picture looks fake. The studio draws the folds, the stitching and the shade over the print, and it follows the neck, the sleeves and the fit you picked.',
        },
      ],
      numbers: [
        { count: '4', of: 'sides to design: front, back and both sleeves' },
        { count: '8', of: 'patterns and 11 lettering styles' },
        { count: '3', of: 'kinds of accounts: customer, admin, super admin' },
        { count: '22', of: 'updates between September and November' },
      ],
      tryIt: [
        'Give the first page up to a minute. The free server sleeps when nobody visits.',
        'Then open Customize and type your own name. Designing needs no sign-in. Ordering does.',
      ],
      notYet: [
        'The products are samples until a shop adds its own stock.',
        'There is no payment gateway. A person checks each UPI payment.',
      ],
      with: [
        { name: 'Node.js', does: 'the server, without a framework' },
        { name: 'MongoDB', does: 'products, orders, stock and uploaded pictures' },
        { name: 'Fabric.js', does: 'moving and editing pieces on the jersey' },
        { name: 'Google sign-in', does: 'accounts, with no passwords to store' },
        { name: 'Render', does: 'hosting' },
      ],
    },
  },
  {
    id: 'eveora',
    title: 'Eveora',
    line: 'Event booking where a ticket exists only after the payment is checked.',
    status: 'Live, payments in demo mode',
    built: 'November 2026, in two days',
    made: 'JavaScript, HTML, CSS, Firebase',
    live: 'https://eveora.vercel.app',
    liveNote: 'Look around without signing in. Please do not send money, the payment step is a demo.',
    code: 'https://github.com/govindtech-official/EventSphere',
    colours: { back: '#eee4d3', text: '#251c12', key: '#251c12', onKey: '#f0dcae' },
    told: {
      recruiter:
        'An event booking site I built in two days for a web design task. People find an event, book seats, pay by UPI and get a ticket with a QR code. An admin checks each payment before the ticket is issued.',
      engineer:
        'There is no server of my own. The browser talks to Firestore, and Firestore’s security rules do the checking: one payment reference can back only one active booking, only an admin can approve, and a guest reads only their own bookings.',
      customer:
        'Find an event, choose your seats, pay by UPI and upload the screenshot. Once the organiser approves it, your ticket appears under My Bookings. You can also send in an event of your own.',
    },
    cover: wide('eveora-list', 'Upcoming events on Eveora in the dark theme, with search, filters and event cards'),
    second: phone('eveora-phone', 'An event on a phone: date, time, venue, seats and price'),
    story: {
      what: [
        'Eveora is a website for finding events and booking a place. Paid bookings go through UPI, and a ticket exists only after a person has checked the payment.',
        'I built it on 3 and 4 November 2026 for K Explore, a web design task.',
      ],
      problem:
        'Small events often take the money by UPI and ask for a screenshot. The same screenshot can be sent twice, the amount can be wrong, and somebody has to remember who has paid.',
      steps: [
        {
          title: 'Find an event',
          text: 'Search by name, venue or city, filter by type, and sort by date, price or name. The site has a light and a dark theme.',
          shot: wide('eveora-list', 'Search, filters and event cards in the dark theme'),
        },
        {
          title: 'Open it',
          text: 'Each event shows the date, the venue, the seats left, the price, the host and a countdown to the start.',
          shot: wide('eveora-event', 'An event with its date, time, venue, seats, price and countdown', 1556, 1620),
        },
        {
          title: 'Pay and send the proof',
          text: 'The form shows the amount, a UPI QR code and the UPI ID. After paying, the guest enters the payment reference and uploads the screenshot. The booking is saved as “Under verification”. No ticket exists yet.',
          shot: wide('eveora-steps', 'The site’s own steps: sign in, pay by UPI, submit proof, receive your ticket', 1096, 1180),
        },
        {
          title: 'An admin checks it',
          text: 'The admin compares the reference and the screenshot, then approves the booking or rejects it with a reason. The page points out amounts that do not match the price and references that were used before.',
        },
        {
          title: 'The ticket appears',
          text: 'After approval the guest finds a ticket with an ID and a QR code under My Bookings. Only approved tickets count towards the seats.',
        },
        {
          title: 'Anyone can host',
          text: 'A signed-in guest can send in an event. Only that guest and the admins see it until an admin approves it.',
        },
      ],
      hard: [
        {
          title: 'One payment, one booking',
          text: 'Every payment reference is stored as a record of its own. If someone uses it for a second booking, the database refuses, even when the request does not come from the website.',
        },
        {
          title: 'No server to hide behind',
          text: 'The page talks to the database directly, so nothing in the page can be trusted. The rules sit in Firestore: what a new booking must contain, who may read it, and that a guest can never approve their own payment.',
        },
      ],
      numbers: [
        { count: '2', of: 'days from the first version to the approval system' },
        { count: '3', of: 'roles: guest, admin and super admin' },
        { count: '1', of: 'active booking for each payment reference' },
        { count: '5', of: 'tickets at most in one booking' },
      ],
      tryIt: [
        'Search for an event and open it. That needs no sign-in.',
        'Booking asks for a Google sign-in. The payment step is in demo mode, so please do not send money.',
      ],
      notYet: ['The events that come with the site are samples.', 'A person checks every payment. There is no payment gateway.'],
      with: [
        { name: 'HTML, CSS and JavaScript', does: 'the whole site, with no build step' },
        { name: 'Firebase', does: 'Google sign-in, data and access rules' },
        { name: 'Vercel', does: 'hosting' },
      ],
    },
  },
];
