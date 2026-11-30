import { ClientAvatarField } from "./ClientAvatarField";
import { useGeography } from "@/shared/hooks/useGeography";
import { useEffect, useRef } from "react";
import type { Client } from "@/features/clients/domain/client";
import type { ClientLabels } from "@/features/clients/presentation/types";
import { IdCard, LocationEdit, Mail, Phone, User } from "lucide-react";
import { DatePicker } from "@mui/x-date-pickers";
import DropDownApp from "@/shared/components/commons/DropDownApp";
import { AutocompleteBasic } from "@/shared/components/pagination-data/Autocomplete";
import TextFieldApp from "@/shared/components/commons/TextFieldApp";
import dayjs from "dayjs";
import { ASSETS_URLS } from "@/config/constants";
import { formatIdentityCard, normalizePassport } from "@/shared/utils/dni.util";
import { useImagePreview } from "@/shared/hooks/useImagePreview";
import { useDNITipe } from "@/shared/hooks/useDNIType";

interface Props {
    client: Client;
    saving: boolean;
    labels: ClientLabels;
    selectedImage: File | null;
    onChange: (data: Partial<Client>) => void;
    onImageChange: (file: File | null) => void;
}

export const ClientPersonalInformation = ({
    client,
    saving,
    labels,
    selectedImage,
    onChange,
    onImageChange,
}: Props) => {
    const {
        departments,
        departmentsLoading,
        cities,
        citiesLoading,
    } = useGeography(client.departmentId);
    const previousDepartmentId = useRef(client.departmentId);
    const defaultDepartmentApplied = useRef(client.departmentId != null);
    const defaultCityApplied = useRef(client.cityId != null);

    useEffect(() => {
        if (client.departmentId != null || departmentsLoading || defaultDepartmentApplied.current) return;
        const firstDepartment = departments[0];
        if (!firstDepartment) return;

        defaultDepartmentApplied.current = true;
        onChange({
            departmentId: firstDepartment.id,
            departmentName: firstDepartment.name,
            cityId: null,
            cityName: null,
            locationDataProvided: true,
        });
    }, [client.departmentId, departments, departmentsLoading, onChange]);

    useEffect(() => {
        if (!Object.is(previousDepartmentId.current, client.departmentId)) {
            previousDepartmentId.current = client.departmentId;
            defaultCityApplied.current = false;
        }

        if (client.departmentId == null || citiesLoading) return;
        if (client.cityId != null) {
            defaultCityApplied.current = true;
            return;
        }
        if (defaultCityApplied.current) return;

        const firstCity = cities[0];
        if (!firstCity) return;

        defaultCityApplied.current = true;
        onChange({
            cityId: firstCity.id,
            cityName: firstCity.name,
            locationDataProvided: true,
        });
    }, [client.cityId, client.departmentId, cities, citiesLoading, onChange]);

    const {dniTypes, dniTypesLoading} = useDNITipe()
    const genderOptions = [
        { id: 1, label: labels.gender_female, apiValue: "Femenino" },
        { id: 2, label: labels.gender_male, apiValue: "Masculino" },
        { id: 3, label: labels.gender_other, apiValue: "Otro" },
    ];
    const genderSelectOptions = genderOptions.map(({id, label}) => ({id, value: label}));
    const {previewUrl} = useImagePreview(selectedImage);

    const imageSrc = previewUrl ?? (client.avatar && !client.avatar.includes("null") ? `${ASSETS_URLS.avatars}${client.avatar}` : undefined);

    return (
        <fieldset disabled={saving} className="mt-3">
            <div className="flex flex-col gap-3 pt-3 md:flex-row">
                <ClientAvatarField
                    imageSrc={imageSrc}
                    client={client}
                    labels={labels}
                    onImageChange={onImageChange}
                />

                <div className="flex-2 flex flex-col justify-around">
                    <div className="flex flex-col">
                        <span className="mb-1 text-sm text-slate-800 font-medium">{labels.type_id}</span>
                        <AutocompleteBasic
                            ariaLabelledBy="client-department-label"
                            options={dniTypes}
                            value={client.dniTypeId}
                            loading={dniTypesLoading}
                            required
                            onChange={(value) => {
                                const dniTypeId = value == null ? 0 : Number(value);
                                if (dniTypeId === client.dniTypeId) return;
                                onChange({
                                    dniTypeId,
                                    dni: dniTypeId === 1
                                        ? formatIdentityCard(client.dni)
                                        : normalizePassport(client.dni),
                                });
                            }}
                            disabled={dniTypesLoading}
                            getValue={(item) => item.id}
                            getLabel={(item) => `${item.name}`}
                        />
                    </div>
                    <TextFieldApp
                        label={labels.id}
                        startIcon={<IdCard />}
                        value={client.dni}
                        maxLength={client.dniTypeId === 1 ? 16 : 9}
                        isRequired={true}
                        disabled={client.id > 0}
                        onChange={(dni) => onChange({
                            dni: client.dniTypeId === 1 ? formatIdentityCard(dni) : dni.slice(0, 9),
                        })}
                    />
                    <TextFieldApp
                        label={labels.entity_name}
                        startIcon={<User />}
                        value={client.firstName}
                        maxLength={50}
                        isRequired={true}
                        onChange={(firstName) => onChange({ firstName })}
                    />
                    <TextFieldApp
                        label={labels.entity_last_name}
                        startIcon={<User />}
                        value={client.lastName}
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
                    value={client.phone ?? ""}
                    maxLength={15}
                    onChange={(phone) => onChange({ phone })}
                />
                <TextFieldApp
                    label={labels.email_long}
                    startIcon={<Mail />}
                    value={client.email ?? ""}
                    maxLength={60}
                    onChange={(email) => onChange({ email })}
                />

                <div className="flex-1 flex flex-col">
                    <span className="mb-1 text-sm text-slate-800 font-medium">{labels.birth_date}</span>
                    <DatePicker
                        value={client.birthDate ? dayjs(client.birthDate) : null}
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
                        value={genderOptions.find((gender) => gender.apiValue === client.gender)?.id ?? ""}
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
                        value={client.departmentId}
                        loading={departmentsLoading}
                        required
                        onChange={(value, department) => {
                            const departmentId = value == null ? null : Number(value);
                            if (departmentId === client.departmentId) return;
                            onChange({
                                departmentId,
                                departmentName: department?.name ?? null,
                                cityId: null,
                                cityName: null,
                                locationDataProvided: true,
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
                        value={client.cityId}
                        loading={citiesLoading}
                        required
                        onChange={(value, city) => {
                            onChange({
                                cityId: value == null ? null : Number(value),
                                cityName: city?.name ?? null,
                                locationDataProvided: true,
                            });
                        }}
                        disabled={client.departmentId == null || citiesLoading}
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
                    value={client.address ?? ""}
                    onChange={(address) => onChange({ address })}
                />
            </div>

        </fieldset>
    );
};
