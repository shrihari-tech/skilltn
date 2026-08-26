import { NextResponse } from "next/server";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email = String(body.email || "");
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const url =
      `${GOOGLE_SCRIPT_URL}` +
      `?action=login` +
      `&email=${encodeURIComponent(email)}` +
      `&password=${encodeURIComponent(password)}`;

    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
    });

    const text = await response.text();

    console.log("Google Apps Script login response:", text);

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      console.error("Google Apps Script response:", text);

      return NextResponse.json(
        {
          success: false,
          message: "Invalid response from Google Apps Script.",
          debug: text,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(data);

  } catch (error) {
    console.error("Login API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to login. Please try again.",
      },
      { status: 500 }
    );
  }
}