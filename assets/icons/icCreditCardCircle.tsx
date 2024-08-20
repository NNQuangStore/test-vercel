import * as React from "react"
import { SVGProps } from "react"
const IcCreditCardCircle = (props:SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={80}
    height={80}
    viewBox="0 0 80 80"
    fill="none"
    {...props}
  >
    <path
      fill="#FEF4E4"
      d="M2.5 40a37.5 37.5 0 1 0 75 0 37.5 37.5 0 0 0-75 0Z"
    />
    <path
      fill="#F56F4B"
      fillRule="evenodd"
      d="M17.5 28.5c0-2 1.5-3.5 4-3.5H59c2 0 4 1.5 4 3.5V51c0 2-1.5 3.5-4 3.5H21.5c-2 0-4-1.5-4-3.5V36h45v-5.5h-45v-2Zm32 19c0-1 1-2 2-2H57c1 0 2 1 2 2v2c0 1-1 2-2 2h-5.5c-1 0-2-1-2-2v-2Z"
      clipRule="evenodd"
    />
  </svg>
)
export default IcCreditCardCircle
