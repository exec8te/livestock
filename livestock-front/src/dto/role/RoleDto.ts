import type {PermissionDto} from "@/dto/permission/PermissionDto.ts";

export interface RoleDto {

    id: number;
    name: string;
    isDefault: boolean;
    permissions: PermissionDto[];
    createdAt: Date;
    updatedAt: Date;
}