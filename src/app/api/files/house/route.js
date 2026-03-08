import { NextResponse } from "next/server";
import { uploadImage, deleteImage } from "@/lib/cloudinary";
import prisma from "@/lib/prisma";
import { verifyAuth } from "@/lib/verifyAuth";

export async function POST(request) {
  const authResult = verifyAuth(request);
  if (authResult.error) {
    return NextResponse.json(
      { error: authResult.error },
      { status: authResult.status },
    );
  }

  try {
    const data = await request.formData();
    const file = data.get("file");
    const houseId = data.get("houseId"); // Optional

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary
    const result = await uploadImage(buffer, "houses");

    let houseImage = null;
    if (houseId) {
      // Save relation in DB if houseId is provided
      houseImage = await prisma.houseImage.create({
        data: {
          url: result.secure_url,
          houseId,
        },
      });
    } else {
      // Just create the image record without house attached yet
      houseImage = await prisma.houseImage.create({
        data: {
          url: result.secure_url,
        },
      });
    }

    return NextResponse.json(
      {
        message: "File uploaded successfully",
        image: houseImage,
        cloudinaryUrl: result.secure_url,
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  const authResult = verifyAuth(request);
  if (authResult.error) {
    return NextResponse.json(
      { error: authResult.error },
      { status: authResult.status },
    );
  }

  try {
    const { id } = await request.json(); // houseImage database ID

    if (!id) {
      return NextResponse.json({ error: "Missing image id" }, { status: 400 });
    }

    const image = await prisma.houseImage.findUnique({ where: { id } });

    if (!image) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }

    // Extract publicId from URL (assuming structure: https://res.cloudinary.com/.../houses/id.ext)
    const parts = image.url.split("/");
    const fileWithExt = parts[parts.length - 1];
    const publicIdBase = fileWithExt.split(".")[0];
    const folder = parts[parts.length - 2];
    const publicId = `${folder}/${publicIdBase}`;

    // Delete from Cloudinary
    await deleteImage(publicId);

    // Delete from DB
    await prisma.houseImage.delete({ where: { id } });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
