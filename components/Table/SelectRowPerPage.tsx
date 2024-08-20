import React from "react"
import { Select, SelectProps } from "antd"

type RowPerPageOption = {
    label: string
    value: string | number
}

type SelectRowPerPage = {
    total: number,
    currentPageSize: number,
    setCurrentPageSize: React.Dispatch<React.SetStateAction<number>>,
    rowPerPageOptions?: RowPerPageOption[]
}
type LabelRender = SelectProps['labelRender'];

const defaulOptions = [
    { label: '10', value: 10 },
    { label: '20', value: 20 },
    { label: '40', value: 40 },
    { label: '50', value: 50 },
]
const labelRender: LabelRender = (props) => `Displaying ${props?.label}`;

const SelectRowPerPage: React.FC<SelectRowPerPage> = ({ total, rowPerPageOptions = defaulOptions, currentPageSize, setCurrentPageSize }) => {

    return (
        <div className="flex items-center gap-6" >
            <Select
                value={currentPageSize}
                options={rowPerPageOptions}
                onChange={setCurrentPageSize}
                labelRender={labelRender}
            />
            <div className="text-neutral-7">
                of <span className="font-semibold">{total}</span> bookings
            </div>
        </div>
    )
}

export default SelectRowPerPage