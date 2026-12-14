import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import { useEffect } from "react";
import ButtonSaveApp from "@/shared/components/commons/ButtonSaveApp";
import PageRightComponent from "@/shared/components/commons/PageRightComponent";
import type { Specialty } from "../../../general-catalogs/domain/entities/specialty.type";
import { useSpecialty } from "@/features/general-catalogs/presentation/specialty/hooks/useSpecialty";

interface SpecialtyFormProps {
    itemParam?: Specialty;
    setIsOpen: (value: boolean) => void;
    reload: () => void;
}

export default function SpecialtyForm({ itemParam, setIsOpen, reload }: SpecialtyFormProps) {
    const { item, setItem, loading, save } = useSpecialty();

    useEffect(() => {
        if (itemParam) setItem(itemParam);
    }, [itemParam]);

    const handleSave = async () => {
        const response = await save();
        if (response) { reload(); setIsOpen(false); }
    };

    return (
        <PageRightComponent
            title={item.id ? "Editar Especialidad" : "Nueva Especialidad"}
            onClose={() => setIsOpen(false)}
        >
            <fieldset disabled={loading}>
                <div className="flex flex-col gap-4 py-3">
                    <TextFieldApp label="Nombre" value={item.name}
                        maxLength={100} onChange={(value) => setItem({ ...item, name: value })} />
                </div>
                <div className="flex justify-center">
                    <ButtonSaveApp className="flex-6" label="Especialidad" onClick={handleSave} loading={loading} />
                </div>
            </fieldset>
        </PageRightComponent>
    );
}
