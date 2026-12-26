# Skylark — Messaging App UI Prototype

A university final project: a **UI prototype** of a messaging app with **20 connected screens**,
built with **React Native + Expo (TypeScript)**. The layout follows the style of Telegram for Android
(top app bar, chat list, message bubbles, floating action button), with its own app name, logo and colors.

- No backend, database, real SMS or messaging API.
- All people, chats, messages and photos are **fictional mock data**.
- Data is kept **in memory** while the app runs and resets when the app restarts.
- Chat contents (messages, captions, posts) are in Arabic; the app's buttons and labels are in English.

---

## Requirements

- [Node.js](https://nodejs.org) (LTS version, v20 or newer)
- An Android phone with the **Expo Go** app (from Google Play), **or** an Android emulator (Android Studio)
- The phone and the computer on the **same Wi-Fi network**
- Internet on the phone (the sample photos are loaded from picsum.photos)

## Setup

```bash
# 1. go into the project folder
cd telegram-clone

# 2. install the packages
npm install
```

## How to run

```bash
npx expo start
```

Then:

- **On a phone:** open **Expo Go** → *Scan QR code* → scan the QR code shown in the terminal.
- **On an Android emulator:** start the emulator, then press **`a`** in the terminal.

Useful keys while the server is running: **`r`** reload the app, **`m`** open the developer menu,
**`Ctrl + C`** stop the server.

If the phone cannot connect, allow Node.js through the Windows firewall, or run `npx expo start --tunnel`.

> The icons use Material Symbols through `expo-symbols`, so they appear on **Android** (the target
> platform of this project) and on the web. They are not shown on iOS.

## Demo verification code

On the *Verification Code* screen, enter:

```
12345
```

Any other 5-digit code shows an error message.

---

## Screens

| #  | Screen | File (`src/app/`) | How to reach it |
|----|--------|-------------------|-----------------|
| 1  | Welcome | `index.tsx` | App start |
| 2  | Phone Number | `phone.tsx` | Welcome → *Start Messaging* |
| 3  | Verification Code | `verify.tsx` | Phone Number → ➜ button |
| 4  | Chat List | `chats.tsx` | After the correct code |
| 5  | Global Search | `search.tsx` | Chat List → 🔍 |
| 6  | Contacts | `contacts.tsx` | Chat List → ☰ → *Contacts* |
| 7  | New Message | `new-message.tsx` | Chat List → ✏️ button |
| 8  | Private Chat | `chat/[id].tsx` | Tap a private chat or a contact |
| 9  | Contact Profile | `profile/[id].tsx` | Private Chat → tap the name |
| 10 | Shared Media | `media/[id].tsx` | Contact Profile or Group Info → *Shared Media* |
| 11 | Media Viewer | `viewer/[id].tsx` | Tap a photo (Shared Media, chat or channel) |
| 12 | Group Chat | `group/[id].tsx` | Tap a group in the Chat List |
| 13 | Group Info | `group-info/[id].tsx` | Group Chat → tap the name |
| 14 | New Group: Select Members | `new-group.tsx` | New Message or ☰ → *New Group* |
| 15 | New Group: Details | `group-details.tsx` | Select Members → ➜ button |
| 16 | Channel Feed | `channel/[id].tsx` | Tap a channel in the Chat List |
| 17 | Channel Info | `channel-info/[id].tsx` | Channel Feed → tap the name |
| 18 | New Channel | `new-channel.tsx` | New Message or ☰ → *New Channel* |
| 19 | Settings | `settings.tsx` | Chat List → ☰ → *Settings* |
| 20 | Chat Appearance | `appearance.tsx` | Settings → *Chat Appearance* |

### What each screen does

1. **Welcome** — logo, app name, short intro and a *Start Messaging* button.
2. **Phone Number** — country selector (the dialing code changes with the country) and a phone field.
   The ➜ button works only after 7 digits.
3. **Verification Code** — shows the entered number, one code field, *Wrong number?* to go back and edit.
   `12345` opens the Chat List; a wrong code shows an error.
4. **Chat List** — avatar, name, last message, time. Includes a pinned chat (📌), unread badges and
   muted chats (🔇, gray badge). Opening a chat removes its badge.
5. **Global Search** — filters while typing; results are grouped into *Chats* and *Messages*.
6. **Contacts** — sorted A–Z with a letter above each group, avatar, name and status.
7. **New Message** — *New Group*, *New Channel*, and the contact list.
8. **Private Chat** — incoming / outgoing bubbles, times, read ticks (✓ sent, ✓✓ read), date labels.
   Sending a message adds a bubble right away.
9. **Contact Profile** — photo, name, status, phone, username, bio, notifications switch,
   *Send Message* (back to the chat) and *Shared Media*.
10. **Shared Media** — tabs: *Media* (photo grid), *Files* (list), *Links* (previews), for the selected chat.
11. **Media Viewer** — full-size photo, sender, date, caption, arrows to move between photos.
12. **Group Chat** — several senders with colored names and avatars, date labels, composer.
13. **Group Info** — photo, name, description, member count, *Shared Media*, members with an *admin* label.
14. **New Group: Select Members** — searchable list with check marks and a live count;
    *Next* is enabled only when at least 1 contact is selected.
15. **New Group: Details** — photo placeholder, group name, selected members.
    *Create* opens the new group with the entered name.
16. **Channel Feed** — title, subscriber count, a text post and an image post with times,
    view counts and reaction buttons, and a *Mute / Unmute* bar.
17. **Channel Info** — image, name, description, sample public link, subscriber count,
    notifications switch, *Back to Feed*.
18. **New Channel** — image placeholder, name, description, *Create Channel*.
    The entered name shows in screen 16 and the description in screen 17.
19. **Settings** — avatar, name, phone, username and labeled sections.
20. **Chat Appearance** — light / dark, accent colors, text size and a conversation preview that
    updates right away. (The choices change the preview on this screen only; the app has fixed colors.)

---

## Project structure

```
src/
├── app/            # the 20 screens (Expo Router: every file is a screen)
│   └── _layout.tsx # one Stack navigator + the shared state provider
├── components/
│   ├── ui/         # small reusable pieces: Header, AppText, Avatar, Fab, buttons, rows…
│   ├── auth/       # logo and country picker (sign-in screens)
│   ├── chats/      # chat list row and side menu
│   ├── chat/       # message bubble, message list, composer, date label
│   ├── channel/    # channel post
│   └── contacts/   # contact row
├── constants/      # colors and app name
├── data/           # mock data: countries, users, chats, messages, media
├── store/          # shared in-memory state (React Context + useState)
├── types/          # TypeScript types
└── utils/          # small helpers: dates, numbers, opening a chat
```

- **Navigation:** Expo Router. Screens pass the **id** of the contact, group, channel or photo, for
  example `router.push({ pathname: '/chat/[id]', params: { id: chat.id } })`, and the next screen reads it
  with `useLocalSearchParams()`.
- **Shared state:** `src/store/app-store.tsx` holds the chats and messages and the actions
  (`sendMessage`, `toggleMute`, `createGroup`, `createChannel`, …). Any screen uses it with `useAppStore()`.

## Checks

```bash
npx tsc --noEmit   # TypeScript check
```

## AI usage

How AI was used in each phase is recorded in [AI_LOG.md](AI_LOG.md).
