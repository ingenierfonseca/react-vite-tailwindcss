import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Staff } from "@/domain/staff.type";
import { createStaffSchema, type StaffFormValues } from "../schemas/staff.schema";
import { saveStaff, StaffValidationError } from "../application/save-staff";
import type { StaffLabels } from "../domain/StaffLabels";
import { getErrorMessageV2 } from "@/shared/utils/error";
import type { JobPosition } from "@/features/general-catalogs/domain/entities/jobPosition.type";
import { containerGeneralCatalog } from "@/features/general-catalogs/infrastructure/di/containerCatalog";

export function useStaff(
  labels: StaffLabels,
  reload: () => void,
  staff: Staff,
) {
  const [draft, setDraft] = useState<Staff | undefined>(staff);
  const [originalDraft, setOriginalDraft] = useState<Staff | null>(staff);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [jobPositions, setJobPositions] = useState<JobPosition[] | null>(null)
  const [error, setError] = useState<string | null>(null);
  const errorMessage = useCallback(
    (error: unknown) => getErrorMessageV2(error, labels.unexpected_error),
    [labels.unexpected_error],
  );
  const staffSchema = createStaffSchema(labels);
  const form = useForm<StaffFormValues>({
    resolver: zodResolver(staffSchema)
  });

  useEffect(() => {
    if (draft) {
      form.reset(draft);
    }
  }, [draft, form]);

  useEffect(() => {
    let active = true;

    const fetchJobPositions = async () => {
      try {
        const data = await containerGeneralCatalog.jobPositionRepository.all();
        if (active) {
          setJobPositions(data);
        }
      } catch (error) {
        console.error("Error loading job positions:", error);
      }
    };

    fetchJobPositions();

    return () => {
      active = false;
    };
  }, [])

  const saveDraft = async (avatar: File | null) => {
    if (!draft) return;

    setSaving(true);
    setError(null);
    try {
      const result = await saveStaff({
        draft,
        original: originalDraft,
        avatar
      });

      setDraft(result.staff);
      if (result.detailsSaved) setOriginalDraft({ ...result.staff });

      if (result.avatarFailed) {
        const uploadError = errorMessage(result.avatarError);
        const message = result.detailsSaved
          ? labels.details_saved_image_failed(uploadError)
          : uploadError;
        if (result.detailsSaved) reload();
        setError(message);
        return;
      }

      if (!result.didSave) return;
      reload();
    } catch (error) {
      console.log("Error useStaff", error)
      const message = error instanceof StaffValidationError
        ? error.message
        : errorMessage(error);
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const patchDraft = (patch: Partial<Staff>) => {
    setDraft((current) => current ? { ...current, ...patch } : current);
  };

  return {
    ...form,
    draft,
    error,
    jobPositions,
    saving,
    selectedImage,
    patchDraft,
    saveDraft,
    setError,
    setSelectedImage
  };
}
