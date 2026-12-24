
"use client";

import { useActionState } from "react";
import { submitInitialSetup } from "./actions";

const initialState = {
  error: undefined,
};

export default function SetupPage() {
  const [state, formAction, isPending] = useActionState(
    submitInitialSetup,
    initialState,
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome to RetailOS
          </h1>
          <p className="mt-2 text-muted-foreground">
            Let&apos;s configure your business before getting started.
          </p>
        </div>

        <form
          action={formAction}
          className="space-y-8 rounded-xl border bg-background p-6 shadow-sm sm:p-8"
        >
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">
                Administrator account
              </h2>
              <p className="text-sm text-muted-foreground">
                Create your main account.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="adminName" className="text-sm font-medium">
                Full name
              </label>
              <input
                id="adminName"
                name="adminName"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
 <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">
               Admin Phone Number
              </label>
              <input
                id="adminPhone"
                name="adminPhone"
                required
                type="number"
                minLength={2}
                maxLength={12}
                autoComplete="adminPhone"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="adminEmail" className="text-sm font-medium">
                Email address
              </label>
              <input
                id="adminEmail"
                name="adminEmail"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="adminPassword" className="text-sm font-medium">
                Password
              </label>
              <input
                id="adminPassword"
                name="adminPassword"
                type="password"
                required
                minLength={12}
                maxLength={72}
                autoComplete="new-password"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
              <p className="text-xs text-muted-foreground">
                Use at least 12 characters.
              </p>
            </div>
          </section>

          <div className="border-t" />

          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">Store information</h2>
              <p className="text-sm text-muted-foreground">
                Configure your first physical store.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="storeName" className="text-sm font-medium">
                Store name
              </label>
              <input
                id="storeName"
                name="storeName"
                required
                minLength={2}
                maxLength={100}
                defaultValue="Lunelle Store"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="storeCode" className="text-sm font-medium">
                Store code
              </label>
              <input
                id="storeCode"
                name="storeCode"
                required
                minLength={2}
                maxLength={30}
                pattern="[A-Za-z0-9-]+"
                defaultValue="STORE-001"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="street" className="text-sm font-medium">
                Street address
              </label>
              <input
                id="street"
                name="street"
                maxLength={200}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="city" className="text-sm font-medium">
                City
              </label>
              <input
                id="city"
                name="city"
                required
                minLength={2}
                maxLength={100}
                defaultValue="Meknes"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">
                Store phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                maxLength={30}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="storeEmail" className="text-sm font-medium">
                Store email (optional)
              </label>
              <input
                id="storeEmail"
                name="storeEmail"
                type="email"
                maxLength={254}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </section>

          {state.error && (
            <div
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
            >
              {state.error}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Setting up your store..." : "Complete setup"}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Your initial administrator account and store will be created
            together.
          </p>
        </form>
      </div>
    </main>
  );
}
