import type { IconType } from "react-icons";

type FolderNavProps = {
    items: readonly { id: string; label: string; icon?: IconType }[];
};

export default function FolderNav({ items }: FolderNavProps) {
    return (
        <nav className="folder-nav" aria-label="sections">
            <span className="folder-nav__brand">michio da neko</span>
            {items.map(({ id, label, icon: Icon }, index) => (
                <a
                    key={id}
                    href={`#${id}`}
                    data-scroll-without-history
                    aria-current={index === 0 ? "location" : undefined}
                >
                    {Icon && <Icon className="folder-nav__icon" aria-hidden="true" />}
                    {label}
                </a>
            ))}
        </nav>
    );
}
