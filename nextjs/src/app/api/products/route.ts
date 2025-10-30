import { dbConnect } from "@/lib/mongodb";
import Product, { IProduct } from "@/models/products";
import { NextResponse } from "next/server";

// GET all products
export async function GET() {
  await dbConnect();
  const products: IProduct[] = await Product.find({});
  return Response.json(products);
  }


// POST new product
export async function POST(req: Request) {
  
    await dbConnect();
    const data = await req.json();
    const product = await Product.create(data);
    return Response.json(product);
  }

