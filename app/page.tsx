import { Prisma, PrismaClient } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";

interface LikeImg {
  id: number;
  name: string;
  s_desc: string;
  img: string;
  type: string;
  f_desc: string;
}

export default async function Home() {
  const prisma = new PrismaClient();
  const data: LikeImg[] = await prisma.likeImg.findMany();

  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 font-sans min-h-screen p-8">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-10 text-center">
        🎨 แกลเลอรีรูปภาพที่ชื่นชอบ
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col"
          >
            
            <div className="relative w-full h-64 overflow-hidden">
              <Image
                src={item.img}
                alt={item.name}
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>


            <div className="flex flex-col flex-1 p-6">
              <h2 className="text-xl font-bold text-gray-900">{item.name}</h2>
              <p className="text-gray-600 text-sm mt-2 flex-1 line-clamp-3">
                {item.s_desc}
              </p>


              <span className="mt-3 inline-block text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 w-fit">
                {item.type}
              </span>

             
              <Link href={`/like_img/${item.id}`}>
                <button className="mt-5 px-4 py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition w-full">
                  View More →
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
