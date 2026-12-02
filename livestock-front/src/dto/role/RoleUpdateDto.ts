export interface RoleUpdateDto {

    name: string;
    isDefault: boolean;
    permissionIds: number[];
}