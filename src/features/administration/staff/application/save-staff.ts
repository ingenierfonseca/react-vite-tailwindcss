import type { Staff } from "@/domain/staff.type";
import { hasStaffDetailsChanged } from "./staff-changes";
import { container as module } from "../infrastructure/di/container";

export class StaffValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StaffValidationError";
  }
}

export interface SaveStaffResult<TStaff extends Staff> {
  staff: TStaff;
  isUpdate: boolean;
  didSave: boolean;
  detailsSaved: boolean;
  avatarFailed: boolean;
  avatarError?: unknown;
}

export async function saveStaff(input: {
  draft: Staff;
  original: Staff | null;
  avatar: File | null;
}): Promise<SaveStaffResult<Staff>> {
  const { draft, original, avatar } = input;
  const isUpdate = original !== null && draft.id > 0;
  const detailsChanged = original === null || draft.id <= 0
    ? true
    : hasStaffDetailsChanged(draft, original);
  const shouldUploadAvatar = avatar !== null;
  //const uploadAvatar = module.uploadAvatar;

  if (!detailsChanged && !shouldUploadAvatar) {
    return { staff: draft, isUpdate, didSave: false, detailsSaved: false, avatarFailed: false };
  }

  /*if (shouldUploadAvatar && !uploadAvatar) {
    throw new Error(validationMessages.avatarUploadUnavailable);
  }

  if (detailsChanged) {
    const validationError = validateStaff(draft, validationMessages);
    if (validationError) throw new StaffValidationError(validationError);
  }*/

  let savedStaff = draft;
  if (detailsChanged)
      savedStaff = await module.staffRepository.save(draft);


  let avatarError: unknown;
  let avatarFailed = false;
  if (avatar) {
    try {
      await module.staffRepository.uploadAvatar(savedStaff.id, avatar);
    } catch (error) {
      avatarFailed = true;
      avatarError = error;
    }
  }

  return {
    staff: savedStaff,
    isUpdate,
    didSave: !avatarFailed,
    detailsSaved: detailsChanged,
    avatarFailed,
    avatarError,
  };
}
