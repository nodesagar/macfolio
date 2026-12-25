// Folder in the project's colour with its one object on the front (styles: .folder-icon in index.css).
const FolderIcon = ({ project, className = "" }) => (
    <span className={`folder-icon ${className}`} style={{ "--tint": project.tint }}>
        <img src={project.icon} alt="" draggable={false} />
    </span>
);

export default FolderIcon;
