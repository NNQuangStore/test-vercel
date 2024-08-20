import * as React from "react"
import { SVGProps } from "react"
const IcTransaction = (props:SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={48}
    height={48}
    fill="none"
    viewBox="0 0 48 48"
    {...props}
  >
    <path
      fill="#131921"
      d="M31.56 4H16.44C8.88 4 7 6.02 7 14.08V36.6c0 5.32 2.92 6.58 6.46 2.78l.02-.02c1.64-1.74 4.14-1.6 5.56.3l2.02 2.7c1.62 2.14 4.24 2.14 5.86 0l2.02-2.7c1.44-1.92 3.94-2.06 5.58-.3 3.56 3.8 6.46 2.54 6.46-2.78v-22.5C41 6.02 39.12 4 31.56 4ZM29.5 21.5h-11c-.82 0-1.5-.68-1.5-1.5s.68-1.5 1.5-1.5h11c.82 0 1.5.68 1.5 1.5s-.68 1.5-1.5 1.5Z"
    />
  </svg>
)
export default IcTransaction
