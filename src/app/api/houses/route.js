import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAuth } from "@/lib/verifyAuth";

export async function GET(request) {
  try {
    const houses = await prisma.house.findMany({
      include: { images: true },
    });
    return NextResponse.json(houses);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const authResult = verifyAuth(request);
  if (authResult.error) {
    return NextResponse.json(
      { error: authResult.error },
      { status: authResult.status },
    );
  }

  try {
    const {
      title,
      price,
      description,
      slug,
      location,
      rooms,
      bathrooms,
      squareMeters,
      tags,
    } = await request.json();

    if (!title || !slug || !location) {
      return NextResponse.json(
        { error: "Missing required fields: title, slug, location" },
        { status: 400 },
      );
    }

    const house = await prisma.house.create({
      data: {
        title,
        price: price || 0,
        description,
        slug,
        location,
        rooms: rooms || 1,
        bathrooms: bathrooms || 1,
        squareMeters: squareMeters || 50,
        tags: tags || [],
        userId: authResult.user.id,
      },
    });

    return NextResponse.json(house, { status: 201 });
  } catch (error) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Title or slug already exists" },
        { status: 400 },
      );
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
