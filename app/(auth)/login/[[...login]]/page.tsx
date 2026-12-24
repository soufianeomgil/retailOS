
import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <main className="min-h-screen  bg-[#f7f8f6] lg:grid lg:grid-cols-2">
      {/* Branding panel */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#102c25] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[380px] w-[380px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[500px] w-[500px] rounded-full bg-[#315c49]/30 blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d5e5d6] text-lg font-bold text-[#102c25]">
              R
            </div>
            <span className="text-xl font-semibold tracking-tight">
              RetailOS
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-[#d5e5d6]">
            <span className="h-2 w-2 rounded-full bg-[#a8d5b5]" />
            Your business, in control.
          </div>

          <h1 className="text-5xl font-semibold leading-[1.15] tracking-tight xl:text-6xl">
            Run your store.
            <br />
            <span className="text-[#a8cdb4]">Grow with clarity.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-white/65">
            Manage your inventory, customers, sales, and daily operations
            from one simple and powerful workspace.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-3">
            {[
              ["01", "Inventory"],
              ["02", "Sales"],
              ["03", "Insights"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-xs text-white/40">{number}</p>
                <p className="mt-2 text-sm font-medium text-white/90">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-white/40">
          <span>RetailOS Management Platform</span>
          <span>Built for better business.</span>
        </div>
      </section>

      {/* Login panel */}
      <section  className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[#f7f8f6]">
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#dce9df]/50 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#e5ece5]/60 blur-3xl" />
        <div className="flex items-center p-6 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102c25] text-lg font-bold text-white">
            R
          </div>
          <span className="ml-3 text-xl font-semibold tracking-tight text-[#102c25]">
            RetailOS
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <p className="text-sm font-medium text-[#52745e]">
                YOUR WORKSPACE
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#172b22]">
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Sign in to access your RetailOS dashboard.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="h-72 animate-pulse rounded-2xl bg-gray-100" />
              }
            >
              <SignIn
                routing="path"
                path="/login"
                fallbackRedirectUrl="/"
                appearance={{
                  variables: {
    colorPrimary: "#173c2e",
    
    
    colorBackground: "#ffffff",
    
    colorInput: "#172b22",
    borderRadius: "0.75rem",
  },
  

                  elements: {
                    rootBox: "w-full",
                    header: "hidden!",
                    cardBox: "w-full shadow-none",
                    card: "w-full rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_12px_40px_rgba(16,44,37,0.06)]",
                    headerTitle: "text-[#172b22] font-semibold",
                    headerSubtitle: "text-gray-500",
                    socialButtonsBlockButton:
                      "rounded-xl border-gray-200 hover:bg-gray-50",
                    formFieldLabel: "font-medium text-gray-700",
                    formFieldInput:
                      "rounded-xl border-gray-200 bg-[#fafbf9] focus:border-[#52745e] focus:ring-[#52745e]",
                    formButtonPrimary:
                      "rounded-xl bg-[#173c2e] hover:bg-[#24543f] shadow-none",
                    footerActionLink:
                      "text-[#315c49] hover:text-[#173c2e]",
                    dividerLine: "bg-gray-200",
                    dividerText: "text-gray-400",
                  },
                }}
              />
            </Suspense>

            <p className="mt-8 text-center text-xs text-gray-400">
              Authorized access only. Your workspace is protected.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
