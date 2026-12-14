import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import { useEffect } from "react";
import ButtonSaveApp from "@/shared/components/commons/ButtonSaveApp";
import PageRightComponent from "@/shared/components/commons/PageRightComponent";
import type { AppointmentStatus } from "../../../general-catalogs/domain/entities/appointmentStatus.type";
import { useAppointmentStatus } from "@/features/general-catalogs/presentation/appointment-status/hooks/useAppointmentStatus";

interface AppointmentStatusFormProps {
    itemParam?: AppointmentStatus;
    setIsOpen: (value: boolean) => void;
    reload: () => void;
}

export default function AppointmentStatusForm({ itemParam, setIsOpen, reload }: AppointmentStatusFormProps) {
    const { item, setItem, loading, save } = useAppointmentStatus();

    useEffect(() => {
        if (itemParam) setItem(itemParam);
    }, [itemParam]);

    const handleSave = async () => {
        const response = await save();
        if (response) { reload(); setIsOpen(false); }
    };

    return (
        <PageRightComponent
            title={item.id ? "Editar Estado de Cita" : "Nuevo Estado de Cita"}
            onClose={() => setIsOpen(false)}
        >
            <fieldset disabled={loading}>
                <div className="flex flex-col gap-4 pt-3">
                    <TextFieldApp label="Nombre" value={item.name}
                        maxLength={100} onChange={(value) => setItem({ ...item, name: value })} />
                </div>
                <div className="flex justify-center">
                    <ButtonSaveApp className="flex-6" label="Estado de Cita" onClick={handleSave} loading={loading} />
                </div>
            </fieldset>
        </PageRightComponent>
    );
}
