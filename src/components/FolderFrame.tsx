export default function FolderFrame() {
    return (
        <svg className="folder-frame" aria-hidden="true" focusable="false">
            <defs>
                <mask id="folder-frame-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                    <rect width="100%" height="100%" fill="white" />
                    <rect className="folder-frame__opening" rx="28" fill="black" />
                    <path fill="black" />
                </mask>
            </defs>
            <rect className="folder-frame__tab-backing" width="100%" />
            <rect className="folder-frame__rim" width="100%" height="100%" mask="url(#folder-frame-mask)" />
        </svg>
    );
}
