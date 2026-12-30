// import { Webhook } from 'svix'
// import { headers } from 'next/headers'
// import { WebhookEvent } from '@clerk/nextjs/server'
// //import { createUser, deleteUser } from '@/lib/actions/user.action'
// import { NextResponse } from 'next/server'
// import { UserModel } from '@/lib/db/models/users/user.model'
// import connectToDatabase from '@/lib/db/mongoose'
// //import { updateUser } from '@/lib/actions/question.action'
 
// export async function POST(req: Request) {
 
//   // You can find this in the Clerk Dashboard -> Webhooks -> choose the webhook
//   const WEBHOOK_SECRET = process.env.NEXT_CLERK_WEBHOOK_SECRET
 
//   if (!WEBHOOK_SECRET) {
//     throw new Error('Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
//   }
 
//   // Get the headers
//   const headerPayload = await headers();
//   const svix_id = headerPayload.get("svix-id");
//   const svix_timestamp = headerPayload.get("svix-timestamp");
//   const svix_signature = headerPayload.get("svix-signature");
 
//   // If there are no headers, error out
//   if (!svix_id || !svix_timestamp || !svix_signature) {
//     return new Response('Error occured -- no svix headers', {
//       status: 400
//     })
//   }
 
//   // Get the body
//   const payload = await req.json()
//   const body = JSON.stringify(payload);
 
//   // Create a new Svix instance with your secret.
//   const wh = new Webhook(WEBHOOK_SECRET);
 
//   let evt: WebhookEvent
 
//   // Verify the payload with the headers
//   try {
//     evt = wh.verify(body, {
//       "svix-id": svix_id,
//       "svix-timestamp": svix_timestamp,
//       "svix-signature": svix_signature,
//     }) as unknown as WebhookEvent
//   } catch (err) {
//     console.error('Error verifying webhook:', err);
//     return new Response('Error occured', {
//       status: 400
//     })
//   }
 
//   // Get the ID and type
  
//   const eventType = evt.type;
 
  
// if (evt.type === "user.created") {
//   const {
//     id,
//     username,
//     email_addresses,
//     primary_email_address_id,
//     first_name,
//     last_name,
//   } = evt.data;

//   // 1. Get the primary email address.
//   const primaryEmail = email_addresses.find(
//     (email) => email.id === primary_email_address_id,
//   );

//   // RetailOS requires an email address.
//   // Only accept a verified primary email.
//   if (
//     !primaryEmail ||
//     primaryEmail.verification?.status !== "verified"
//   ) {
//     console.warn("Clerk user has no verified primary email:", id);

//     return NextResponse.json({
//       success: true,
//       message: "User skipped: no verified primary email",
//     });
//   }

//   const email = primaryEmail.email_address.toLowerCase().trim();

//   // 2. Build a name from the available Clerk profile fields.
//   const fullName = [first_name, last_name]
//     .filter(Boolean)
//     .join(" ")
//     .trim();

//   const fallbackName = username?.trim() || "Pending User";
//   const name = fullName.length >= 2 ? fullName : fallbackName;

//   // 3. Connect to MongoDB.
//   await connectToDatabase();

//   // 4. Make the operation idempotent.
//   // Clerk may deliver the same event more than once.
//   const existingClerkUser = await UserModel.findOne({
//     clerkUserId: id,
//   }).lean();

//   if (existingClerkUser) {
//     return NextResponse.json({
//       success: true,
//       message: "User already provisioned",
//     });
//   }

//   // 5. Never automatically claim an existing RetailOS account
//   // just because its email matches.
//   const existingEmailUser = await UserModel.findOne({
//     email,
//   }).lean();

//   if (existingEmailUser) {
//     console.warn(
//       "Existing RetailOS email requires explicit account linking:",
//       email,
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Existing account requires manual linking",
//     });
//   }

//   // 6. Create a pending RetailOS user.
//   await UserModel.create({
//     clerkUserId: id,
//     name,
//     email,
//     isActive: false,
//     memberships: [],
//   });

//   console.info("Pending RetailOS user created:", id);

//   return NextResponse.json({
//     success: true,
//     message: "Pending user created successfully",
//   });
// }

 
//    if(eventType === 'user.updated') {
//     const { id , username, email_addresses, last_name, first_name , image_url } = evt.data;
//     //  const mongoUser = await updateUser({
//     //    clerkId: id,
//     //     updateData: {
//     //         name: `${first_name}${last_name ? `${last_name}` : ""}`,
//     //         username: username!,
//     //         email: email_addresses[0].email_address,
//     //         picture: image_url
//     //     }, 
//     //     path: `/profile/${id}`
//     //  })
//     console.log("ID", id)
//      return NextResponse.json({message: 'OK' , success: true})
//  }

//  if(eventType === 'user.deleted') {
//   const { id } = evt.data;
//   //  const deletedUser = await deleteUser({
//   //   clerkId: id!
//   //  })
//   console.log("USER DELETED")
//    return NextResponse.json({message: 'user has been deleted', success: true})
// }


 


//   return NextResponse.json({message: 'OK',  status: 200 })
// }

import "server-only";

import { Webhook } from "svix";
import type { WebhookEvent } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import connectToDatabase from "@/lib/db/mongoose";
import { UserModel } from "@/lib/db/models/users/user.model";

export const runtime = "nodejs";

function jsonError(message: string, status: number) {
  return NextResponse.json(
    { success: false, message },
    { status }
  );
}

