import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import { useEffect } from "react";
import ButtonSaveApp from "@/shared/components/commons/ButtonSaveApp";
import PageRightComponent from "@/shared/components/commons/PageRightComponent";
import type { Currency } from "../../../general-catalogs/domain/entities/currency.type";
import { useCurrency } from "@/features/general-catalogs/presentation/currencies/hooks/useCurrency";

interface CurrencyFormProps {
    itemParam?: Currency;
    setIsOpen: (value: boolean) => void;
    reload: () => void;
}

export default function CurrencyForm({ itemParam, setIsOpen, reload }: CurrencyFormProps) {
    const { item, setItem, loading, save } = useCurrency();

    useEffect(() => {
        if (itemParam) setItem(itemParam);
    }, [itemParam]);

    const handleSave = async () => {
        const response = await save();
        if (response) { reload(); setIsOpen(false); }
    };

    return (
        <PageRightComponent
            title={item.id ? "Editar Moneda" : "Nueva Moneda"}
            onClose={() => setIsOpen(false)}
        >
            <fieldset disabled={loading}>
                <div className="flex flex-col gap-4 py-3">
                    <TextFieldApp label="Nombre" value={item.name}
                        maxLength={50} onChange={(value) => setItem({ ...item, name: value })} />
                    <TextFieldApp label="Código" value={item.code}
                        maxLength={5} onChange={(value) => setItem({ ...item, code: value })} />
                    <TextFieldApp label="Símbolo" value={item.symbol}
                        maxLength={5} onChange={(value) => setItem({ ...item, symbol: value })} />
                </div>
                <div className="flex justify-center">
                    <ButtonSaveApp className="flex-6" label="Moneda" onClick={handleSave} loading={loading} />
                </div>
            </fieldset>
        </PageRightComponent>
    );
}
