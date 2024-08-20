import { SVGProps } from "react";
const IcReminder = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <path
      fill={props.fill ? props.fill : "#007185"}
      fillRule="evenodd"
      d="M.5 0h15v15H.5V0Zm1.184 1.184v5.724h3.75V1.184h-3.75Zm4.934 0v5.724h7.698V1.184H6.618Zm7.698 6.908h-3.75v5.724h3.75V8.092Zm-4.934 5.724V8.092H1.684v5.724h7.698Z"
      clipRule="evenodd"
    />
  </svg>
);
export default IcReminder;