export async function POST(req: Request) {
  try {
    // 1. Get the webhook signing secret.
    // The second name keeps compatibility with your existing .env.local.
    const webhookSecret =
      process.env.CLERK_WEBHOOK_SIGNING_SECRET ??
      process.env.NEXT_CLERK_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.error("Clerk webhook signing secret is missing.");
      return jsonError("Webhook configuration error", 500);
    }

    // 2. Read Svix headers directly from the request.
    const svixId = req.headers.get("svix-id");
    const svixTimestamp = req.headers.get("svix-timestamp");
    const svixSignature = req.headers.get("svix-signature");

    if (!svixId || !svixTimestamp || !svixSignature) {
      return jsonError("Missing Svix headers", 400);
    }

    // 3. Read the untouched request body.
    const rawBody = await req.text();

    // 4. Verify the signature.
    let evt: WebhookEvent;

    try {
      const webhook = new Webhook(webhookSecret);

      const verifiedEvent = webhook.verify(rawBody, {
        "svix-id": svixId,
        "svix-timestamp": svixTimestamp,
        "svix-signature": svixSignature,
      });

      if (
        !verifiedEvent ||
        typeof verifiedEvent !== "object" ||
        !("type" in verifiedEvent) ||
        !("data" in verifiedEvent)
      ) {
        return jsonError("Invalid webhook payload", 400);
      }

      evt = verifiedEvent as WebhookEvent;
    } catch (error) {
      console.error(
        "Clerk webhook signature verification failed:",
        error instanceof Error ? error.message : "Unknown error"
      );

      return jsonError("Invalid webhook signature", 400);
    }

    // 5. Connect only after the signature has been verified.
    await connectToDatabase();

    // 6. Handle the event.
    switch (evt.type) {
      case "user.created": {
        const {
          id,
          username,
          email_addresses,
          primary_email_address_id,
          first_name,
          last_name,
        } = evt.data;

        const primaryEmail = email_addresses.find(
          (item) => item.id === primary_email_address_id
        );

        if (
          !primaryEmail ||
          primaryEmail.verification?.status !== "verified"
        ) {
          console.warn("Clerk user has no verified primary email.");
          return NextResponse.json({
            success: true,
            message: "User skipped: no verified primary email",
          });
        }

        const email = primaryEmail.email_address
          .trim()
          .toLowerCase();

        const fullName = [first_name, last_name]
          .filter(Boolean)
          .join(" ")
          .trim();

        const name =
          fullName.length >= 2
            ? fullName
            : username?.trim() || "Pending User";

        // Do not automatically link an existing RetailOS account by email.
        const existingEmailUser = await UserModel.findOne({
          email,
        }).select("_id clerkUserId");

        if (
          existingEmailUser &&
          existingEmailUser.clerkUserId !== id
        ) {
          console.warn(
            "Existing RetailOS account requires manual Clerk linking."
          );

          return NextResponse.json({
            success: true,
            message: "Existing account requires manual linking",
          });
        }

        // Atomic upsert: avoids the find-then-create race.
        try {
          await UserModel.updateOne(
            { clerkUserId: id },
            {
              $setOnInsert: {
                clerkUserId: id,
                name,
                email,
                isActive: false,
                memberships: [],
              },
            },
            { upsert: true }
          );
        } catch (error) {
          // A concurrent delivery may have created the same user.
          if (
            error &&
            typeof error === "object" &&
            "code" in error &&
            error.code === 11000
          ) {
            const existingClerkUser = await UserModel.findOne({
              clerkUserId: id,
            }).select("_id");

            if (existingClerkUser) {
              return NextResponse.json({
                success: true,
                message: "User already provisioned",
              });
            }

            console.warn(
              "Duplicate email prevented automatic account creation."
            );

            return NextResponse.json({
              success: true,
              message: "Existing account requires manual linking",
            });
          }

          throw error;
        }

        console.info("Clerk user provisioned as pending:", id);

        return NextResponse.json({
          success: true,
          message: "User provisioned successfully",
        });
      }

      case "user.updated": {
        const {
          id,
          first_name,
          last_name,
          username,
          image_url,
        } = evt.data;

        const fullName = [first_name, last_name]
          .filter(Boolean)
          .join(" ")
          .trim();

        const name =
          fullName.length >= 2
            ? fullName
            : username?.trim();

        const updates: {
          name?: string;
          picture?: string;
        } = {};

        if (name) updates.name = name;
        if (image_url) updates.picture = image_url;

        if (Object.keys(updates).length > 0) {
          await UserModel.updateOne(
            { clerkUserId: id },
            { $set: updates }
          );
        }

        console.info("Clerk user profile update processed:", id);

        return NextResponse.json({
          success: true,
          message: "User update processed",
        });
      }

      case "user.deleted": {
        const { id } = evt.data;

        await UserModel.updateOne(
          { clerkUserId: id },
          { $set: { isActive: false } }
        );

        console.info("Clerk user deactivated:", id);

        return NextResponse.json({
          success: true,
          message: "User deactivated successfully",
        });
      }

      default: {
        console.info("Clerk event received but not handled:", evt.type);

        return NextResponse.json({
          success: true,
          message: "Event received",
        });
      }
    }
  } catch (error) {
    console.error(
      "Clerk webhook processing failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    // A 500 response allows the webhook provider to retry.
    return jsonError("Webhook processing failed", 500);
  }
}