// import { NextResponse } from "next/server";
// import dbConnect from "@/lib/mongodb";
// import Contact from "@/models/contact";    

// export async function POST(req) {
//   try {
//     const { name, email, message } = await req.json();

//     await dbConnect();

//     await Contact.create({ name, email, message });

//     return NextResponse.json(
//       { success: true, message: "Message saved" },
//       { status: 201 }
//     );
//   } catch (error) {
//     return NextResponse.json(
//       { success: false, message: "Server error" },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/models/contact";

export async function POST(req) {
  try {
    console.log("📩 Request received");

    const body = await req.json();
    console.log("📦 Body:", body);

    await dbConnect();
    console.log("✅ Database connected");

    const saved = await Contact.create(body);
    console.log("💾 Saved:", saved);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("❌ API ERROR:", error);

    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
