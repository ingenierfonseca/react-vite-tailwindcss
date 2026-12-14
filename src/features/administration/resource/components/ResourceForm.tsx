import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import { useEffect, useState, useCallback } from "react";
import ButtonSaveApp from "@/shared/components/commons/ButtonSaveApp";
import PageRightComponent from "@/shared/components/commons/PageRightComponent";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import { Checkbox, FormControlLabel } from "@mui/material";
import type { Resource } from "../../../general-catalogs/domain/entities/resource.type";
import type { DropDownAppModel } from "../../../../domain/dropdownapp.type";
import NumberInputApp from "@/shared/components/commons/NumberInputApp";
import { useResource } from "@/features/general-catalogs/presentation/resource/hooks/useResource";
import { ResourceTypeService } from "@/features/general-catalogs/infrastructure/services/resourceType.service";

interface ResourceFormProps {
    itemParam?: Resource;
    setIsOpen: (value: boolean) => void;
    reload: () => void;
}

export default function ResourceForm({ itemParam, setIsOpen, reload }: ResourceFormProps) {
    const { item, setItem, loading, save } = useResource();
    const [resourceTypes, setResourceTypes] = useState<DropDownAppModel[]>([]);

    const loadResourceTypes = useCallback(async () => {
        try {
            const res = await ResourceTypeService.get({ page: 1, search: "", size: 100 });
            const items = res.data.map((rt) => ({ id: rt.id, value: rt.name }));
            setResourceTypes(items);
        } catch {
            setResourceTypes([]);
        }
    }, []);

    useEffect(() => {
        loadResourceTypes();
    }, [loadResourceTypes]);

    useEffect(() => {
        if (itemParam) setItem(itemParam);
    }, [itemParam]);

    const handleSave = async () => {
        const response = await save();
        if (response) { reload(); setIsOpen(false); }
    };

    return (
        <PageRightComponent
            title={item.id ? "Editar Recurso" : "Nuevo Recurso"}
            onClose={() => setIsOpen(false)}
        >
            <fieldset disabled={loading}>
                <div className="flex flex-col gap-4 py-3">
                    <DropDownApp title="Tipo de Recurso" data={resourceTypes}
                        value={item.resourceTypeId}
                        onChange={(val) => setItem({ ...item, resourceTypeId: Number(val) })} />
                    <TextFieldApp label="Nombre" value={item.name}
                        maxLength={100} onChange={(value) => setItem({ ...item, name: value })} />
                    <TextFieldApp label="Descripción" value={item.description}
                        maxLength={200} onChange={(value) => setItem({ ...item, description: value })} />
                    <div className="flex gap-4">
                        <NumberInputApp title="Capacidad" value={item.capacity}
                            min={1} shrink
                            onChange={(value) => setItem({ ...item, capacity: value })} />
                        <TextFieldApp label="Color" value={item.color}
                            maxLength={7} onChange={(value) => setItem({ ...item, color: value })} />
                    </div>
                    <FormControlLabel
                        control={
                            <Checkbox
                                className="dark:text-primary-dark!"
                                checked={item.isActive}
                                onChange={(e) => setItem({ ...item, isActive: e.target.checked })}
                            />
                        }
                        label="Activo" />
                </div>
                <div className="flex justify-center">
                    <ButtonSaveApp className="flex-6" label="Recurso" onClick={handleSave} loading={loading} />
                </div>
            </fieldset>
        </PageRightComponent>
    );
}
