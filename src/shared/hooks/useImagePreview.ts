import { useEffect, useMemo } from "react";

export const useImagePreview = (file: File | null) => {
    const previewUrl = useMemo(
        () => file ? URL.createObjectURL(file) : null,
        [file],
    );

    useEffect(() => () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
    }, [previewUrl]);

    return {
        previewUrl
    };
};