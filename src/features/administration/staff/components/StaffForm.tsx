import { SubmitSaveApp } from "@/shared/components/commons/ButtonSaveApp";
import PageRightComponent from "@/shared/components/commons/PageRightComponent";
import type { Staff } from "@/domain/staff.type";
import { useStaff } from "../hooks/useStaff";
import { StaffPersonalInformation } from "./staff-form/components/StaffPersonalInformation";
import type { StaffLabels } from "../domain/StaffLabels";
import { Info } from "lucide-react";

interface StaffFormProps {
    labels: StaffLabels
    staff: Staff;
    onClose: () => void;
    reload: () => void;
}

export default function StaffForm({ labels, staff, onClose, reload }: StaffFormProps) {
    const {
        handleSubmit, saveDraft,
        draft,
        error,
        jobPositions,
        selectedImage,
        patchDraft,
        saving,
        setError,
        setSelectedImage,
    } = useStaff(labels, reload, staff);

    const onSubmit = async () => {
        await saveDraft(selectedImage);
    };

    const onError = (errors: any) => {console.log("Errores", errors)
        const firstErrorKey = Object.keys(errors)[0];
        const firstErrorMessage = errors[firstErrorKey]?.message;
        setError(firstErrorMessage)
    };

    return (
        <PageRightComponent
            title={draft?.id ? "Editar Empleado" : "Nuevo Empleado"}
            onClose={onClose}
        >
            <form onSubmit={handleSubmit(onSubmit, onError)} noValidate>
                <fieldset disabled={saving}>
                    <StaffPersonalInformation
                        staff={draft!}
                        saving={saving}
                        labels={labels}
                        selectedImage={selectedImage}
                        onChange={patchDraft}
                        onImageChange={setSelectedImage}
                        jobPositions={jobPositions ?? []}
                     />

                     {error && (
                        <div className="flex gap-2 mt-4 bg-red-100 py-2 px-6 rounded-lg text-red-600">
                        <Info />
                        <p role="alert" className="text-black">
                            {error}
                        </p>
                        </div>
                    )}

                    <div className="flex justify-center">
                        <SubmitSaveApp className="flex-6" label="Staff" loading={saving} />
                    </div>
                </fieldset>
            </form>
        </PageRightComponent>
    );
}
