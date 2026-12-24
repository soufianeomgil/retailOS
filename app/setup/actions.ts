
"use server";

import { redirect } from "next/navigation";
import { ZodError } from "zod";

import { AppError } from "@/lib/errors/app-error";
import { createInitialSetup } from "@/lib/services/user.service";


export type SetupFormState = {
  error?: string;
};

export async function submitInitialSetup(
  _previousState: SetupFormState,
  formData: FormData,
): Promise<SetupFormState> {
  try {
    await createInitialSetup({
      admin: {
        name: formData.get("adminName"),
        email: formData.get("adminEmail"),
        password: formData.get("adminPassword"),
        phone: formData.get("adminPhone")
      },
      store: {
        name: formData.get("storeName"),
        code: formData.get("storeCode"),
        address: {
          street: formData.get("street"),
          city: formData.get("city"),
          country: "Morocco",
        },
        phone: formData.get("phone"),
        email: formData.get("storeEmail") || "",
        currency: "MAD",
        timezone: "Africa/Meknes",
      },
    });

  } catch (error) {
    if (error instanceof ZodError) {
      return { error: error.issues[0]?.message ?? "Please check your information." };
    }

    if (error instanceof AppError) {
      return { error: error.message };
    }

    console.error("Initial setup failed:", error);
    return { error: "Something went wrong. Please try again." };
  }

  redirect("/login");
}
