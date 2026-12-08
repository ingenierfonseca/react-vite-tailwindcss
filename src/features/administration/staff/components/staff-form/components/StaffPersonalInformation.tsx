import { useGeography } from "@/shared/hooks/useGeography";
import { useEffect, useRef } from "react";
import { IdCard, LocationEdit, Mail, Phone, User } from "lucide-react";
import { DatePicker } from "@mui/x-date-pickers";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import { AutocompleteBasic } from "@/shared/components/pagination-data/Autocomplete";
import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import dayjs from "dayjs";
import { ASSETS_URLS } from "@/config/constants";
import type { Staff } from "@/domain/staff.type";
import { formatIdentityCard, normalizePassport } from "@/shared/utils/dni.util";
import { StaffAvatarField } from "./StaffAvatarField";
import { useImagePreview } from "@/shared/hooks/useImagePreview";
import type { StaffLabels } from "../../../domain/StaffLabels";
import type { JobPosition } from "@/features/general-catalogs/domain/entities/jobPosition.type";
import { useDNITipe } from "@/shared/hooks/useDNIType";
import { Checkbox } from "@mui/material";

interface Props {
    staff: Staff;
    saving: boolean;
    labels: StaffLabels;
    selectedImage: File | null;
    onChange: (data: Partial<Staff>) => void;
    onImageChange: (file: File | null) => void;
    jobPositions: JobPosition[] | null
}

