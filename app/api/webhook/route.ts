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


import { Webhook } from "svix";
import { headers } from "next/headers";
import type { WebhookEvent } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { UserModel } from "@/lib/db/models/users/user.model";
import connectToDatabase from "@/lib/db/mongoose";

export async function POST(req: Request) {
  // 1. Read the webhook signing secret.
  const webhookSecret = process.env.NEXT_CLERK_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error("Missing NEXT_CLERK_WEBHOOK_SECRET");
    return NextResponse.json(
      { success: false, message: "Webhook configuration error" },
      { status: 500 }
    );
  }

  // 2. Read Svix headers.
  const headerPayload = await headers();

  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json(
      { success: false, message: "Missing Svix headers" },
      { status: 400 }
    );
  }

  // 3. Read the ORIGINAL raw body.
  const rawBody = await req.text();

  // 4. Verify the webhook signature.
  let evt: WebhookEvent;

  try {
    const wh = new Webhook(webhookSecret);

    const verifiedEvent = wh.verify(rawBody, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    });

    // Runtime validation: don't assume verification returned an event.
    if (
      !verifiedEvent ||
      typeof verifiedEvent !== "object" ||
      !("type" in verifiedEvent) ||
      !("data" in verifiedEvent)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid webhook payload" },
        { status: 400 }
      );
    }

    evt = verifiedEvent as WebhookEvent;
  } catch (error) {
    console.error("Webhook signature verification failed:", error);

    return NextResponse.json(
      { success: false, message: "Invalid webhook signature" },
      { status: 400 }
    );
  }

  // 5. Connect to MongoDB.
  await connectToDatabase();

  // 6. Process the event.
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
        (email) => email.id === primary_email_address_id
      );

      if (
        !primaryEmail ||
        primaryEmail.verification?.status !== "verified"
      ) {
        console.warn("User skipped: no verified primary email:", id);

        return NextResponse.json({
          success: true,
          message: "User skipped: no verified primary email",
        });
      }

      const email = primaryEmail.email_address.toLowerCase().trim();

      const fullName = [first_name, last_name]
        .filter(Boolean)
        .join(" ")
        .trim();

      const name =
        fullName.length >= 2
          ? fullName
          : username?.trim() || "Pending User";

      // Idempotency: don't create the same Clerk user twice.
      const existingClerkUser = await UserModel.findOne({
        clerkUserId: id,
      }).lean();

      if (existingClerkUser) {
        return NextResponse.json({
          success: true,
          message: "User already provisioned",
        });
      }

      // Never automatically link accounts by matching email.
      const existingEmailUser = await UserModel.findOne({
        email,
      }).lean();

      if (existingEmailUser) {
        console.warn(
          "Existing RetailOS account requires manual linking:",
          email
        );

        return NextResponse.json({
          success: true,
          message: "Existing account requires manual linking",
        });
      }

      // Create a pending user. No store access or role is granted.
      await UserModel.create({
        clerkUserId: id,
        name,
        email,
        isActive: false,
        memberships: [],
      });

      console.info("Pending RetailOS user created:", id);

      return NextResponse.json({
        success: true,
        message: "Pending user created successfully",
      });
    }

    case "user.updated": {
      const { id } = evt.data;

      // Profile synchronization can be implemented here.
      // Never activate the user or grant memberships from this event.
      console.info("Clerk user updated:", id);

      return NextResponse.json({
        success: true,
        message: "User update received",
      });
    }

    case "user.deleted": {
      const { id } = evt.data;

      // Soft-deactivate the MongoDB user.
      await UserModel.updateOne(
        { clerkUserId: id },
        { $set: { isActive: false } }
      );

      console.info("RetailOS user deactivated:", id);

      return NextResponse.json({
        success: true,
        message: "User deactivated successfully",
      });
    }

    default: {
      console.info("Unhandled Clerk webhook event:", evt.type);

      return NextResponse.json({
        success: true,
        message: "Event received but not handled",
      });
    }
  }
}


