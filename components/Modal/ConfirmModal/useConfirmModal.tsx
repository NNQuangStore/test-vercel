import { useRef } from "react";
import ConfirmModal, { ConfirmModalHandle } from "./ConfirmModal";

const useConfirmModal = (): [React.RefObject<ConfirmModalHandle>, JSX.Element] => {
    const ref = useRef<ConfirmModalHandle>(null);
    const context = <ConfirmModal ref={ref} />;
    return [ref, context];
};

export default useConfirmModal;
