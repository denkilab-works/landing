---
title: "Privacy Policy for ZYME"
description: "Privacy policy for the ZYME application"
lastUpdated: "2026-12-27"
---

**Effective Date: December 27, 2026**

## 1. Introduction

ZYME ("we", "us", "our", or "the app") is a nutrition, training and health tracking application developed by Denkilab.

This Privacy Policy explains what information ZYME handles, where it goes, and your rights. The short version: **what you record in ZYME stays on your device, and we cannot see it. The app sends us two things over the internet: which screens are opened, and technical reports about errors.** When you look up a food or save a link in a note, the app also contacts the service or site involved.

## 2. Data Controller

**Denkilab**
Email: info@denkilab.com

For any privacy-related inquiries, please contact us at the email address above.

## 3. Data Storage Philosophy

ZYME is local-first: there is no account, no ZYME server and no ZYME cloud. Your diary, your measurements, your notes and your health data are kept in a database inside the app's private storage on your device.

## 4. Information We Handle

### 4.1 Information Stored on Your Device

| Data Category | Examples |
|---------------|----------|
| **Profile** | Username, avatar photo, phone number, email, birthday, gender, height, activity level, goals |
| **Nutrition** | Food diary, meal plans, recipes, water intake, dietary restrictions, shopping list |
| **Body and health** | Weight, body measurements, steps, sleep (total, deep, light, REM), heart rate |
| **Health annotations** | Mood, energy, digestion, menstrual cycle, free notes |
| **Allergies and intolerances** | The ones you select |
| **Supplements** | The supplements and medications you track |
| **Training** | Workout plans, workout diary, cardio, timers |
| **Habits** | Habits, their history and their reminders |
| **Notes** | Texts, pictures, voice recordings, and the preview of the links you write |

We never receive this data. It leaves your device only in the cases described in Section 4.2.

### 4.2 When Your Data Leaves Your Device

- **Your device's own backup.** If backup is turned on in your phone's settings, Android saves a copy of the app's data (up to 25 MB) to your Google account, and iOS includes it in your iCloud or computer backup. On Android 9 and later the copy is end-to-end encrypted when the device has a screen lock. The copy belongs to your account: we have no access to it. You can turn it off in the system settings
- **Files you create.** You can export a backup of the whole database, or a PDF of a diet or a workout plan, and share it with the app or person you choose. A backup file is not encrypted: whoever has it can read it

### 4.3 Error Reports

When the app hits an error, crashes or freezes, it sends a report through **GlitchTip**, in release builds only. A report contains:

- **What went wrong**: the type and description of the error, the point in the code where it happened, and the last system events before it, such as the app going to the background or the battery level
- **The app and the device**: app version, manufacturer and model, operating system version, screen, memory, free storage, battery level, language and time zone
- **A random installation ID**, created the first time the app runs. It tells us whether ten reports come from ten devices or from one. It is not your advertising ID, it is not shared with other apps, and it is deleted when you uninstall ZYME

At launch the app may also send a short signal that it was opened and, for about one launch in four, how long it took to start.

**The data you record is not meant to be in a report.** The full description of a database error can quote the values that were being saved, so versions of ZYME released after December 27, 2026 keep only its first line, which names the error and not the values. Earlier versions did not do this: please keep the app up to date.

### 4.4 Usage Statistics

Each time a screen of the app opens, it sends an event through **Aptabase**, in release builds only. An event contains:

- The name of the screen and the time, never its content
- The app version, the operating system version and the device language
- A random session number, replaced each time the app starts and after an hour without events

It contains no installation ID and no device model. Aptabase cannot link your visits from one day to the next.

### 4.5 Your IP Address

As with any internet connection, the services in Section 8 receive your IP address when the app contacts them:

- **Aptabase** uses it, in memory only, to work out your country and region and to compute a code that counts unique users for one day. The IP address itself is not stored
- **GlitchTip** shortens it before storing it with a report, so that it no longer points to a single connection

### 4.6 Data We Do NOT Collect

