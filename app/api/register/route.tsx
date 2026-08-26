// import { NextResponse } from "next/server";

// const GOOGLE_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec";

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();

//     const response = await fetch(GOOGLE_SCRIPT_URL, {
//       method: "POST",
//       headers: {
//         "Content-Type": "text/plain;charset=utf-8",
//       },
//       body: JSON.stringify(body),
//       redirect: "follow",
//     });

//     const text = await response.text();

//     let data;

//     try {
//       data = JSON.parse(text);
//     } catch {
//       console.error("Google Apps Script response:", text);

//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid response from Google Apps Script.",
//         },
//         { status: 500 }
//       );
//     }

//     return NextResponse.json(data);

//   } catch (error) {
//     console.error("Registration API error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to register. Please try again.",
//       },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec";

export async function POST(request: Request) {

  try {

    const body = await request.json();

    console.log("REGISTER REQUEST:", body);

    const response = await fetch(
      GOOGLE_SCRIPT_URL,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "text/plain;charset=utf-8",
        },

        body: JSON.stringify({
          action: "register",

          name: body.name,
          email: body.email,
          phone: body.phone,
          college: body.college,
          degree: body.degree,
          graduationYear:
            body.graduationYear,
          password: body.password,
        }),

        redirect: "follow",

        cache: "no-store",
      }
    );


    const text =
      await response.text();


    console.log(
      "GOOGLE SCRIPT RESPONSE:",
      text
    );


    try {

      const result =
        JSON.parse(text);

      return NextResponse.json(result);

    } catch {

      console.error(
        "Invalid Google response:",
        text
      );

      return NextResponse.json(
        {
          success: false,

          message:
            "Google Apps Script returned an invalid response.",

          debug: text,
        },

        {
          status: 500,
        }
      );

    }

  } catch (error) {

    console.error(
      "REGISTER API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,

        message:
          error instanceof Error
            ? error.message
            : "Registration failed.",
      },

      {
        status: 500,
      }
    );

  }

}