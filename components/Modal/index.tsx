import { Modal as ModalAntd, ModalProps } from "antd";
import React from "react";
import IconForModal from "./icons";

interface Props extends ModalProps { };

const Modal: React.FC<Props> = ({ children, centered = true, ...props }) => {

    return (
        <ModalAntd
            {...props}
            centered={centered}
            title={null}
            footer={null}
            closeIcon={<div onClick={props.onClose}><IconForModal type="close" /></div>}
            className="antd-modal-custom"
            styles={{ content: { padding: '24px 24px 40px', borderRadius: 5 } }}
            onClose={props.onClose}
        >
            {children}
        </ModalAntd>
    )

}

export default Modal;
