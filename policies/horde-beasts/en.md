---
title: "Privacy Policy for HordeBeasts"
description: "Privacy policy for the HordeBeasts game"
lastUpdated: "2026-12-27"
---

**Effective Date: December 27, 2026**

## 1. Introduction

HordeBeasts ("we", "us", "our", or "the game") is a tower defence game for Android developed by Denkilab. It is sold as a one-time paid download, with no ads, no in-app purchases and no accounts.

This Privacy Policy explains what information HordeBeasts handles, where it goes, and your rights. The short version: **your matches, your rating and your maps stay on your device. The game sends us two things over the internet: which screens are opened, and a technical report when something breaks.** Neither contains your name, your contacts or anything you type or draw.

## 2. Data Controller

**Denkilab**
Email: info@denkilab.com

For any privacy-related inquiries, please contact us at the email address above.

## 3. Data Storage Philosophy

HordeBeasts has no game server and no cloud save: every match runs on your device, or between two devices on the same Wi-Fi. We collect only what we need to find crashes and to understand which parts of the game are used, and we never use it for advertising or to build a profile of you.

## 4. Information We Handle

### 4.1 Information Stored Locally on Your Device

The game keeps a small settings file inside its private app storage, readable only by HordeBeasts:

| Data | Purpose |
|------|---------|
| **Player rating** | Your single-player skill rating, used to adapt the computer opponent's difficulty |
| **Sound preference** | Whether audio is muted |
| **Rules card preference** | Whether the "Don't show this again" box on the rules card was ticked |
| **Custom map** | The battlefield layout you drew in the map editor, if any |

**This file is never sent to us.** A custom map is sent to the other player's device when you host a LAN match on it (see Section 7.2).

Next to it, the crash reporter keeps a random installation ID and any report still waiting to be sent.

### 4.2 Crash and Error Reports

When the game crashes, freezes or hits an internal error, it sends a report through **GlitchTip**. If the game has crashed or the device is offline, the report is sent the next time you play. A report contains:

- **What went wrong**: the error, the point in the code where it happened, and the last technical messages and system events before it, such as the game going to the background or the battery level
- **The game**: its version, and how it was installed (from a store or not)
- **The device**: manufacturer and model, Android version, processor and graphics chip, screen, memory, free storage, battery level, whether it is online, and whether it is rooted or an emulator
- **Language and time zone**
- **A random installation ID**, created by the crash reporter the first time the game runs. It tells us whether ten reports come from ten devices or from one. It is not your advertising ID, it is not shared with other apps, and it is deleted when you uninstall the game

### 4.3 Usage Statistics

Each time a screen of the game opens (title screen, battle, LAN menu, map editor), it sends an event through **Aptabase**. An event contains:

- The name of the screen and the time
- The game version, the Android version and the device language
- A random session number, replaced each time the game starts and after an hour without events

It contains no installation ID and no device model. Aptabase cannot link your visits from one day to the next.

### 4.4 Your IP Address

As with any internet connection, both services receive your IP address when the game contacts them:

- **Aptabase** uses it, in memory only, to work out your country and region and to compute a code that counts unique players for one day. The IP address itself is not stored
- **GlitchTip** shortens it before storing it with a report, so that it no longer points to a single connection

### 4.5 Data We Do NOT Collect

- We do **not** collect names, email addresses, phone numbers or any contact details
- We do **not** access your GPS location, contacts, photos or files
- We do **not** collect your advertising ID or hardware identifiers such as the IMEI
- We do **not** collect your rating, your maps or what you do inside a match
- We do **not** use advertising SDKs
- We do **not** sell, rent, or trade any information
- We do **not** require an account or a login

## 5. Device Permissions

| Permission | Purpose | Required? |
|------------|---------|-----------|
| **Internet** | Send crash reports and usage statistics, and talk to the other device during a LAN match. Android requires this permission for local Wi-Fi connections too | The game plays without a connection; LAN play needs a local network |
| **Network state** | Check whether a network is available | Same as above |
| **Wi-Fi multicast** | Let the game receive local broadcast packets so devices on the same Wi-Fi can find each other | LAN play only |

Single-player matches against the computer work with no network at all.

## 6. Legal Basis for Processing (GDPR)

- **Crash and error reports**: our legitimate interest in keeping the game working on the devices it is sold for (Article 6(1)(f) GDPR)
- **Usage statistics**: our legitimate interest in knowing which parts of the game are used, with data that does not identify you (Article 6(1)(f) GDPR)
- **Local settings and LAN play**: needed to provide the game you bought (Article 6(1)(b) GDPR)

No automated decision with legal or similar effects is made about you.

## 7. How the Game Uses Information

### 7.1 Local Processing

All gameplay — the battle simulation, the computer opponent and the rating calculation — runs entirely on your device.

### 7.2 Local Multiplayer (LAN)

HordeBeasts lets two players on the **same local Wi-Fi network** play against each other.

- **Discovery**: a device looking for a match sends a local broadcast on the Wi-Fi network; a device hosting a match answers with a random four-symbol emblem (a single number) so both players can confirm they picked the right host
- **During the match**: the two devices exchange the random seed and the map that start the match, the moves each player makes (which monster was summoned, which tower was built or upgraded), and a check number that confirms both devices agree on the state of the match
- **No external servers**: match traffic goes directly from one device to the other on your local network. It is never routed through us or any third party
- **What the other device sees**: like any local network connection, the other device learns your device's local network (LAN) address. The game does not store it
- **User-initiated**: the local network is used only while you are in the LAN menu or in a LAN match

