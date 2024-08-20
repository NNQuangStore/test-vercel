import * as React from "react"
import { SVGProps } from "react"
const IcMoney = (props:SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={48}
    height={48}
    fill="none"
    viewBox="0 0 48 48"
    {...props}
  >
    <g fill={props.fill ? props.fill : "#131921" }>
      <path d="M34.14 21.073A5.367 5.367 0 0 1 29.365 24a5.368 5.368 0 0 1-4.774-2.927H4V39.61h30.386a6.798 6.798 0 0 1-1.606-4.39c0-3.263 2.302-5.996 5.366-6.668v-7.48h-4.007ZM21.072 36.195a5.855 5.855 0 1 1 .001-11.709 5.855 5.855 0 0 1-.001 11.71Z" />
      <path d="M39.609 39.607a4.39 4.39 0 1 0 0-8.78 4.39 4.39 0 0 0 0 8.78ZM29.364 21.561a2.927 2.927 0 1 0 0-5.854 2.927 2.927 0 0 0 0 5.854Z" />
      <path d="m10.396 8.39-1.85 10.245H24a5.372 5.372 0 0 1 5.366-5.366 5.372 5.372 0 0 1 5.365 5.366h5.854v9.833c.29.043.575.101.853.178L44 14.456 10.396 8.39Z" />
    </g>
  </svg>
)
export default IcMoney
