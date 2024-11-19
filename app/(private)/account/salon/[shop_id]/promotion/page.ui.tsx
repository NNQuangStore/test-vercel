'use client'
import { useParams } from "next/navigation";

export default function Page() {
  const { shop_id = '' } = useParams();
  return (
    <div>
      salon promotion hehe {shop_id}
    </div>
  )
}