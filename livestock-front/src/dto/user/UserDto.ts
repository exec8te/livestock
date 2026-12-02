export interface UserDto {

    id: string;
    fullName: string;
    email: string;
    role: string;
    disabled: boolean;
    createdAt: Date;
    updatedAt: Date | null;
    lastModifiedAt: Date | null;
}