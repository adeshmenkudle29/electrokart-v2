import { createClient, SupabaseClient } from "@supabase/supabase-js";

export interface ProductItem {
  id: string;
  slug: string;
  sku: string;
  name: string;
  price: number;
  reward_points?: number;
  in_stock: boolean;
  brand: string;
  mpn: string;
  category: string;
  tags: string;
  datasheet_label?: string;
  images: string[];
  highlights: string[];
  description: string;
  specifications?: Record<string, string>;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    id: "esp32-wroom-32",
    slug: "esp-wroom-32-wifi-bluetooth-networking-smart-component-development-board",
    sku: "835800",
    name: "ESP-WROOM-32 WiFi Bluetooth Networking Smart Component Development Board",
    price: 419,
    reward_points: 4,
    in_stock: true,
    brand: "Generic",
    mpn: "N/A",
    category: "Other ESP WiFi Modules",
    tags: "esp 32 Best Prices",
    datasheet_label: "Click to Download",
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=800&q=80",
    ],
    highlights: [
      "Dual-core Xtensa LX6 MCU up to 240 MHz with integrated Wi-Fi & Bluetooth LE",
      "Rich peripheral set: capacitive touch, Hall sensor, ADC, DAC, SPI, I2C, UART, I2S",
      "Ultra-low-power co-processor for battery and IoT edge applications",
    ],
    description:
      "This is ESP-WROOM-32 MCU Module. ESP-WROOM-32 is a powerful, generic Wi-Fi+BT+BLE MCU module that targets a wide variety of applications, ranging from low-power sensor networks to the most demanding tasks, such as voice encoding, music streaming, and MP3 decoding.",
    specifications: {
      "Wireless Protocol": "Wi-Fi 802.11 b/g/n + Bluetooth v4.2 BR/EDR and BLE",
      "Clock Frequency": "Up to 240 MHz",
      "Operating Voltage": "2.7V to 3.6V",
      Interfaces: "SPI, I2C, UART, I2S, CAN, PWM, SD/SDIO",
    },
  },
  {
    id: "amotech-udb",
    slug: "amotech-labs-universal-development-board-udb",
    sku: "R269065",
    name: "Amotech Labs - Universal Development Board(UDB)",
    price: 1600,
    reward_points: 16,
    in_stock: true,
    brand: "AMOTECH LABS",
    mpn: "N/A",
    category: "Boards Compatible with Arduino",
    tags: "Universal Development Board",
    datasheet_label: "Click to Download",
    images: [
      "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=800&q=80",
    ],
    highlights: [
      "1. Input Voltage (VDC): 5V DC (DC Jack / USB C)",
      "2. Relay: 3 Relays for 240V AC Devices Control",
      "3. 3 DC Motor Interface: 3 DC Motor Connectors with L293D IC Base",
      "4. Stepper Motor Interface: 1 Stepper Motor Connector",
      "5. OLED Interface: 4-Pin OLED Connector",
      "6. Compatible Board: Arduino Uno/Nano, ESP32, STM32, PIC MCUs",
    ],
    description:
      "Boards Compatible with Arduino — Amotech Labs Universal Development Board (UDB) streamlines prototyping by combining relay control, DC/stepper motor drivers, and sensor/OLED headers onto a single board.",
    specifications: {
      "Input Voltage": "5V DC (DC Jack / USB-C)",
      "Relay Channels": "3 × 240V AC Relays",
      "Motor Drivers": "3× DC Motor (L293D) + 1× Stepper",
      "Compatible MCUs": "Arduino Uno/Nano, ESP32, STM32, PIC",
    },
  },
];