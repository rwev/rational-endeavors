---
title: "ARC Overview"
description: "Offline external ballistics solver, DOPE table, and reticle holdover instrument."
category: "ARC"
order: 1
updated: "2026-12-23"
---

# ARC — Ballistics Calculator

ARC (`com.arcballistics.app`) is an offline external-ballistics calculation instrument built for precision trajectory modeling, DOPE card generation, and optical reticle holdover visualization. It uses an austere, high-contrast Industrial Monochrome interface. ARC runs locally on your device with zero permissions, zero ads, and zero tracking.

## Core physics engine (3-DOF RK4)

- Pure on-device 3-DOF point-mass solver using 4th-order Runge-Kutta (RK4) numerical integration
- G1 and G7 standard drag models with full ballistic coefficient (BC) support
- Full atmospheric modeling: temperature, station or barometric (sea-level corrected) pressure, relative humidity, and altitude
- Automatic computation of air density, density ratio, local speed of sound, and density altitude
- Wind vector modeling by speed and 0°–360° / 12-hour clock direction
- Extreme-range physics controls: Miller gyroscopic stability (Sg), spin drift (left/right barrel twist), Coriolis effect (latitude and azimuth), inclination angle, muzzle velocity temperature sensitivity, and sight scale factor
- Automatic supersonic, transonic, and subsonic Mach regime identification

## Four precision instrument views

### Dial

Oversized elevation and windage readout in MIL or MOA with turret click counts, drop/drift values, a tactile Vernier range ruler, ±10 / ±50 range steppers, dial lock, and a live local trajectory ladder.

### Table (DOPE card)

Full trajectory table with configurable range step and maximum range. The table shows distance, elevation, windage, velocity, Mach regime, energy, and time of flight (TOF).

### Reticle

Interactive optical reticle visualizer with 7 reticle patterns:

- Duplex/Plex
- Classic BDC in Hash or Circle style
- Mil-Dot
- Mil-Hash
- MOA-Hash
- Xmas Tree
- Chevron Stadia

The view supports FFP and SFP focal planes, adjustable magnification and reference magnification, HOLD and DIAL modes, and optional target size presets (10" round plate, 12×20 steel, 18" IPSC, 18" vital).

### Environment

Dedicated field environment view and a quick-access bottom sheet for live wind and atmospheric adjustments.

## Local profiles and home-screen widget

Save, switch, update, and delete unlimited rifle and load profiles locally on-device. A profile stores bullet weight, caliber, length, G1/G7 BC, muzzle velocity, sight height, zero range, twist rate and direction, MIL/MOA click values, sight scale factor, and powder temperature sensitivity.

Live wind and atmosphere stay independent when you switch saved profiles.

The ARC DOPE adaptive home-screen widget provides inline range stepping, a MIL/MOA toggle, configurable visible metrics, an optional border, and a per-widget theme override (Auto, Light, Dark, Night Dim).

## Field clarity and privacy

- Light, Dark, and OLED (Night Dim) themes for bright daylight and low-light legibility
- Imperial / Metric and MIL / MOA unit switching without rounding drift
- Adaptive side-by-side Dial + Table layout on wide screens and tablets
- 100% offline. ARC requires no internet connection, no account, and no device permissions. Profiles and preferences remain on your device.

ARC is an independent physics and mathematics trajectory calculation utility for sporting, competition, and outdoor ballistic reference.

Data practices are in the [ARC Privacy Policy](../../arc/privacy/). Contact is on the [Support](../support/) page.
