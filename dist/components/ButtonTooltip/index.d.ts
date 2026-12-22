import { ReactNode } from 'react';
type props = {
    text: string;
    title?: string;
    href: string;
    target?: string;
    tooltip: string;
    icon?: ReactNode;
    className?: string;
};
declare const ButtonTooltip: ({ text, tooltip, title, href, target, icon, className }: props) => import('react').JSX.Element;
export { ButtonTooltip };
