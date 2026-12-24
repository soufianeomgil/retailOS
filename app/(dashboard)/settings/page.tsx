
"use client";

import { useState } from "react";
import {
  initialSettings,
  type RetailSettings,
} from "@/lib/mock-data/settings";

export default function SettingsPage() {
  const [settings, setSettings] = useState<RetailSettings>(initialSettings);
  const [saved, setSaved] = useState(false);

  function updateSection<
    S extends keyof RetailSettings,
    K extends keyof RetailSettings[S],
  >(section: S, key: K, value: RetailSettings[S][K]) {
    setSettings((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [key]: value,
      },
    }));

    setSaved(false);
  }

  function handleSave() {
    // Demo only: settings are currently held in React state.
    // Persistent storage will be implemented with the backend.
    setSaved(true);
  }

  const inputClass =
    "mt-1.5 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

  const labelClass = "text-sm font-medium";

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your business information and RetailOS preferences.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Save changes
        </button>
      </div>

      {saved && (
        <div className="rounded-lg border border-green-600/20 bg-green-600/5 px-4 py-3 text-sm text-green-700 dark:text-green-400">
          Changes are applied in this demo session. They are not yet saved
          permanently.
        </div>
      )}

      {/* Business information */}
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="font-semibold">Business Information</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The identity and contact details of your business.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Business name</label>
            <input
              className={inputClass}
              value={settings.business.businessName}
              onChange={(event) =>
                updateSection("business", "businessName", event.target.value)
              }
              placeholder="Your business name"
            />
          </div>

          <div>
            <label className={labelClass}>Legal name</label>
            <input
              className={inputClass}
              value={settings.business.legalName}
              onChange={(event) =>
                updateSection("business", "legalName", event.target.value)
              }
              placeholder="Registered legal name"
            />
          </div>

          <div>
            <label className={labelClass}>Business email</label>
            <input
              type="email"
              className={inputClass}
              value={settings.business.email}
              onChange={(event) =>
                updateSection("business", "email", event.target.value)
              }
              placeholder="contact@example.com"
            />
          </div>

          <div>
            <label className={labelClass}>Phone number</label>
            <input
              type="tel"
              className={inputClass}
              value={settings.business.phone}
              onChange={(event) =>
                updateSection("business", "phone", event.target.value)
              }
              placeholder="+212 ..."
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Website</label>
            <input
              type="url"
              className={inputClass}
              value={settings.business.website}
              onChange={(event) =>
                updateSection("business", "website", event.target.value)
              }
              placeholder="https://example.com"
            />
          </div>
        </div>
      </section>

      {/* Store information */}
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="font-semibold">Store Information</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Configure the physical store associated with this workspace.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Store name</label>
            <input
              className={inputClass}
              value={settings.store.storeName}
              onChange={(event) =>
                updateSection("store", "storeName", event.target.value)
              }
            />
          </div>

          <div>
            <label className={labelClass}>Store code</label>
            <input
              className={inputClass}
              value={settings.store.storeCode}
              onChange={(event) =>
                updateSection("store", "storeCode", event.target.value)
              }
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Street address</label>
            <input
              className={inputClass}
              value={settings.store.address}
              onChange={(event) =>
                updateSection("store", "address", event.target.value)
              }
              placeholder="Enter your store address"
            />
          </div>

          <div>
            <label className={labelClass}>City</label>
            <input
              className={inputClass}
              value={settings.store.city}
              onChange={(event) =>
                updateSection("store", "city", event.target.value)
              }
            />
          </div>

          <div>
            <label className={labelClass}>Country</label>
            <input
              className={inputClass}
              value={settings.store.country}
              onChange={(event) =>
                updateSection("store", "country", event.target.value)
              }
            />
          </div>
        </div>
      </section>

      {/* Regional settings */}
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="font-semibold">Regional Settings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Set how dates, language and currency are displayed.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Currency</label>
            <select
              className={inputClass}
              value={settings.regional.currency}
              onChange={(event) =>
                updateSection(
                  "regional",
                  "currency",
                  event.target.value as "MAD"
                )
              }
            >
              <option value="MAD">MAD — Moroccan Dirham</option>
            </select>
            <p className="mt-1 text-xs text-muted-foreground">
              Multi-currency support can be introduced later.
            </p>
          </div>

          <div>
            <label className={labelClass}>Timezone</label>
            <select
              className={inputClass}
              value={settings.regional.timezone}
              onChange={(event) =>
                updateSection("regional", "timezone", event.target.value)
              }
            >
              <option value="Africa/Casablanca">
                Africa/Casablanca
              </option>
              <option value="UTC">UTC</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Language</label>
            <select
              className={inputClass}
              value={settings.regional.language}
              onChange={(event) =>
                updateSection(
                  "regional",
                  "language",
                  event.target.value as "fr" | "en" | "ar"
                )
              }
            >
              <option value="fr">French</option>
              <option value="en">English</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Date format</label>
            <select
              className={inputClass}
              value={settings.regional.dateFormat}
              onChange={(event) =>
                updateSection(
                  "regional",
                  "dateFormat",
                  event.target.value as "DD/MM/YYYY" | "MM/DD/YYYY"
                )
              }
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            </select>
          </div>
        </div>
      </section>

      {/* Inventory settings */}
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="font-semibold">Inventory Settings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Configure default inventory behavior.
          </p>
        </div>

        <div className="space-y-5">
          <div className="max-w-sm">
            <label className={labelClass}>
              Default low-stock threshold
            </label>
            <input
              type="number"
              min={0}
              className={inputClass}
              value={settings.inventory.defaultLowStockThreshold}
              onChange={(event) =>
                updateSection(
                  "inventory",
                  "defaultLowStockThreshold",
                  Math.max(0, Number(event.target.value))
                )
              }
            />
            <p className="mt-1 text-xs text-muted-foreground">
              New inventory items will use this threshold by default.
            </p>
          </div>

          <div className="flex items-start justify-between gap-4 border-t pt-5">
            <div>
              <p className="text-sm font-medium">Allow negative stock</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Allow sales even when available stock reaches zero.
              </p>
            </div>

            <input
              type="checkbox"
              className="mt-1 size-4 accent-primary"
              checked={settings.inventory.allowNegativeStock}
              onChange={(event) =>
                updateSection(
                  "inventory",
                  "allowNegativeStock",
                  event.target.checked
                )
              }
            />
          </div>

          <div className="flex items-start justify-between gap-4 border-t pt-5">
            <div>
              <p className="text-sm font-medium">
                Track inventory by variant
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Track stock separately for each size, color or other variant.
              </p>
            </div>

            <input
              type="checkbox"
              className="mt-1 size-4 accent-primary"
              checked={settings.inventory.trackStockByVariant}
              disabled
              readOnly
            />
          </div>
        </div>
      </section>

      {/* Receipt settings */}
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="font-semibold">Receipt Settings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Customize the information shown on customer receipts.
          </p>
        </div>

        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm font-medium">
              Show business name
            </label>
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={settings.receipt.showBusinessName}
              onChange={(event) =>
                updateSection(
                  "receipt",
                  "showBusinessName",
                  event.target.checked
                )
              }
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t pt-5">
            <label className="text-sm font-medium">
              Show business phone
            </label>
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={settings.receipt.showBusinessPhone}
              onChange={(event) =>
                updateSection(
                  "receipt",
                  "showBusinessPhone",
                  event.target.checked
                )
              }
            />
          </div>

          <div className="border-t pt-5">
            <label className={labelClass}>Receipt footer message</label>
            <textarea
              rows={3}
              maxLength={200}
              className={inputClass}
              value={settings.receipt.footerMessage}
              onChange={(event) =>
                updateSection(
                  "receipt",
                  "footerMessage",
                  event.target.value
                )
              }
              placeholder="Thank you for shopping with us!"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Maximum 200 characters.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom save action */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Save changes
        </button>
      </div>
    </div>
  );
}
