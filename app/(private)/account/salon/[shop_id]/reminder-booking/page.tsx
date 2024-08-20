'use client'
import { useParams } from "next/navigation";

export default function Page() {
  const { shop_id = '' } = useParams();
  return (
    <div>
      salon reminder-booking hehe {shop_id}
    </div>
  )
}