export const StaffPersonalInformation = ({
    staff,
    saving,
    jobPositions,
    labels,
    selectedImage,
    onChange,
    onImageChange
}: Props) => {
    const {
        departments,
        departmentsLoading,
        cities,
        citiesLoading,
    } = useGeography(staff.departmentId);
    const previousDepartmentId = useRef(staff.departmentId);
    const defaultDepartmentApplied = useRef(staff.departmentId != null);
    const defaultCityApplied = useRef(staff.cityId != null);
    const {dniTypes, dniTypesLoading} = useDNITipe()

    useEffect(() => {
        if (staff.departmentId != null || departmentsLoading || defaultDepartmentApplied.current) return;
        const firstDepartment = departments[0];
        if (!firstDepartment) return;

        defaultDepartmentApplied.current = true;
        onChange({
            departmentId: firstDepartment.id,
            cityId: 0,
        });
    }, [staff.departmentId, departments, departmentsLoading, onChange]);

    useEffect(() => {
        if (!Object.is(previousDepartmentId.current, staff.departmentId)) {
            previousDepartmentId.current = staff.departmentId;
            defaultCityApplied.current = false;
        }

        if (staff.departmentId == null || citiesLoading) return;
        if (staff.cityId != null) {
            defaultCityApplied.current = true;
            return;
        }
        if (defaultCityApplied.current) return;

        const firstCity = cities[0];
        if (!firstCity) return;

        defaultCityApplied.current = true;
        onChange({
            cityId: firstCity.id
        });
    }, [staff.cityId, staff.departmentId, cities, citiesLoading, onChange]);

    const genderOptions = [
        { id: 1, label: labels.gender_female, apiValue: "Femenino" },
        { id: 2, label: labels.gender_male, apiValue: "Masculino" },
        { id: 3, label: labels.gender_other, apiValue: "Otro" },
    ];
    const genderSelectOptions = genderOptions.map(({id, label}) => ({id, value: label}));
    const {previewUrl} = useImagePreview(selectedImage);

    const imageSrc = previewUrl ?? (staff.avatar && !staff.avatar.includes("null") ? `${ASSETS_URLS.staffAvatars}${staff.avatar}` : undefined);

    return (
        <fieldset disabled={saving} className="mt-3">
            <div className="flex flex-col gap-3 pt-3 md:flex-row">
                <StaffAvatarField
                    imageSrc={imageSrc}
                    staff={staff}
                    labels={labels}
                    onImageChange={onImageChange}
                />

                <div className="flex-2 flex flex-col justify-around">
                    <div className="flex flex-col">
                        <span className="mb-1 text-sm text-slate-800 font-medium">{labels.type_id}</span>
                        <AutocompleteBasic
                            ariaLabelledBy="client-department-label"
                            options={dniTypes}
                            value={staff.dniTypeId}
                            loading={dniTypesLoading}
                            required
                            onChange={(value) => {
                                const dniTypeId = value == null ? 0 : Number(value);
                                if (dniTypeId === staff.dniTypeId) return;
                                onChange({
                                    dniTypeId,
                                    dni: dniTypeId === 1
                                        ? formatIdentityCard(staff.dni)
                                        : normalizePassport(staff.dni),
                                });
                            }}
                            disabled={staff.id > 0 || dniTypesLoading}
                            getValue={(item) => item.id}
                            getLabel={(item) => `${item.name}`}
                        />
                    </div>
                    <TextFieldApp
                        label={labels.id}
                        startIcon={<IdCard />}
                        value={staff.dni}
                        maxLength={staff.dniTypeId === 1 ? 16 : 9}
                        isRequired={true}
                        disabled={staff.id > 0}
                        onChange={(dni) => onChange({
                            dni: staff.dniTypeId === 1 ? formatIdentityCard(dni) : dni.slice(0, 9),
                        })}
                    />
                    <TextFieldApp
                        label={labels.entity_name}
                        startIcon={<User />}
                        value={staff.firstName}
                        maxLength={50}
                        isRequired={true}
                        onChange={(firstName) => onChange({ firstName })}
                    />
                    <TextFieldApp
                        label={labels.entity_last_name}
                        startIcon={<User />}
                        value={staff.lastName}
                        maxLength={50}
                        isRequired={true}
                        onChange={(lastName) => onChange({ lastName })}
                    />
                </div>
            </div>

            <p className="mt-6 font-semibold text-black dark:text-white">{labels.additional_contact_information}</p>
            <div className="h-0.5 w-full bg-slate-300" />
            <div className="grid grid-cols-1 gap-2 pt-3 md:grid-cols-3">
                <TextFieldApp
                    label={labels.phone}
                    startIcon={<Phone />}
                    value={staff.phone ?? ""}
                    maxLength={15}
                    onChange={(phone) => onChange({ phone })}
                />
                <TextFieldApp
                    label={labels.email_long}
                    startIcon={<Mail />}
                    value={staff.email ?? ""}
                    maxLength={60}
                    onChange={(email) => onChange({ email })}
                />

                <div className="flex-1 flex flex-col">
                    <span className="mb-1 text-sm text-slate-800 font-medium">{labels.birth_date}</span>
                    <DatePicker
                        value={staff.birthDate ? dayjs(staff.birthDate) : null}
                        onChange={(value) => onChange({ birthDate: value?.format("YYYY-MM-DD") ?? "" })}
                        slotProps={{
                            textField: {
                                size: 'small', // Reduce la altura automáticamente
                                fullWidth: true,
                            },
                        }}
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 gap-2 pt-3 md:grid-cols-3">
                <div className="min-w-0 space-y-1">
                    <label id="client-gender-label" htmlFor="client-gender" className="text-sm text-slate-800 font-medium">
                        {labels.gender}<span aria-hidden="true" className="ml-1 text-red-500">*</span>
                    </label>
                    <DropDownApp
                        id="client-gender"
                        ariaLabelledBy="client-gender-label"
                        title={labels.gender}
                        data={genderSelectOptions}
                        value={genderOptions.find((gender) => gender.apiValue === staff.gender)?.id ?? ""}
                        required
                        className="w-full min-w-0"
                        onChange={(value) => {
                            const gender = genderOptions.find((item) => item.id === Number(value));
                            onChange({ gender: gender?.apiValue ?? "" });
                        }}
                    />
                </div>
                <div className="min-w-0 space-y-1">
                    <span id="client-department-label" className="block text-sm text-slate-800 font-medium">
                        {labels.department}<span aria-hidden="true" className="ml-1 text-red-500">*</span>
                    </span>
                    <AutocompleteBasic
                        ariaLabelledBy="client-department-label"
                        options={departments}
                        value={staff.departmentId}
                        loading={departmentsLoading}
                        required
                        onChange={(value) => {
                            const departmentId = value == null ? 0 : Number(value);
                            if (departmentId === staff.departmentId) return;
                            onChange({
                                departmentId,
                                cityId: 0,
                            });
                        }}
                        disabled={departmentsLoading}
                        getValue={(item) => item.id}
                        getLabel={(item) => `${item.name}`}
                    />
                </div>
                <div className="min-w-0 space-y-1">
                    <span id="client-city-label" className="block text-sm text-slate-800 font-medium">
                        {labels.city}<span aria-hidden="true" className="ml-1 text-red-500">*</span>
                    </span>
                    <AutocompleteBasic
                        ariaLabelledBy="client-city-label"
                        options={cities}
                        value={staff.cityId}
                        loading={citiesLoading}
                        required
                        onChange={(value) => {
                            onChange({cityId: value == null ? 0 : Number(value)});
                        }}
                        disabled={staff.departmentId == 0 || citiesLoading}
                        getValue={(item) => item.id}
                        getLabel={(item) => `${item.name}`}
                    />
                </div>

            </div>
            <div className="flex flex-col gap-2 pt-3 md:flex-row">
                <TextFieldApp
                    label={labels.address}
                    startIcon={<LocationEdit />}
                    maxLength={200}
                    isRequired={true}
                    value={staff.address ?? ""}
                    onChange={(address) => onChange({ address })}
                />
            </div>

            <p className="mt-6 font-semibold text-black dark:text-white">{labels.additional_job_information}</p>
            <div className="h-0.5 w-full bg-slate-300" />
            <div className="grid grid-cols-1 gap-2 pt-3 md:grid-cols-3">
                <div className="min-w-0 space-y-1">
                    <span id="job-position-label" className="block text-sm text-slate-800 font-medium">
                        {labels.job_position}<span aria-hidden="true" className="ml-1 text-red-500">*</span>
                    </span>
                    <AutocompleteBasic
                        ariaLabelledBy="client-department-label"
                        options={jobPositions!}
                        value={staff.jobPositionId}
                        loading={departmentsLoading}
                        required
                        onChange={(value) => {
                            const position = value == null ? 0 : Number(value);
                            if (position === staff.jobPositionId) return;
                            onChange({jobPositionId: position});
                        }}
                        disabled={departmentsLoading}
                        getValue={(item) => item.id}
                        getLabel={(item) => `${item.name}`}
                    />
                </div>
                <div className="flex-1 flex flex-col">
                    <span className="mb-1 text-sm text-slate-800 font-medium">{labels.hire_date}</span>
                    <DatePicker
                        value={staff.hireDate ? dayjs(staff.hireDate) : null}
                        onChange={(value) => onChange({ hireDate: value?.format("YYYY-MM-DD") ?? "" })}
                        slotProps={{
                            textField: {
                                size: 'small',
                                fullWidth: true,
                            },
                        }}
                    />
                </div>
                <div className="flex-1 flex flex-col">
                    <span className="mb-1 text-sm text-slate-800 font-medium">{labels.status}</span>
                    <Checkbox checked={staff.isActive} onChange={(e) => onChange({isActive: e.target.checked})} />
                </div>
            </div> 
        </fieldset>
    );
};