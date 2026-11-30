export const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }

    return "Ocurrió un error inesperado";
};

export const getErrorMessageV2 = (error: unknown, unexpectedError: string): string => {
    if (error instanceof Error) {
        return error.message;
    }

    return unexpectedError;
};