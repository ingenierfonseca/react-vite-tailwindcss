import TextFieldApp from "@/shared/components/commons/TextFieldApp"
import { useEffect } from "react";
import ButtonSaveApp from "@/shared/components/commons/ButtonSaveApp";
import PageRightComponent from "@/shared/components/commons/PageRightComponent";
import type { AppointmentType } from "../../../general-catalogs/domain/entities/appointmentType.type";
import NumberInputApp from "@/shared/components/commons/NumberInputApp";
import { useAppointmentType } from "@/features/general-catalogs/presentation/apointment-type/hooks/appointmentType.hook";

interface AppointmentTypeFormProps {
    itemParam?: AppointmentType
    setIsOpen: (value: boolean) => void
    reload: () => void
}
export default function AppointmentTypeForm({ itemParam, setIsOpen, reload }: AppointmentTypeFormProps) {
    const { item, setItem, loading, saveTreatment } = useAppointmentType()
    useEffect(() => {
        if (itemParam) {
            setItem(itemParam)
        }
    }, [itemParam])

    const handleSave = async () => {
        const response = await saveTreatment()
        if (response) {
            reload()
            setIsOpen(false)
        }
    }

    return (
        <PageRightComponent
            title={item.id ? 'Editar Tipo de Cita' : `Nuevo Tipo de Cita`}
            onClose={() => setIsOpen(false)}
        >
            <fieldset disabled={loading}>
                <div className="flex flex-col gap-4 py-3">
                    <TextFieldApp
                        label="Nombre"
                        value={item.name}
                        maxLength={50}
                        onChange={(value) => setItem({ ...item, name: value })}
                    />
                    <TextFieldApp
                        label="Descripcion"
                        value={item.description}
                        maxLength={60}
                        onChange={(value) => setItem({ ...item, description: value })}
                    />
                    <NumberInputApp
                        className="flex-1"
                        title="Duración Minutos"
                        value={item.durationMinutes}
                        shrink={true}
                        onChange={(value) => {
                            setItem({ ...item, durationMinutes: value });
                        }}
                    />
                </div>
                <div className="flex justify-center">
                    <ButtonSaveApp
                        className="flex-6"
                        label="Tipo de Cita"
                        onClick={() => handleSave()}
                        loading={loading}
                    />
                </div>
            </fieldset>
        </PageRightComponent>
    )
}