## 8. Purchases

HordeBeasts is a paid app. The purchase is handled entirely by **Google Play**. We never receive your payment details; Google may share with us aggregated sales reports as part of its standard developer services. Google's handling of your data is governed by the [Google Privacy Policy](https://policies.google.com/privacy).

## 9. Third-Party Services

GlitchTip and Aptabase process data on our behalf and on our instructions, under a data processing agreement.

| Service | Purpose | Data Received from the Game | Where | Privacy Policy |
|---------|---------|-----------------------------|-------|----------------|
| GlitchTip (Burke Software and Consulting LLC, USA) | Crash and error reports | Section 4.2, IP address | United States | [glitchtip.com/legal/privacy](https://glitchtip.com/legal/privacy) |
| Aptabase (Technov Solutions SRL, Romania) | Usage statistics | Section 4.3, IP address | European Union | [aptabase.com/legal/privacy](https://aptabase.com/legal/privacy) |
| Google Play | Distribution and purchase | None | See their policy | [Google Privacy Policy](https://policies.google.com/privacy) |

The crash reporter built into the game is the open source Sentry SDK. It sends its reports to GlitchTip, not to Sentry.

## 10. Data Retention

- **Local settings, installation ID and unsent reports**: until you clear the app's data or uninstall the game
- **Crash and error reports**: deleted automatically after 90 days at most, and from GlitchTip's backups within a further 35 days
- **Usage statistics**: kept by Aptabase for up to 5 years

## 11. Your Rights (GDPR & Global Privacy Rights)

You have the right to access, correct, delete, restrict and receive a copy of your personal data, and to object to its processing.

| Right | How to Exercise |
|-------|-----------------|
| **Local data: access and erasure** | Clear the app's storage in Android settings, or uninstall the game |
| **Crash reports: access, erasure, restriction, objection** | Write to us at the email in Section 2 with your device model and the approximate date and time of the crash, so we can find the reports |
| **Usage statistics: objection** | Write to us at the email in Section 2. We cannot trace past events back to you, so we cannot extract or delete yours alone |

You can also lodge a complaint with the data protection authority of the country where you live. In Italy it is the [Garante per la protezione dei dati personali](https://www.garanteprivacy.it).

## 12. Data Security

- The settings file lives in the app's private sandbox, protected by Android, and is excluded from Android's cloud backup
- Crash reports and usage statistics travel over encrypted connections (HTTPS)
- LAN match traffic stays within your local network and is not encrypted; we recommend playing LAN matches only on networks you trust

## 13. International Data Transfers

Usage statistics are processed and stored in the European Union.

Crash and error reports are stored in the United States. For users in the European Economic Area and the United Kingdom, the transfer is covered by the European Commission's Standard Contractual Clauses and the UK Addendum, included in [GlitchTip's data processing agreement](https://glitchtip.com/legal/data-processing-agreement).

## 14. Children's Privacy

HordeBeasts does not ask anyone, including children, for personal information. The game has no chat, no accounts, no ads and no way to contact or identify other players beyond the local network match described in Section 7.2. The crash reports and usage statistics described in Section 4 are the same for every player, and we have no way of knowing a player's age. A parent or guardian can contact us at the email in Section 2 with any request.

## 15. Changes to This Privacy Policy

We may update this Privacy Policy from time to time. Changes will be indicated by updating the "Last Updated" date at the top of this policy.

- **December 27, 2026**: added crash reports and usage statistics. Versions of the game released before this date send neither
- **December 5, 2026**: first version

## 16. Google Play Data Safety Disclosure

| Category | Collected? | Shared? | Purpose |
|----------|------------|---------|---------|
| Personal info | No | No | N/A |
| Financial info | No (handled by Google Play) | No | N/A |
| Approximate location (country and region, from the IP address) | Yes | No | Analytics |
| App activity (app interactions: screens opened) | Yes | No | Analytics |
| App info and performance (crash logs, diagnostics) | Yes | No | Analytics |
| Device or other IDs (random installation ID) | Yes | No | Analytics |

"Shared" is "No" because GlitchTip and Aptabase only process the data on our behalf. The data is encrypted in transit, and you can request its deletion as described in Section 11.

## 17. Contact Us

If you have any questions about this Privacy Policy or HordeBeasts' data practices, please contact us at:

**Denkilab**
Email: info@denkilab.com

We will respond to your inquiry within 30 days.

## 18. Summary

- **Crash reports**: technical details about the error and the device, with a random installation ID, deleted after 90 days at most
- **Usage statistics**: which screens are opened, without an ID that follows you from day to day
- **No ads, no accounts, no profiling, nothing sold**
- **One-time purchase** handled by Google Play
- **LAN play**: optional, device-to-device on your own Wi-Fi
- **Local settings** (rating, sound, custom map) are never sent to us and disappear on uninstall

---

*This privacy policy is provided in compliance with the General Data Protection Regulation (GDPR) and Google Play Developer Program Policies.*