- We do **not** collect what you record in the app
- We do **not** access your location or your contacts
- We do **not** collect your advertising ID
- We do **not** use your data for advertising
- We do **not** sell, rent, or trade any information

## 5. Device Permissions

You can deny any permission and keep using the rest of the app:

| Permission | Purpose |
|------------|---------|
| **Camera** | Take photos for your profile or your notes; scan barcodes |
| **Photos** | Choose existing pictures for your profile or your notes |
| **Microphone** | Record voice notes, only while you are recording |
| **Health data and physical activity** | Read steps, sleep and heart rate from Health Connect (Android) or Apple Health (iOS), and on iOS the workouts you choose to import. ZYME does not write to them |
| **Notifications** | Habit reminders and timers |
| **Internet and network state** | Look up foods, load link previews, manage the subscription, send error reports and usage statistics |
| **Background activity** | Update the home screen widgets, and restore your reminders after a restart |

## 6. Legal Basis for Processing (GDPR)

- **Error reports**: our legitimate interest in keeping the app stable and secure (Article 6(1)(f) GDPR)
- **Usage statistics**: our legitimate interest in knowing which parts of the app are used, with data that does not identify you (Article 6(1)(f) GDPR)
- **Food search, link previews and subscription**: needed to provide the features you use (Article 6(1)(b) GDPR)
- **Health data**: read only with the permission you give, which you can withdraw at any time in the system settings, and processed only on your device (Articles 6(1)(a) and 9(2)(a) GDPR)

No automated decision with legal or similar effects is made about you.

## 7. How the App Uses Information

### 7.1 Local Processing

All nutrition, training and health calculations run on your device.

### 7.2 Food Search (Open Food Facts)

