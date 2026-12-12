import { ArrowLeft } from "lucide-react";

interface PageRightHeaderProps {
    title: string;
    onClose: () => void;
}

export default function PageRightHeader({title, onClose}: PageRightHeaderProps) {
    return (
        <div className="flex mb-2">
            <div className="flex gap-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer bg-surface-muted"
                >
                    <ArrowLeft className=" p-1 text-primary dark:text-primary-dark" size={30} />
                </button>
                    
                <div>
                    <p className="font-semibold text-xl text-ink ">
                        {title}
                    </p>
                </div>
            </div>
        </div>
    )
}