'use client'
import dynamic from 'next/dynamic'
import "react-quill/dist/quill.snow.css";
const DynamicQuill = dynamic(() => import('react-quill'), { ssr: false })

const editorStyle: React.CSSProperties = {
  height: "150px",
  resize: "vertical",
};
const editorSetting = {
  toolbar: [
    [
      { header: [1, 2, 3, 4, 5, 6, false] },
      "bold",
      "italic",
      "underline",
      "strike",
      "clean",
    ],
    [{ list: "ordered" }, { list: "bullet" }, { align: [] }],
    [{ color: [] }, { background: [] }],
    ["link", "image", "video", "blockquote", "code-block"],
  ]
};


type Props = {
  value?: string;
  onChange?: (value: string) => void;
};
const ReactQuill = ({ value, onChange }: Props) => {
  return (
    <DynamicQuill
      value={value}
      onChange={onChange}
      style={editorStyle}
      modules={editorSetting}
    />
  )
};

export default ReactQuill;
