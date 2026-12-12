import { Calendar, MessageCircleMore } from "lucide-react";

interface ItemListProps {
    className?: string
    title: string,
    subTitle: string
    content: string
    date: string
    onClick: () => void 
}
export default function ItemList({className, title, subTitle, content, date, onClick}: ItemListProps) {
    return (
        <div
            className={`flex mt-4 p-2 items-center rounded-md border border-border ${className} transition-colors`}
            onClick={onClick}>
            <div className="w-15 h-15 p-4 rounded-xl bg-primary/10 text-primary dark:bg-primary dark:text-primary-foreground">
                <MessageCircleMore size={30} />
            </div>
            <div className="flex flex-col mx-2 font-medium line-clamp-none">
                <p className="text-md font-medium text-ink">{title}</p>
                <p className="text-md text-ink">{subTitle}</p>
                <p className="text-ink-muted line-clamp-none">{content}</p>
            </div>
            <div className="ml-auto flex gap-2 p-4 w-26 h-22 shrink-0 justify-center items-center text-ink-muted bg-surface/80 border border-border">
                <Calendar size={30} />
                <p className="text-xs">{date}</p>
            </div>
        </div>
    )
}