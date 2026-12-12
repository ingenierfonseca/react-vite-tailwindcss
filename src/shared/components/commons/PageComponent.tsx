import { Bounce, ToastContainer } from "react-toastify"
import AddButtonApp, { FloatingAddButton } from "./AddButtonApp"
import SearchApp from "./SearchApp";
import DropDownApp from "./DropDownApp";
import type { DropDownAppModel } from "@/domain/dropdownapp.type";
import { SlideOverPanel } from "./SlideOverPanel";
import { PageRightSmallComponent } from "./PageRightComponent";

const sizeOptions: DropDownAppModel[] = [
    { id: 1, value: "5" },
    { id: 2, value: "8" },
    { id: 3, value: "10" },
    { id: 4, value: "15" },
    { id: 5, value: "20" }
];

interface PageComponentProps {
    title: string,
    description: string,
    search?: string,
    size?: number,
    showButton?: boolean,
    textButton: string,
    onclick: () => void,
    onChangedSearch?: (value: string) => void,
    onSizeChanged?: (value: number) => void,
    renderMetrics?: React.ReactNode,
    children: React.ReactNode,
    secondaryButton?: React.ReactNode
}
export default function PageComponent({ title, description, search, size, textButton, onclick, onChangedSearch, onSizeChanged, renderMetrics, children, secondaryButton, showButton = true }: PageComponentProps) {
    return (
        <div>
            <div>
                <p className="text-ink font-semibold">{title}</p>
                <p className="text-sm text-ink-muted">{description}</p>
            </div>
            {renderMetrics}
            <div className="p-4 mt-4 rounded-xl bg-surface border border-border">
                <div className="flex gap-2">
                    <SearchApp
                        label={search?.trim().length == 0 ? `Buscar ${title.toLowerCase()}` : search!}
                        value={search!}
                        onChange={onChangedSearch!} />
                    <DropDownApp
                        id="page-size"
                        ariaLabelledBy="page-size-label"
                        title=""
                        data={sizeOptions}
                        value={sizeOptions.find((p) => p.value === size?.toString())?.id ?? ""}
                        required
                        className="w-15"
                        onChange={(value) => {
                            const item = sizeOptions.find((item) => item.id === Number(value));
                            onSizeChanged!(Number(item?.value))
                        }}
                    />
                    {secondaryButton}
                    {showButton && <AddButtonApp onclick={onclick} label={textButton} />}
                </div>
                {children}
                {showButton && <FloatingAddButton onclick={onclick} label={textButton} />}
                <ToastContainer
                    position="bottom-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick={false}
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                    transition={Bounce}
                />
            </div>
        </div>
    )
}

export interface PageDrawerConfig {
    open: boolean;
    active: boolean;
    title: string;
    ariaLabel?: string;
    onClose: () => Promise<void> | void;
    actionLabel?: string;
    onCreate?: () => void;
    content: React.ReactNode;
}

interface PageComponentBasicProps {
    title: string,
    description: string,
    background?: string,
    renderHeader?: React.ReactNode,
    renderMetrics?: React.ReactNode,
    drawer?: PageDrawerConfig,
    children: React.ReactNode,
}
export function PageComponentBasic({ title, description, background, renderHeader, renderMetrics, drawer, children }: PageComponentBasicProps) {
    return (
        <div>
            <div className="flex">
                <div>
                    <p className="text-ink font-semibold">{title}</p>
                    <p className="text-sm text-ink-muted">{description}</p>
                </div>
                {renderHeader}
            </div>
            {renderMetrics}
            <div className={`mt-4 rounded-xl ${background ? background : 'bg-surface border border-border'}`}>
                {children}

                {drawer?.active && (
                    <SlideOverPanel
                        open={drawer.open}
                        ariaLabel={drawer.ariaLabel ?? drawer.title}
                        onClose={drawer.onClose}
                    >
                        <PageRightSmallComponent
                            title={drawer.title}
                            onClose={drawer.onClose}
                        >
                            {drawer.content}
                        </PageRightSmallComponent>
                    </SlideOverPanel>
                )}

                <ToastContainer
                    position="bottom-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick={false}
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                    transition={Bounce}
                />
            </div>
        </div>
    )
}