When you search for a food online or scan a barcode, ZYME asks the public [Open Food Facts](https://openfoodfacts.org) database.

- **Data sent**: the words you search or the barcode, and the name of the app
- **Data NOT sent**: your profile, your diary or any identifier of yours

### 7.3 Barcode Scanning

Barcodes are read on your device and the camera image is not sent anywhere. On Android the reader is Google's **ML Kit**, which sends Google technical data about its own operation: device model, app version, performance, errors and an installation identifier.

### 7.4 Link Previews

When you write a link in a note, ZYME downloads the title and the picture of that page from its site, which receives your IP address as if you had opened it in a browser. You can turn this off in Settings, under Privacy.

### 7.5 Subscription

The ZYME subscription is bought and managed through Google Play or the App Store. We never receive your payment details. The app keeps on your device whether the subscription is active.

## 8. Third-Party Services

GlitchTip and Aptabase process data on our behalf and on our instructions, under a data processing agreement. The others act under their own policies.

| Service | Purpose | Data Received | Where | Privacy Policy |
|---------|---------|---------------|-------|----------------|
| GlitchTip (Burke Software and Consulting LLC, USA) | Error reports | Section 4.3, IP address | United States | [glitchtip.com/legal/privacy](https://glitchtip.com/legal/privacy) |
| Aptabase (Technov Solutions SRL, Romania) | Usage statistics | Section 4.4, IP address | European Union | [aptabase.com/legal/privacy](https://aptabase.com/legal/privacy) |
| Open Food Facts (France) | Food lookup | Search words, barcodes, IP address | See their policy | [openfoodfacts.org/privacy](https://world.openfoodfacts.org/privacy) |
| Google ML Kit (Android) | Barcode reader | Section 7.3 | See their policy | [Google Privacy Policy](https://policies.google.com/privacy) |
| Google Play, App Store | Distribution and subscription | Purchase data, handled by the store | See their policy | [Google](https://policies.google.com/privacy), [Apple](https://www.apple.com/legal/privacy/) |
| Health Connect, Apple Health | Source of health data | None: ZYME only reads | On your device | [Google](https://policies.google.com/privacy), [Apple](https://www.apple.com/legal/privacy/) |

The error reporter built into the app is the open source Sentry SDK. It sends its reports to GlitchTip, not to Sentry.

## 9. Data Retention

- **Data on your device**: until you delete it in the app, clear the app's data or uninstall ZYME
- **Device backups and exported files**: until you delete them. Uninstalling the app does not remove them
- **Error reports**: deleted automatically after 90 days at most, and from GlitchTip's backups within a further 35 days
- **Usage statistics**: kept by Aptabase for up to 5 years

## 10. Your Rights (GDPR & Global Privacy Rights)

You have the right to access, correct, delete, restrict and receive a copy of your personal data, to withdraw your consent, and to object to processing.

| Right | How to Exercise |
|-------|-----------------|
| **Data on your device: access, correction, erasure** | Directly in the app, or by uninstalling it |
| **Data on your device: portability** | Export a backup from Settings |
| **Health data: withdraw consent** | Remove the permission in the system settings |
| **Error reports: access, erasure, restriction, objection** | Write to us at the email in Section 2 with your device model and the approximate date and time of the error, so we can find the reports |
| **Usage statistics: objection** | Write to us at the email in Section 2. We cannot trace past events back to you, so we cannot extract or delete yours alone |

You can also lodge a complaint with the data protection authority of the country where you live. In Italy it is the [Garante per la protezione dei dati personali](https://www.garanteprivacy.it).

## 11. Data Security

- The app's database lives in its private storage, which other apps cannot read. Its protection is that of your device: use a screen lock and keep the system updated
- Error reports, usage statistics and food searches travel over encrypted connections (HTTPS). A link preview uses the address you wrote, which may not be encrypted
- Exported backups are not encrypted: keep them somewhere safe

## 12. International Data Transfers

Usage statistics are processed and stored in the European Union.

Error reports are stored in the United States. For users in the European Economic Area and the United Kingdom, the transfer is covered by the European Commission's Standard Contractual Clauses and the UK Addendum, included in [GlitchTip's data processing agreement](https://glitchtip.com/legal/data-processing-agreement).

## 13. Children's Privacy

ZYME is not intended for children under the age of 16, and we do not knowingly collect personal information from them. A parent or guardian who believes a child has used ZYME can contact us at the email in Section 2.

## 14. Changes to This Privacy Policy

We may update this Privacy Policy from time to time. Changes will be indicated by updating the "Last Updated" date at the top of this policy.

- **December 27, 2026**: added usage statistics, notes, training, habits, link previews, barcode reader, subscription and device backup; corrected what error reports contain and where they are stored; removed device-to-device sync, which the app no longer has
- **February 15, 2026**: first version

## 15. Google Play Data Safety Disclosure

| Category | Collected? | Shared? | Purpose |
|----------|------------|---------|---------|
| Personal info, health and fitness, photos, audio | No (on your device only) | No | N/A |
| Financial info | No (handled by the store) | No | N/A |
| Approximate location (country and region, from the IP address) | Yes | No | Analytics |
| App activity (app interactions: screens opened) | Yes | No | Analytics |
| App activity (in-app search history: food searches) | Yes | Yes (Open Food Facts) | App functionality |
| App info and performance (crash logs, diagnostics) | Yes | No | Analytics |
| Device or other IDs (random installation IDs) | Yes | No | Analytics |

The data is encrypted in transit, and you can request its deletion as described in Section 10.

## 16. Contact Us

If you have any questions, concerns, or requests regarding this Privacy Policy or ZYME's data practices, please contact us at:

**Denkilab**
Email: info@denkilab.com

We will respond to your inquiry within 30 days.

## 17. Summary

- **Local-first**: what you record stays on your device, and in your own device backup if you use one
- **Error reports**: technical details about the error and the device, with a random installation ID, deleted after 90 days at most
- **Usage statistics**: which screens are opened, without an ID that follows you from day to day
- **Food search and link previews**: the app contacts Open Food Facts or the linked site only for what you look up or write
- **No ads, no account, nothing sold**

---

*This privacy policy is provided in compliance with the General Data Protection Regulation (GDPR), Google Play Developer Program Policies, and Apple App Store Guidelines.*
