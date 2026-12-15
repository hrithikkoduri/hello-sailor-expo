# Hello from Sailor

A small Expo app (managed workflow, SDK 58, TypeScript) with one screen: a warm
counter. Tap the button and the count goes up, with a small bounce. It runs in
stock Expo Go, with no build step.

## Install

This project uses pnpm.

```sh
pnpm install
```

## Start it

```sh
pnpm exec expo start --tunnel ngrok
```

The tunnel lets a phone on another network reach the dev server. Expo prints a
QR code in the terminal. Use `--tunnel ngrok`: the default Expo tunnel needs an
Expo account login, and `--tunnel` alone fails without one.

## Open it in Expo Go

1. Install Expo Go on your phone (App Store or Google Play).
2. Scan the QR code from the terminal with the iOS Camera app or the Android
   Expo Go scanner. Or open Expo Go and enter the `exp://` URL.
3. The app opens on the counter screen.

## Tap through the counter

- The label starts at "Tapped 0 times".
- Press the peach "Tap me" button. The label reads "Tapped 1 time", then
  "Tapped 2 times", and so on.
- Each tap makes the count bounce.

## Typecheck

```sh
pnpm exec tsc --noEmit
```
