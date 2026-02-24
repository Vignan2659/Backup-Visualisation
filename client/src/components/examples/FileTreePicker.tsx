import { FileTreePicker } from "../FileTreePicker";

const mockFiles = [
  {
    id: "1",
    name: "home",
    path: "/home",
    type: "folder" as const,
    children: [
      {
        id: "2",
        name: "documents",
        path: "/home/documents",
        type: "folder" as const,
        children: [
          { id: "3", name: "report.pdf", path: "/home/documents/report.pdf", type: "file" as const },
          { id: "4", name: "notes.txt", path: "/home/documents/notes.txt", type: "file" as const },
        ],
      },
      {
        id: "5",
        name: "photos",
        path: "/home/photos",
        type: "folder" as const,
        children: [
          { id: "6", name: "vacation.jpg", path: "/home/photos/vacation.jpg", type: "file" as const },
        ],
      },
    ],
  },
  {
    id: "7",
    name: "etc",
    path: "/etc",
    type: "folder" as const,
    children: [
      { id: "8", name: "config.conf", path: "/etc/config.conf", type: "file" as const },
    ],
  },
];

export default function FileTreePickerExample() {
  return (
    <FileTreePicker
      files={mockFiles}
      onSelectionChange={(selected) => console.log("Selected:", selected)}
    />
  );
}
