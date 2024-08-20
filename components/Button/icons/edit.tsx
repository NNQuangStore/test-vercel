import React from 'react'
import { ButtonIconProps } from './type'

const Edit = ({ danger, neutral, purple, white }: ButtonIconProps & { white?: boolean }) => {
  if (white)
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M0 23.4287H23.6116V21.1911H0V23.4287ZM8.26406 15.5971V12.5875L18.3863 3.59453L20.548 5.87802L11.2922 15.5971H8.26406ZM24 5.88025L18.4513 0.571533L5.9029 11.6432V17.8347H12.3028L24 5.88025Z" fill="#fff" />
      </svg>
    )
  if (purple)
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M0 23.4287H23.6116V21.1911H0V23.4287ZM8.26406 15.5971V12.5875L18.3863 3.59453L20.548 5.87802L11.2922 15.5971H8.26406ZM24 5.88025L18.4513 0.571533L5.9029 11.6432V17.8347H12.3028L24 5.88025Z" fill="#845ADF" />
      </svg>
    )

  if (neutral)
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M0 23.4287H23.6116V21.1911H0V23.4287ZM8.26406 15.5971V12.5875L18.3863 3.59453L20.548 5.87802L11.2922 15.5971H8.26406ZM24 5.88025L18.4513 0.571533L5.9029 11.6432V17.8347H12.3028L24 5.88025Z" fill="#131921" />
      </svg>
    )
  if (danger)
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M0 23.4287H23.6116V21.1911H0V23.4287ZM8.26406 15.5971V12.5875L18.3863 3.59453L20.548 5.87802L11.2922 15.5971H8.26406ZM24 5.88025L18.4513 0.571533L5.9029 11.6432V17.8347H12.3028L24 5.88025Z" fill="#DA072D" />
      </svg>
    )
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M0 23.4287H23.6116V21.1911H0V23.4287ZM8.26406 15.5971V12.5875L18.3863 3.59453L20.548 5.87802L11.2922 15.5971H8.26406ZM24 5.88025L18.4513 0.571533L5.9029 11.6432V17.8347H12.3028L24 5.88025Z" fill="#007185" />
    </svg>
  )
}

export default Edit;
